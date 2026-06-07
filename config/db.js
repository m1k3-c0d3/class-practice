const { Pool } =  require('pg')
require('dotenv').config();

const pool = new Pool({
    user: process.env.user,
    host: process.env.host,
    port: process.env.port,
    database: process.env.database,
    password: process.env.password
})

module.exports = pool;