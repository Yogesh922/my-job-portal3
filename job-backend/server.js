import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// 1. Create the Connection to your local MySQL
const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Default XAMPP user
  password: '',      // Default XAMPP password is empty
  database: 'mysql'  // We connect to the system db first to setup
});

// 2. Setup Database and Table
const initializeDB = async () => {
  try {
    // Add this line inside your initializeDB function in server.js
    //await db.query("ALTER TABLE jobs ADD COLUMN IF NOT EXISTS date_posted TIMESTAMP DEFAULT CURRENT_TIMESTAMP");
    await db.query("CREATE DATABASE IF NOT EXISTS job_portal");
    await db.query("USE job_portal");
    await db.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        company VARCHAR(255),
        location VARCHAR(255),
        description TEXT
      )
    `);
    console.log("⭐⭐⭐ MYSQL LOCAL DATABASE CONNECTED! ⭐⭐⭐");
  } catch (err) {
    console.error("❌ MySQL Connection Error:", err.message);
  }
};

initializeDB();

// A simple test route to get jobs
app.get('/jobs', async (req, res) => {
  const [rows] = await db.query("SELECT * FROM jobs");
  res.json(rows);
});
// Route to POST (Create) a new job
app.post('/api/jobs', async (req, res) => {
  try {
    const { title, company, location, description } = req.body;
    const query = "INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)";
    const [result] = await db.execute(query, [title, company, location, description]);
    
    res.status(201).json({ message: "Job added successfully!", jobId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route to GET all jobs
app.get('/api/jobs', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM jobs ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Route to DELETE a job
app.delete('/api/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM jobs WHERE id = ?", [id]);
    res.json({ message: "Job deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.listen(5000, () => console.log("🚀 Server is live on port 5000"));