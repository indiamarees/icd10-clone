const express = require('express')
const cors = require('cors')
const app = express()
const codes = require('./routes/codes')
const meta = require('./routes/meta')

app.use(cors())
app.use(express.json())
app.use('/api/codes', codes)
app.use('/api/meta', meta)

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('API running on', PORT))
