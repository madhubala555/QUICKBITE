const db = require("./src/config/db");

db.query("SHOW TABLES", (err, result) => {
  if (err) {
    console.log("Error:", err.message);
  } else {
    console.log("Tables in database:", result);
  }
});