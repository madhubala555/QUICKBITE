const express = require("express");
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("../config/db");

const router = express.Router();

// Serve signup page
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../public", "SignUp.html"));
});

// Handle signup
router.post("/", async (req, res) => {
  console.log("Signup request received:", req.body);

  const { Username, Email, Password } = req.body;
  if (!Username || !Email || !Password) {
    return res.send("<script>alert('Please provide Username, Email, and Password'); window.location.href='/SignUp.html';</script>");
  }
  
  const hashedPassword = await bcrypt.hash(Password, 10);

  const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  db.query(sql, [Username, Email, hashedPassword], function(err, results) {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.send("<script>alert('Email already exists!'); window.location.href='/SignUp.html';</script>");
      }
      return res.send("<script>alert('Database error'); window.location.href='/SignUp.html';</script>");
    }
    return res.send("<script>alert('Signup successful! Please login.'); window.location.href='/Login.html';</script>");
  });
});

module.exports = router;
