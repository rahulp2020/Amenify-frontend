import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { useMutation, gql } from '@apollo/client';

const CREATE_APPOINTMENT = gql`
  mutation CreateAppointment($time: DateTime!, $name: String!, $address: String!) {
    createAppointment(time: $time, name: $name, address: $address) {
      appointment {
        id
        name
        time
        address
        createdAt
      }
    }
  }
`;

export default function AppointmentForm() {
  const [form, setForm] = useState({ name: '', address: '', time: '' });
  const [createAppointment, { loading, error, data }] = useMutation(CREATE_APPOINTMENT);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Format time to 'YYYY-MM-DDTHH:MM:SS+00:00' using Date object
    let formattedTime = form.time;
    if (formattedTime) {
      const date = new Date(form.time);
      if (!isNaN(date.getTime())) {
        formattedTime = date.toISOString(); // 'YYYY-MM-DDTHH:MM:SS.sssZ'
      }
    }
    const variables = { ...form, time: formattedTime };
    console.log('Mutation variables:', variables);
    await createAppointment({ variables });
    setForm({ name: '', address: '', time: '' });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth required sx={{ mb: 2 }} />
      <TextField label="Address" name="address" value={form.address} onChange={handleChange} fullWidth required sx={{ mb: 2 }} />
      <TextField label="Time" name="time" value={form.time} onChange={handleChange} fullWidth required sx={{ mb: 2 }} type="datetime-local" InputLabelProps={{ shrink: true }} />
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <Button type="submit" variant="contained" color="success" disabled={loading}>Book</Button>
      </Box>
      {error && <Box color="error.main">Error: {error.message}</Box>}
      {data && <Box color="success.main">Appointment booked!</Box>}
    </Box>
  );
}
