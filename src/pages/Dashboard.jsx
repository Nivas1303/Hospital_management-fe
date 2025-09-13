import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [admin, setAdmin] = useState(null);
  const [hospital, setHospital] = useState(null);

  useEffect(() => {
    axios.get('/api/admins/1')
      .then(res => {
        setAdmin(res.data);
        return axios.get(`/api/hospitals/${res.data.hospital_id}`);
      })
      .then(res => {
        setHospital(res.data);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
      });
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {admin && (
        <div>
          <p><strong>Username:</strong> {admin.username}</p>
          <p><strong>Email:</strong> {admin.email}</p>
        </div>
      )}
      {hospital && (
        <div>
          <h3>Hospital Info</h3>
          <p><strong>Name:</strong> {hospital.name}</p>
          <p><strong>Location:</strong> {hospital.location}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
