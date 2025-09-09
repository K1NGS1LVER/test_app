require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = Express();

const pool = mysql.createPool({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

app.get("api/user", async (req, res) => {
  try {
    const [rows] = pool.query("SELECT * from USERS");
    res.json(rows);
  } catch (e) {
    res.status(500).json({ message: "err fetching data " });
  }
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(` server running on ${PORT}`);
});
