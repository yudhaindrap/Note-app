import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Register from './components/register';
import Login from './components/login';
import Dashboard from './pages/dashboard';

function PrivateRoute({ children }) {
  const location = useLocation();
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace state={{ from: location }} />;
}

function App() {
  return <Router>
    <ToastContainer position="top-center" autoClose={2500} />
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/guest" element={<Dashboard guestMode />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
    </Routes>
  </Router>;
}
export default App;

