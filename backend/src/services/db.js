const { Pool } = require('pg')
const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgres://icduser:icdpass@localhost:5432/icd10' })

module.exports = {
  async searchCodes(q, fy='FY2026'){
    const sql = `SELECT code, description, category, notes FROM codes WHERE (code ILIKE $1 OR description ILIKE $1) AND fy = $2 LIMIT 200`
    const val = [`%${q}%`, fy]
    const { rows } = await pool.query(sql, val)
    return rows
  },
  async prefixSuggestions(q, fy='FY2026'){
    const sql = `SELECT code, description FROM codes WHERE (description ILIKE $1 OR code ILIKE $1) AND fy=$2 LIMIT 25`
    const val = [`${q}%`, fy]
    const { rows } = await pool.query(sql, val)
    return rows.map(r=>({label: r.description, code: r.code}))
  }
}
