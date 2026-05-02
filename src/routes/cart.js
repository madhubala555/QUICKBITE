const express = require("express");
const db = require("../config/db");

const router = express.Router();

// Get cart items for a user
router.get("/", (req, res) => {
  let userName = req.session.user || "Divya"; // Assuming a default user for now if session isn't strictly enforced
  const sql = "SELECT * FROM cart WHERE user_name = ?";
  db.query(sql, [userName], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// Add or update a cart item
router.post("/", (req, res) => {
  let userName = req.session.user || "Divya"; 
  const { product_name, price, quantity } = req.body;
  const total = price * quantity;

  // Check if item already exists in cart
  const checkSql = "SELECT * FROM cart WHERE user_name = ? AND product_name = ?";
  db.query(checkSql, [userName, product_name], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }

    if (results.length > 0) {
      // If it exists, update quantity and total
      const updateSql = "UPDATE cart SET quantity = quantity + ?, total = total + ? WHERE user_name = ? AND product_name = ?";
      db.query(updateSql, [quantity, total, userName, product_name], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send("Database error");
        }
        res.send("Cart updated");
      });
    } else {
      // If it doesn't exist, insert new item
      const insertSql = "INSERT INTO cart (user_name, product_name, price, quantity, total) VALUES (?, ?, ?, ?, ?)";
      db.query(insertSql, [userName, product_name, price, quantity, total], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send("Database error");
        }
        res.send("Item added to cart");
      });
    }
  });
});

// Remove item from cart completely
router.delete("/", (req, res) => {
  let userName = req.session.user || "Divya";
  const { product_name } = req.body;

  const sql = "DELETE FROM cart WHERE user_name = ? AND product_name = ?";
  db.query(sql, [userName, product_name], function(err) {
    if (err) {
        console.error(err);
        return res.status(500).send("Database error");
    }
    res.send("Item removed from cart");
  });
});

module.exports = router;
