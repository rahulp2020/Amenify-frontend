import React from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { List, ListItem, ListItemText, Button, Box } from '@mui/material';

const ALL_APPOINTMENTS = gql`
  query {
    allAppointments {
      id
      name
      time
      status
      address
      createdAt
    }
  }
`;

const CANCEL_APPOINTMENT = gql`
  mutation CancelAppointment($id: ID!) {
    cancelAppointment(id: $id) {
      success
    }
  }
`;

export default function AppointmentList() {
  const { data, loading, error, refetch } = useQuery(ALL_APPOINTMENTS);
  const [cancelAppointment] = useMutation(CANCEL_APPOINTMENT);

  const handleCancel = async (id) => {
    await cancelAppointment({ variables: { id } });
    refetch();
  };

  if (loading) return <Box>Loading...</Box>;
  if (error) return <Box color="error.main">Error: {error.message}</Box>;

  return (
    <List>
      {data?.allAppointments.map((appt) => (
        <ListItem key={appt.id} divider>
          <ListItemText
            primary={`${appt.name || 'No Name'} - ${appt.address}`}
            secondary={`Time: ${appt.time} | Status: ${appt.status}`}
          />
          {appt.status !== 'Cancelled' && (
            <Button variant="outlined" color="error" onClick={() => handleCancel(appt.id)}>
              Cancel
            </Button>
          )}
        </ListItem>
      ))}
    </List>
  );
}
