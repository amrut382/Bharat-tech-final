import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ADD USER
router.post("/add-user", (req, res) => {
  const { name, email, password, role } = req.body;
  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User added successfully!", result });
    }
  );
});

router.post("/add-certificate", (req, res) => {
    const { certificate_no, recipient_name, recipient_email, course_name, type, issue_date } = req.body;
  
    db.query(
      "INSERT INTO certificates (certificate_no, recipient_name, recipient_email, course_name, certificate_type, issue_date) VALUES (?, ?, ?, ?, ?, ?)",
      [certificate_no, recipient_name, recipient_email, course_name, type, issue_date],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Certificate generated!", result });
      }
    );
  });

  
  router.post("/add-reset-link", (req, res) => {
    const { user_id, email, token, reset_link, expires_at } = req.body;
  
    db.query(
      "INSERT INTO password_reset_links (user_id, email, token, reset_link, expires_at) VALUES (?, ?, ?, ?, ?)",
      [user_id, email, token, reset_link, expires_at],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Reset link saved!", result });
      }
    );
  });
  

export default router;
