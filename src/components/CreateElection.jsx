// src/components/CreateElection.jsx
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CreateElection(){
  const [form, setForm] = useState({
    title:'', description:'', start_date:'', end_date:'', allowed_locations:'', is_active:true
  });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      await API.post('elections/', form);
      setMsg('Created');
      nav('/admin');
    }catch(err){
      setMsg(JSON.stringify(err.response?.data || err.message));
    }
  }

  return (
    <div>
      <h3>Create Election</h3>
      <form onSubmit={submit}>
        <input placeholder="title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <textarea placeholder="description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <input placeholder="start_date (YYYY-MM-DDTHH:MM:SSZ)" value={form.start_date} onChange={e=>setForm({...form, start_date:e.target.value})} />
        <input placeholder="end_date (YYYY-MM-DDTHH:MM:SSZ)" value={form.end_date} onChange={e=>setForm({...form, end_date:e.target.value})} />
        <input placeholder="allowed_locations (comma separated)" value={form.allowed_locations} onChange={e=>setForm({...form, allowed_locations:e.target.value})} />
        <label>
          Active:
          <input type="checkbox" checked={form.is_active} onChange={e=>setForm({...form, is_active:e.target.checked})} />
        </label>
        <button type="submit">Create</button>
      </form>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
    </div>
  );
}
