const express = require("express");
const db = require("../config/db");
const path = require("path");

const router = express.Router();

router.post("/", (req, res) => {
    let userName = req.session.user || "Divya"; // Default if not logged in
    const { total_amount, payment_method, address } = req.body;

    // 1. Insert into orders table
    const orderSql = "INSERT INTO orders (user_name, total_amount, payment_method, address) VALUES (?, ?, ?, ?)";
    db.query(orderSql, [userName, total_amount, payment_method, address], function(err, results) {
        if (err) {
            console.error("Order insertion error:", err);
            return res.send("<script>alert('Error processing payment. Please try again.'); window.location.href='/Payment.html';</script>");
        }

        // 2. Clear the user's cart in the database
        const clearCartSql = "DELETE FROM cart WHERE user_name = ?";
        db.query(clearCartSql, [userName], function(err) {
            if (err) {
                console.error("Cart clear error:", err);
            }
            
            // 3. Return success and redirect to HomePage
            return res.send("<script>setTimeout(function(){ alert('Payment Successful! Your order has been placed.'); window.location.replace('/HomePage.html'); }, 100);</script>");
        });
    });
});

module.exports = router;
