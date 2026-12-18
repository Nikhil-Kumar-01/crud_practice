const mysql = require('mysql2');
require('dotenv').config();
// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});

// Database connect
db.connect((err) => {
    if (err) {
        console.log("Database Error:", err.message);
        return;
    }

    console.log("Database connected successfully");
});

module.exports = db;