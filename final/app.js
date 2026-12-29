
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

// Product routes
const productRoutes = require("./routes/productRoutes");
app.use("/", productRoutes);

// Start server after database connection
mongoose.connect(process.env.MONGO_URI)
    .then(function() {
        console.log("Connected to MongoDB");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, function() {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(function(error) {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1);
    });
