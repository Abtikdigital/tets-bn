const express = require("express");
const mysql = require("mysql2");

const app = express();

/*
  MySQL Docker connection
  Change host if needed:
  - "mysql"  -> if using docker-compose service name
  - "localhost" -> if mysql running locally
*/
const db = mysql.createConnection({
  host: "mysqlcontainer",
  user: "root",
  password: "root",
  database: "mysql",
  port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    return;
  }
  console.log("✅ MySQL Connected");
});

/* =========================
   ONLY ONE TEST API
========================= */

app.get("/", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, rows) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.json({
      status: "success",
      mysql: "connected",
      result: rows[0].result,
    });
  });
});

/* =========================
   PORT
========================= */

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});
