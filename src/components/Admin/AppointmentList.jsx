import { useState, useEffect } from 'react';
import axios from 'axios';

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/appointments/allappointments');
      setAppointments(res.data);
      setCount(null); 
      setError('');
    } catch (err) {
      console.error('Error fetching appointments:', err);
      setError('Failed to load appointments');
    }
  };

  const fetchByDate = async () => {
    if (!selectedDate) return;

    try {
      const res = await axios.get(`http://localhost:8080/api/appointments/bydate?date=${selectedDate}`);
      setAppointments(res.data.appointments);
      setCount(res.data.count);
      setError('');
    } catch (err) {
      console.error('Error fetching appointments by date:', err);
      setError('Failed to fetch appointments for selected date');
    }
  };

  const formatDateTime = (dateTimeStr) => {
    const dt = new Date(dateTimeStr);
    return {
      date: dt.toLocaleDateString(),
      time: dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <div className="appointment-list">
      <h3>Appointment List</h3>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
        <button onClick={fetchByDate} style={{ marginLeft: '10px' }}>
          Fetch by Date
        </button>
        <button onClick={fetchAppointments} style={{ marginLeft: '10px' }}>
          Show All
        </button>
      </div>

      {count !== null && (
        <p><strong>Total Appointments on {selectedDate}:</strong> {count}</p>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table className="appointment-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Daily ID</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => {
            const { date, time } = formatDateTime(appt.appointmentDateTime);
            return (
              <tr key={appt.id}>
                <td>{appt.id}</td>
                <td>{date}</td>
                <td>{time}</td>
                <td>{appt.dailyId ?? 'N/A'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AppointmentList;
