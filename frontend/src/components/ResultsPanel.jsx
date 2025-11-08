import React from 'react'
export default function ResultsPanel({results}){
  if (!results) return <div className="card">No results yet — try searching for a disease or code.</div>
  if (results.error) return <div className="card" style={{color:'red'}}>{results.error}</div>
  return (
    <div>
      <div style={{display:'flex', gap:8}}>
        <div className="card">Diseases ({(results.disease||[]).length})</div>
        <div className="card">External ({(results.external||[]).length})</div>
        <div className="card">Drugs ({(results.drugs||[]).length})</div>
        <div className="card">Neoplasms ({(results.neoplasms||[]).length})</div>
      </div>
      <div style={{marginTop:12}}>
        {(results.disease||[]).map(r=>(
          <div key={r.code} className="card">
            <div><strong>{r.code} — {r.description}</strong></div>
            <div style={{fontSize:13}}>{r.notes||'—'}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
