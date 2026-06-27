const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
});

pool.connect()
  .then(() => console.log('✅ PostgreSQL terhubung!'))
  .catch(err => console.error('❌ Gagal koneksi database:', err.message));

module.exports = pool;