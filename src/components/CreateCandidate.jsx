// src/components/CreateCandidate.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CreateCandidate(){
  const [form, setForm] = useState({ election:'', name:'', party:'', location:'', symbol:'', bio:'', manifesto:'' });
  const [elections, setElections] = useState([]);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  useEffect(()=>{
    API.get('elections/').then(r=>setElections(r.data)).catch(()=>{});
  },[]);

  async function submit(e){
    e.preventDefault();
    try{
      // endpoint: 'candidates/' by default. If your backend expects 'candidates/create/', change to that.
      await API.post('candidates/', form);
      setMsg('Created');
      nav('/admin');
    }catch(err){
      setMsg(JSON.stringify(err.response?.data || err.message));
    }
  }

  return (
    <div>
      <h3>Create Candidate</h3>
      <form onSubmit={submit}>
        <select value={form.election} onChange={e=>setForm({...form, election:e.target.value})}>
          <option value="">Select election</option>
          {elections.map(ev => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
        </select>
        <input placeholder="name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="party" value={form.party} onChange={e=>setForm({...form, party:e.target.value})} />
        <input placeholder="location" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
        <input placeholder="symbol (url or identifier)" value={form.symbol} onChange={e=>setForm({...form, symbol:e.target.value})} />
        <textarea placeholder="bio" value={form.bio} onChange={e=>setForm({...form, bio:e.target.value})} />
        <textarea placeholder="manifesto" value={form.manifesto} onChange={e=>setForm({...form, manifesto:e.target.value})} />
        <button type="submit">Create</button>
      </form>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
    </div>
  );
}
