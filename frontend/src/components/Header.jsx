import React from 'react'
export default function Header({fy, setFy}){
  return (
    <header style={{background:'#0b5dc7', color:'#fff', padding:'12px'}}>
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div><strong>ICD10 Clone</strong></div>
        <div>
          <label htmlFor="fy-select" style={{marginRight:8}}>Fiscal Year</label>
          <select id="fy-select" value={fy} onChange={e=>setFy(e.target.value)}>
            <option>FY2026</option>
            <option>FY2025</option>
            <option>FY2024</option>
          </select>
        </div>
      </div>
    </header>
  )
}
