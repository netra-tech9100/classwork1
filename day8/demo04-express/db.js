const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()
//crate mysql conncetion pool

const db = mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT || 3306,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_APPDB,
    connectionLimit:10,
    waitForConnections:true
})

//export the symbols to acess outside this file
module.exports = db