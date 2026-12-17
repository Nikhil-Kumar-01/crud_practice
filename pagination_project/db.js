const mysql = require('mysql2');

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'pagination_db'
});

// Database connect
db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('Database connected successfully');
    }
});

// Export database
module.exports = db;