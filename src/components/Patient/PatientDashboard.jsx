import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AppointmentBooking from './AppointmentsBooking';
import './PatientDashboard.css';

function PatientDashboard() {
  const [activeSection, setActiveSection] = useState('prescriptions');
  const [menuOpen, setMenuOpen] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);
  const navigate = useNavigate();
  const patientId = localStorage.getItem('patient_id');

  const handleLogout = () => {
    localStorage.removeItem('patient_id');
    navigate('/');
  };

  useEffect(() => {
    if (activeSection === 'prescriptions') {
      axios.get(`http://localhost:8080/api/patients/${patientId}/prescriptions`)
        .then(res => setPrescriptions(res.data))
        .catch(err => console.error('Error fetching prescriptions:', err));
    }
  }, [activeSection, patientId]);

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <div className="patient-dashboard-container">
      <header className="patient-dashboard-header">
        <div className="patient-hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
        <h2>Patient Dashboard</h2>
        <button className="patient-logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="patient-dashboard-body">
        {menuOpen && (
          <nav className="patient-sidebar">
            <button onClick={() => setActiveSection('prescriptions')}>Prescriptions</button>
            <button onClick={() => setActiveSection('appointments')}>Book Appointments</button>
          </nav>
        )}

        <main className="patient-content-area">
          {activeSection === 'prescriptions' ? (
            <div className="patient-placeholder">
              <h3>Your Prescriptions</h3>
              {prescriptions.length === 0 ? (
                <p>No prescriptions found.</p>
              ) : (
                <div className="patient-prescription-list">
                  <ul>
                    {prescriptions.map(p => {
                      const { date, time } = formatDateTime(p.appointment.appointmentDateTime);
                      return (
                        <li key={p.id} className="patient-prescription-card">
                          <strong>Medicine:</strong> {p.medicineDetails}<br />
                          <strong>Appointment ID:</strong> {p.appointment.id}<br />
                          <strong>Date:</strong> {date}<br />
                          <strong>Time:</strong> {time}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <AppointmentBooking />
          )}
        </main>
      </div>
    </div>
  );
}

export default PatientDashboard;
