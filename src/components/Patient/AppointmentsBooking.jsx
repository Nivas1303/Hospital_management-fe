import { useState, useEffect } from 'react';
import axios from 'axios';
import './AppointmentBooking.css';

function AppointmentBooking() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [bookingStatus, setBookingStatus] = useState('');
  const [hospitalId, setHospitalId] = useState(null);

  const patientId = localStorage.getItem('patient_id');

  // Fetch doctors list
  useEffect(() => {
    axios.get('http://localhost:8080/api/doctors/getdoctors')
      .then(res => setDoctors(res.data))
      .catch(err => console.error('Error fetching doctors:', err));
  }, []);

  // Fetch hospitalId using patientId
  useEffect(() => {
    if (patientId) {
      axios.get(`http://localhost:8080/api/patients/${patientId}`)
        .then(res => {
          const hospitalIdFromDB = res.data.hospital?.id;
          setHospitalId(hospitalIdFromDB);
        })
        .catch(err => console.error('Error fetching patient data:', err));
    }
  }, [patientId]);

  const handleBooking = async () => {
    if (!selectedDoctorId) {
      setBookingStatus('Please select a doctor.');
      return;
    }

    if (!hospitalId) {
      setBookingStatus('Hospital information not available.');
      return;
    }

    try {
      await axios.post('http://localhost:8080/api/appointments/book', {
        doctorId: selectedDoctorId,
        patientId: patientId,
        hospitalId: hospitalId
      });
      setBookingStatus('Appointment booked successfully!');
    } catch (err) {
      console.error('Booking failed:', err);
      setBookingStatus('Failed to book appointment.');
    }
  };

  return (
    <div className="appointment-booking-container">
      <h3>Book an Appointment</h3>

      <select
        className="doctor-dropdown"
        value={selectedDoctorId}
        onChange={(e) => setSelectedDoctorId(e.target.value)}
      >
        <option value="">Select a Doctor</option>
        {doctors.map(doc => (
          <option key={doc.id} value={doc.id}>
            {doc.id} - {doc.name} ({doc.designation})
          </option>
        ))}
      </select>

      <button className="book-btn" onClick={handleBooking}>Book Appointment</button>

      {bookingStatus && <p className="booking-status">{bookingStatus}</p>}
    </div>
  );
}

export default AppointmentBooking;
