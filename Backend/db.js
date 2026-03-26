const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    port: process.env.PORT,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE
})

pool.connect().then(() => {
    console.log("database connected...")
})

module.exports = pool;