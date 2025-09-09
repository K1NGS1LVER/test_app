require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();

const pool = mysql.createPool({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// API route
app.get("/api/user", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM USERS");
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Error fetching data" });
  }
});

// Root route
app.get("/", (req, res) => {
  res.status(200).json({ message: "its alive!" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
