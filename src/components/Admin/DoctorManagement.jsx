import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container, Typography, TextField, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, Snackbar, Alert, Box
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

function DoctorManagement() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', designation: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/doctors/getdoctors');
      setDoctors(res.data);
    } catch (err) {
      console.error('Error fetching doctors:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const hospital_id = localStorage.getItem('hospital_id');
      const doctorData = { ...form, hospital_id };

      if (editingId) {
        await axios.put(`http://localhost:8080/api/doctors/${editingId}`, doctorData);
        setMessage('Doctor updated successfully');
      } else {
        await axios.post('http://localhost:8080/api/doctors', doctorData);
        setMessage('Doctor added successfully');
      }

      setForm({ name: '', email: '', password: '', designation: '' });
      setEditingId(null);
      fetchDoctors();
      setOpenSnackbar(true);
    } catch (err) {
      console.error('Error saving doctor:', err);
      setMessage('Operation failed');
      setOpenSnackbar(true);
    }
  };

  const handleEdit = (doctor) => {
    setForm({
      name: doctor.name,
      email: doctor.email,
      password: doctor.password,
      designation: doctor.designation,
    });
    setEditingId(doctor.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/doctors/${id}`);
      setMessage('Doctor deleted successfully');
      fetchDoctors();
      setOpenSnackbar(true);
    } catch (err) {
      console.error('Error deleting doctor:', err);
      setMessage('Delete failed');
      setOpenSnackbar(true);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Doctor Management</Typography>

      <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
        <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth />
        <TextField label="Email" name="email" type="email" value={form.email} onChange={handleChange} fullWidth />
        <TextField label="Password" name="password" type="password" value={form.password} onChange={handleChange} fullWidth />
        <TextField label="Designation" name="designation" value={form.designation} onChange={handleChange} fullWidth />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          {editingId ? 'Update Doctor' : 'Add Doctor'}
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Designation</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {doctors.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.email}</TableCell>
                <TableCell>{doc.designation}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(doc)} startIcon={<Edit />} color="info">Edit</Button>
                  <Button onClick={() => handleDelete(doc.id)} startIcon={<Delete />} color="error">Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={() => setOpenSnackbar(false)}>
        <Alert severity="info" onClose={() => setOpenSnackbar(false)}>{message}</Alert>
      </Snackbar>
    </Container>
  );
}

export default DoctorManagement;
