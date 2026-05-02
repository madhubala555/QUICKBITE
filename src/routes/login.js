const express = require("express");
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("../config/db");

const router = express.Router();

// Serve login page
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../public", "Login.html"));
});

// Handle login
router.post("/", (req, res) => {
  console.log("Login request received:", req.body);

  const { Email, Password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [Email], async (err, results) => {
    if (err) {
        console.error(err);
        return res.send("<script>alert('Database error'); window.location.href='/Login.html';</script>");
    }

    if (results.length === 0) {
      return res.send("<script>alert('User not found!'); window.location.href='/Login.html';</script>");
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(Password, user.password);

    if (isMatch) {
      // ✅ Store username in session, not email
      req.session.user = user.username;  

      console.log("Logged in as:", req.session.user);

      return res.send("<script>localStorage.setItem('isLoggedIn', 'true'); window.location.href='/MenuPage2.html';</script>");
    } else {
      return res.send("<script>alert('Invalid password!'); window.location.href='/Login.html';</script>");
    }
  });
});

module.exports = router;
