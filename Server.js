const express = require("express");
const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT || 4000;
const bodyParser = require("body-parser");
const path = require("path");
const { review } = require("./src/routes/customerfeedback");

//Import routes
const loginRoutes = require("./src/routes/login");
const signupRoutes = require("./src/routes/signup");
const cartRoutes = require("./src/routes/cart");
const paymentRoutes = require("./src/routes/payment");
const contactRoutes = require("./src/routes/contact");
const session = require("express-session");
const app = express();

app.use(session({
  secret: "yourSecretKey",
  resave: false,
  saveUninitialized: true,
}));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Serve HTML/CSS/JS from public folder
app.use(express.static(path.join(__dirname, "public"))); 

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "HomePage.html"));
});

// Feedback page
app.get("/feedback", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "feedback.html"));
});

// Feedback API
const db = require("./src/config/db");
app.post("/feedback", review(db));

// Use routes
app.use("/login", loginRoutes);
app.use("/signup", signupRoutes);
app.use("/cart", cartRoutes);
app.use("/payment", paymentRoutes);
app.use("/contact", contactRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

