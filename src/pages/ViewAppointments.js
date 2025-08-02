import React from 'react';
import { Container, Typography } from '@mui/material';
import AppointmentList from '../components/AppointmentList';

export default function ViewAppointments() {
  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>Appointments</Typography>
      <AppointmentList />
    </Container>
  );
}
