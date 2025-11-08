const express = require('express')
const router = express.Router()
const db = require('../services/db')

router.get('/search', async (req,res)=>{
  const {q, fy} = req.query
  if (!q) return res.status(400).json({error:'q required'})
  try{
    const rows = await db.searchCodes(q, fy)
    const response = {
      disease: rows.filter(r=>r.category==='disease'),
      external: rows.filter(r=>r.category==='external'),
      drugs: rows.filter(r=>r.category==='drugs'),
      neoplasms: rows.filter(r=>r.category==='neoplasm')
    }
    res.json(response)
  }catch(e){
    console.error(e)
    res.status(500).json({error:'server error'})
  }
})

router.get('/predict', async (req,res)=>{
  const {q, fy} = req.query
  if (!q) return res.json({suggestions: []})
  try{
    const suggestions = await db.prefixSuggestions(q, fy)
    res.json({suggestions})
  }catch(e){
    console.error(e)
    res.json({suggestions: []})
  }
})

module.exports = router
