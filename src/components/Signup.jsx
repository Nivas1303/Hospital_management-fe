import { useState, useEffect } from 'react';
import axios from 'axios';

function Signup() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hospitalId, setHospitalId] = useState('');
  const [hospitals, setHospitals] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/api/hospitals')
      .then(res => setHospitals(res.data))
      .catch(err => console.error('Error fetching hospitals:', err));
  }, []);

  const handleSignup = async () => {
    setError('');
    setSuccess('');

    try {
      await axios.post('http://localhost:8080/api/patients/createpatients', {
        name,
        age: parseInt(age),
        contact,
        address,
        email,
        password,
        hospitalId: parseInt(hospitalId)
      });

      setSuccess('Signup successful!');
      setName('');
      setAge('');
      setContact('');
      setAddress('');
      setEmail('');
      setPassword('');
      setHospitalId('');
    } catch (err) {
      console.error('Signup error:', err);
      setError('Signup failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Patient Signup</h2>

        <input type="text" className="input-field" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" className="input-field" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" className="input-field" placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} />
        <input type="text" className="input-field" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
        <input type="email" className="input-field" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="input-field" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <select
          className="role-dropdown"
          value={hospitalId}
          onChange={(e) => setHospitalId(e.target.value)}
        >
        <option value="">Select Hospital</option>
        {hospitals.map(h => (
        <option key={h.id} value={h.id}>{h.name}</option>
        ))}
        </select>


        <button className="login-button" onClick={handleSignup}>Signup</button>

        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
      </div>
    </div>
  );
}

export default Signup;
