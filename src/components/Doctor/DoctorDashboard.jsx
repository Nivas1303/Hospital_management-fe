import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './DoctorDashboard.css';

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [completedAppointments, setCompletedAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [prescriptionText, setPrescriptionText] = useState('');
  const [hospitalId, setHospitalId] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [patients, setPatients] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const doctorId = localStorage.getItem('doctor_id');

  useEffect(() => {
    fetchAppointments();
    axios.get('http://localhost:8080/api/patients/getpatients')
      .then(res => setPatients(res.data))
      .catch(err => console.error('Error fetching patients:', err));
  }, [doctorId]);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/appointments/doctor/${doctorId}`);
      const allAppointments = res.data;
      setAppointments(allAppointments);
      setFilteredAppointments(allAppointments.filter(appt => !appt.isCompleted));
      setCompletedAppointments(allAppointments.filter(appt => appt.isCompleted));
    } catch (err) {
      console.error('Error fetching appointments:', err);
    }
  };

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  const handleLogout = () => {
    localStorage.removeItem('doctor_id');
    navigate('/');
  };

  const handleDateChange = (e) => {
    const selected = e.target.value;
    setSelectedDate(selected);

    const filtered = appointments.filter(appt => {
      const apptDate = new Date(appt.appointmentDateTime).toISOString().split('T')[0];
      return apptDate === selected && !appt.isCompleted;
    });

    setFilteredAppointments(filtered);
  };

  const handleMarkDone = async () => {
    try {
      await axios.put(`http://localhost:8080/api/appointments/markdone/${selectedAppointment.id}`);

      const updatedAppointment = { ...selectedAppointment, isCompleted: true };
      setCompletedAppointments(prev => [...prev, updatedAppointment]);
      setFilteredAppointments(prev => prev.filter(appt => appt.id !== selectedAppointment.id));
      setSelectedAppointment(null);
      setStatusMessage('Appointment marked as done!');
    } catch (err) {
      console.error('Error marking appointment as done:', err);
      setStatusMessage('Failed to mark appointment as done.');
    }
  };

  const handleSubmitPrescription = async () => {
    if (!prescriptionText.trim()) {
      setStatusMessage('Please enter prescription details.');
      return;
    }

    if (!hospitalId.trim()) {
      setStatusMessage('Please enter Hospital ID.');
      return;
    }

    const matchedPatient = patients.find(p =>
      p.appointments.some(a => a.id === selectedAppointment.id)
    );

    if (!matchedPatient) {
      setStatusMessage('Patient not found for this appointment.');
      return;
    }

    const payload = {
      medicineDetails: prescriptionText,
      appointmentId: selectedAppointment.id,
      doctorId: parseInt(doctorId),
      patientId: matchedPatient.id,
      hospitalId: parseInt(hospitalId)
    };

    try {
      if (isEditing) {
        await axios.put(`http://localhost:8080/api/prescriptions/update/${selectedAppointment.prescriptionId}`, payload);
        setStatusMessage('Prescription updated successfully!');
      } else {
        await axios.post('http://localhost:8080/api/prescriptions/write', payload);
        setStatusMessage('Prescription submitted successfully!');
      }

      setPrescriptionText('');
      setHospitalId('');
      setSelectedAppointment(null);
      setIsEditing(false);
    } catch (err) {
      console.error('Error submitting prescription:', err);
      setStatusMessage('Failed to submit prescription.');
    }
  };

  const handleEditPrescription = (appt) => {
    setSelectedAppointment(appt);
    setIsEditing(true);
    setPrescriptionText(appt.prescriptionText || '');
    setHospitalId(appt.hospitalId || '');
  };

  return (
    <div className="doctor-dashboard-container">
      <header className="doctor-dashboard-header">
        <h2>Doctor Dashboard</h2>
        <button className="doctor-logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <main className="doctor-content-area">
        {!selectedAppointment ? (
          <>
            <div className="doctor-filter-section">
              <input
                type="date"
                value={selectedDate}
                onChange={handleDateChange}
                className="doctor-date-input"
              />
            </div>

            <h3>Appointments</h3>
            <div className="doctor-appointments-list">
              {filteredAppointments.map((appt) => {
                const { date, time } = formatDateTime(appt.appointmentDateTime);
                return (
                  <div
                    key={appt.id}
                    className="doctor-appointment-card"
                    onClick={() => setSelectedAppointment(appt)}
                  >
                    <h4>Appointment #{appt.id}</h4>
                    <p><strong>Date:</strong> {date}</p>
                    <p><strong>Time:</strong> {time}</p>
                    {appt.dailyId && <p><strong>Daily ID:</strong> {appt.dailyId}</p>}
                  </div>
                );
              })}
            </div>

            <h3>Completed Appointments</h3>
            <div className="doctor-appointments-list">
              {completedAppointments.map((appt) => (
                <div key={appt.id} className="doctor-appointment-card">
                  <h4>Appointment #{appt.id}</h4>
                  <button onClick={() => handleEditPrescription(appt)}>Edit Prescription</button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="doctor-prescription-panel">
            <div className="doctor-prescription-form">
              <h2>{isEditing ? 'Edit Prescription' : 'Write Prescription'}</h2>
              <p><strong>Appointment ID:</strong> {selectedAppointment.id}</p>

              <input
                type="number"
                placeholder="Enter Hospital ID"
                value={hospitalId}
                onChange={(e) => setHospitalId(e.target.value)}
                className="doctor-hospital-input"
              />

              <textarea
                placeholder="Enter prescription details..."
                rows={8}
                value={prescriptionText}
                onChange={(e) => setPrescriptionText(e.target.value)}
              />

              <button className="doctor-prescription-btn" onClick={handleSubmitPrescription}>
                {isEditing ? 'Update Prescription' : 'Submit Prescription'}
              </button>

              {!isEditing && (
                <button className="doctor-done-btn" onClick={handleMarkDone}>
                  Mark as Done
                </button>
              )}

              {statusMessage && <p className="doctor-status-message">{statusMessage}</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default DoctorDashboard;
