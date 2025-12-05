import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Amrut@123",
  database: "lms"        // IMPORTANT: database name EXACTLY as yours
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
    return;
  }
  console.log("Connected to LMS Database");
});

export default db;

