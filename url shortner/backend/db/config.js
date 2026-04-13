const { Pool } = require('pg')
 
const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: 'postgress',
   database: 'url_shortener',
    port: 5432,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  maxLifetimeSeconds: 60,
})



// Test connection (optional)
pool.connect()
  .then(client => {
    console.log('✅ Connected to PostgreSQL')
    client.release()
  })
  .catch(err => {
    console.error('❌ Connection error', err)
  })

module.exports = pool