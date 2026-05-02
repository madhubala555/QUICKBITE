const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.post("/", (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";
    db.query(sql, [name, email, message], function(err) {
        if (err) {
            console.error("Contact insertion error:", err);
            return res.send("<script>alert('Error submitting message. Please try again.'); window.location.href='/contact.html';</script>");
        }
        
        return res.send("<script>alert('Thank you for reaching out! We will get back to you soon.'); window.location.href='/HomePage.html';</script>");
    });
});

module.exports = router;
