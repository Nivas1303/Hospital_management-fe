import { useState, useEffect } from 'react';
import './PatientWelcome.css';

function PatientWelcome({ onContinue }) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="welcome-container">
      <h1 className="animated-text">Welcome, Patient</h1>
      {showButton && (
        <button className="dashboard-button" onClick={onContinue}>
          View Dashboard
        </button>
      )}
    </div>
  );
}

export default PatientWelcome;
