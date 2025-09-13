import { useState, useEffect } from 'react';
import axios from 'axios';


function PrescriptionList() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/prescriptions/allprescriptions');
      setPrescriptions(res.data);
    } catch (err) {
      console.error('Error fetching prescriptions:', err);
      setError('Failed to load prescriptions');
    }
  };

  return (
    <div className="prescription-list">
      <h3>Prescription List</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table className="prescription-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Medicines</th>
            <th>Appointment ID</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((presc) => (
            <tr key={presc.id}>
              <td>{presc.id}</td>
              <td>{presc.medicineDetails}</td>
              <td>{presc.appointmentId ?? 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PrescriptionList;
