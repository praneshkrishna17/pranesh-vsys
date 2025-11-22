// src/components/Elections.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

export default function Elections(){
  const [list, setList] = useState([]);
  useEffect(()=> {
    API.get('elections/').then(r=>setList(r.data)).catch(()=>{});
  },[]);
  return (
    <div>
      <h3>Elections</h3>
      <ul>
        {list.map(ev => (
          <li key={ev.id}>
            <Link to={`/elections/${ev.id}`}>{ev.title}</Link> — {ev.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

