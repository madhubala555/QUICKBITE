const mysql = require('mysql2');

const db = mysql.createConnection({
  host: "tramway.proxy.rlwy.net",
  port: 25952,
  user: "root",
  password: "eoEgodzLWuBNlQUbzKDdqdFqIybQRGzG",
  database: "railway"
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL: " + err.message);
    return;
  }
  console.log("MySQL Connected to 'canteen' database!");

  // Create tables if they don't exist
  const createUsers = `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255)
  )`;

  const createCart = `CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255),
    product_name VARCHAR(255),
    price DECIMAL(10,2),
    quantity INT,
    total DECIMAL(10,2)
  )`;

  const createOrders = `CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255),
    total_amount DECIMAL(10,2),
    payment_method VARCHAR(255),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`;

  const createFeedback = `CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    mobile VARCHAR(255),
    comment TEXT,
    rating INT
  )`;

  const createContact = `CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`;

  db.query(createUsers, (err) => { if(err) console.error(err); });
  db.query(createCart, (err) => { if(err) console.error(err); });
  db.query(createOrders, (err) => { if(err) console.error(err); });
  db.query(createFeedback, (err) => { if(err) console.error(err); });
  db.query(createContact, (err) => { if(err) console.error(err); });
});

module.exports = db;
