import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [role, setRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError('');
    setSuccess('');

    try {
      let endpoint = '';
      if (role === 'admin') {
        endpoint = 'http://localhost:8080/api/admins/getadmin';
      } else if (role === 'doctor') {
        endpoint = 'http://localhost:8080/api/doctors/getdoctors';
      } else {
        endpoint = 'http://localhost:8080/api/patients/getpatients';
      }

      const res = await axios.get(endpoint);
      let user = null;

      if (Array.isArray(res.data)) {
        user = res.data.find(u => u.email === email && u.password === password);
      } else if (res.data.email && res.data.password) {
        if (res.data.email === email && res.data.password === password) {
          user = res.data;
        }
      }

      if (user) {
        setSuccess(`Login successful as ${role}`);
        if (role === 'admin') {
          localStorage.setItem('hospital_id', user.hospitalId);
          navigate('/admin');
        } else if (role === 'doctor') {
          localStorage.setItem('doctor_id', user.id);
          navigate('/doctor');
        } else {
          localStorage.setItem('patient_id', user.id);
          navigate('/patient/welcome'); 
        }
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Login</h2>

        <select
          className="role-dropdown"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="email"
          className="input-field"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-field"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-button" onClick={handleLogin}>
          Login
        </button>

        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
      </div>
    </div>
  );
}

export default Login;
