// src/components/AdminDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard(){
  return (
    <div>
      <h3>Admin Dashboard</h3>
      <div style={{display:'flex', gap:12, marginTop:12}}>
        <Link to="/admin/create-election"><button>Create Election</button></Link>
        <Link to="/admin/create-candidate"><button>Create Candidate</button></Link>
      </div>
      <p className="small">Use the admin routes to manage elections and candidates.</p>
    </div>
  );
}
