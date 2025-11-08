const express = require('express')
const router = express.Router()
router.get('/info', (req,res)=> res.json({name:'ICD10-Clone API', version:'0.1.0'}))
module.exports = router
