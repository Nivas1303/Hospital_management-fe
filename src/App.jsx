import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard1';
import DoctorDashboard from './components/Doctor/DoctorDashboard';
import PatientWelcome from './components/Patient/PatientWelcome';
import PatientDashboard from './components/Patient/PatientDashboard';
import './App.css';

function App() {
  const [activeForm, setActiveForm] = useState(null);

  return (
    <Router>
      <div className="main-container">
        <Routes>
          <Route
            path="/"
            element={
              !activeForm ? (
                <div className="entry-options">
                  <h1 onClick={() => setActiveForm('login')}>Login</h1>
                  <span>|</span>
                  <h1 onClick={() => setActiveForm('signup')}>Signup</h1>
                </div>
              ) : activeForm === 'login' ? (
                <div className="form-wrapper"><Login /></div>
              ) : (
                <div className="form-wrapper"><Signup /></div>
              )
            }
          />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/doctor/*" element={<DoctorDashboard />} />
          <Route path="/patient/welcome" element={<PatientWelcome onContinue={() => window.location.href = '/patient'} />} />
          <Route path="/patient/*" element={<PatientDashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
