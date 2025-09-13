import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import DoctorManagement from './Admin/DoctorManagement';
import PatientList from './Admin/PatientList';
import AppointmentList from './Admin/AppointmentList';
import PrescriptionList from './Admin/PrescriptionList';

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/'); 
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰
        </button>
        <h2>Admin Dashboard</h2>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="admin-body">
        <nav className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <ul className="admin-menu">
    <li><Link to="doctors">Manage Doctors</Link></li>
    <li><Link to="patients">View Patients</Link></li>
    <li><Link to="appointments">View Appointments</Link></li>
    <li><Link to="prescriptions">View Prescriptions</Link></li>
  </ul>
</nav>


        <main className="admin-content">
          <Routes>
            <Route path="doctors" element={<DoctorManagement />} />
            <Route path="patients" element={<PatientList />} />
            <Route path="appointments" element={<AppointmentList />} />
            <Route path="prescriptions" element={<PrescriptionList />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
