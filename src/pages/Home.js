import React from 'react';
import { Button, Container, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AppointmentForm from '../components/AppointmentForm';

export default function Home() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <Typography variant="h4" gutterBottom align="center">Book Appointment</Typography>
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <AppointmentForm />
        <Button variant="contained" color="primary" onClick={() => navigate('/appointments')} sx={{ mt: 2 }}>
          View Appointments
        </Button>
      </Box>
    </Container>
  );
}
