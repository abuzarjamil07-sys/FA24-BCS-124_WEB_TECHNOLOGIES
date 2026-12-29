
const express = require("express");
const path = require("path");

const app = express();

// Set EJS as our view engine
app.set("view engine", "ejs");

// Set the views folder
app.set("views", path.join(__dirname, "views"));

// Serve CSS and images from public
app.use(express.static(path.join(__dirname, "public")));

// Temporary product for testing
// We will replace this with MongoDB data later
const products = [
    {
        _id: "1",
        name: "Waterproof Hoop Earrings",
        price: 2200,
        category: "Earrings",
        image: "/images/hoops.svg",
        description: "Lightweight waterproof hoops made for 24/7 wear.",
        stock: 10
    }
];

// Homepage
app.get("/", function(req, res) {
    res.render("index", { products: products });
});

// Product details
app.get("/products/:id", function(req, res) {

    const product = products.find(function(item) {
        return item._id === req.params.id;
    });

    if (!product) {
        return res.status(404).send("Product not found");
    }

    res.render("product", { product: product });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
    console.log(`Server running on port ${PORT}`);
});
