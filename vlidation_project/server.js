import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mysql from "mysql2";


console.log("DB USER:", process.env.DB_USER);
console.log("DB NAME:", process.env.DB_NAME);
const app = express();
app.use(express.json());



// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    allowPublicKeyRetrieval: true,
    ssl: false
});

// Database Connect
db.connect((err) => {
    if (err) {
        console.log("Database Error:", err.message);
        return;
    }

    console.log("MySQL Connected");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});

// Registration API
app.post("/register", (req, res) => {

    try {
        const { name, email, password } = req.body;

        if (!name) throw new Error("Name is required");
        if (!email) throw new Error("Email is required");
        if (!password || password.length < 8) {
            throw new Error("Password must be 8 characters");
        }

        const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, password], (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Registration successful",
                id: result.insertId
            });
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});