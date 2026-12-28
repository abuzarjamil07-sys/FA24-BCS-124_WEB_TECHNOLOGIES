
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database connection
const connectDB = require("./config/database");

// Import routes
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Custom request logger
app.use(function(req, res, next) {
    console.log(req.method + " " + req.url);
    next();
});

// API routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Home route
app.get("/", function(req, res) {
    res.send("Russet Backend is Running!");
});

// Connect database and start server
connectDB().then(function() {
    app.listen(process.env.PORT || 5000, function() {
        console.log("Server is running on port " + (process.env.PORT || 5000));
    });
});
