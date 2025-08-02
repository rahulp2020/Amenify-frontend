import React from 'react';
import { ApolloProvider } from '@apollo/client';
import client from './ApolloClient';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ViewAppointments from './pages/ViewAppointments';

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/appointments" element={<ViewAppointments />} />
        </Routes>
      </Router>
    </ApolloProvider>
  );
}

export default App;
