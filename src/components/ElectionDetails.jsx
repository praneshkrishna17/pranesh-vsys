import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import API from '../services/api'

export default function ElectionDetail(){
  const { id } = useParams()
  const [ev, setEv] = useState(null)
  const [candidates, setCandidates] = useState([])
  const [selected, setSelected] = useState(null)
  const [msg, setMsg] = useState('')

  async function load(){
    try{
      const res = await API.get(`elections/${id}/`)
      setEv(res.data)
      // fetch candidates via election detail's candidates field or via endpoint
      setCandidates(res.data.candidates || [])
    }catch(e){ setMsg('Failed to load') }
  }

  async function vote(){
    try{
      if(!selected) { setMsg('Select candidate'); return }
      const res = await API.post(`elections/${id}/vote/`, { candidate_id: selected })
      setMsg('Voted: ' + JSON.stringify(res.data.message))
    }catch(e){
      setMsg(e.response?.data?.error || 'Vote failed')
    }
  }

  useEffect(()=>{ load() }, [id])

  if(!ev) return <div>Loading...</div>

  return (
    <div>
      <h3>{ev.title}</h3>
      <div className="small">Starts: {ev.start_date} Ends: {ev.end_date}</div>
      <p>{ev.description}</p>

      <h4>Candidates</h4>
      {candidates.map(c=>(
        <div key={c.id} className="card">
          <div style={{display:'flex', justifyContent:'space-between'}}><strong>{c.name}</strong><span className="small">{c.party}</span></div>
          <div className="small">{c.bio}</div>
          <label><input type="radio" name="cand" value={c.id} onChange={()=>setSelected(c.id)} /> Select</label>
        </div>
      ))}
      <button onClick={vote}>Vote</button>
      {msg && <div className="small">{msg}</div>}
    </div>
  )
}
