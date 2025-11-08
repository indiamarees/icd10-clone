import React from 'react'
import axios from 'axios'

export default function SearchBar({fy, query, onQueryChange, onSearch, predictions, setPredictions}){
  const [loading, setLoading] = React.useState(false)

  React.useEffect(()=>{
    if (!query || query.length < 2) { setPredictions([]); return; }
    const id = setTimeout(async ()=>{
      setLoading(true)
      try{
        const res = await axios.get(`/api/codes/predict?q=${encodeURIComponent(query)}&fy=${fy}`)
        setPredictions(res.data.suggestions || [])
      }catch(e){
        setPredictions([])
      }finally{ setLoading(false) }
    }, 220)
    return ()=> clearTimeout(id)
  },[query, fy, setPredictions])

  const submit = async (e)=>{
    e?.preventDefault()
    try{
      const resp = await axios.get(`/api/codes/search?q=${encodeURIComponent(query)}&fy=${fy}`)
      onSearch(resp.data)
    }catch(err){
      onSearch({error:'Server error'})
    }
  }

  return (
    <form onSubmit={submit} aria-label="ICD search form">
      <div>
        <input id="icd-search" value={query} onChange={e=>onQueryChange(e.target.value)}
          placeholder="Search codes or disease name (eg: diabetes)" />
      </div>
      {loading && <div>Loading…</div>}
      {predictions?.length>0 && (
        <ul className="suggestions" role="listbox">
          {predictions.map((p,i)=>(
            <li key={i} role="option" onClick={()=>{ onQueryChange(p.label); submit(); }}>
              {p.label} <small> {p.code||''}</small>
            </li>
          ))}
        </ul>
      )}
      <div style={{marginTop:8}}>
        <button type="submit">Search</button>
      </div>
    </form>
  )
}
