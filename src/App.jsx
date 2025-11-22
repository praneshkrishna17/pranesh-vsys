// src/App.jsx
import React from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Elections from './components/Elections';
import AdminDashboard from './components/AdminDashboard';
import CreateElection from './components/CreateElection';
import CreateCandidate from './components/CreateCandidate';
import { isAuthenticated, logout } from './services/auth';

function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

export default function App(){
  const nav = useNavigate();
  const tokened = isAuthenticated();

  function handleLogout(){
    logout();
    nav('/login');
  }

  return (
    <div className="container">
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:12}}>
        <h2>Livin — Election App</h2>
        <nav style={{display:'flex', gap:12}}>
          <Link to="/elections">Elections</Link>
          {tokened ? (
            <>
              <Link to="/admin">Admin</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>

      <main style={{padding:12}}>
        <Routes>
          <Route path="/" element={<Navigate to="/elections" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/elections" element={<PrivateRoute><Elections /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/create-election" element={<PrivateRoute><CreateElection /></PrivateRoute>} />
          <Route path="/admin/create-candidate" element={<PrivateRoute><CreateCandidate /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  );
}
