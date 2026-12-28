
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const products = [
    { id: 1, name: "Gold Necklace", price: 2500 },
    { id: 2, name: "Silver Bracelet", price: 1800 },
    { id: 3, name: "Gold Ring", price: 1500 },
    { id: 4, name: "Pearl Earrings", price: 2000 },
    { id: 5, name: "Anklet", price: 1200 }
];

app.get("/api/products", function(req, res) {
    res.status(200).json(products);
});

app.listen(5000, function() {
    console.log("Server running on port 5000");
});
