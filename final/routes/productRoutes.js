
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// Homepage - get all products from MongoDB
router.get("/", async function(req, res) {
    try {
        const products = await Product.find();

        res.render("index", {
            products: products
        });

    } catch (error) {
        res.status(500).send("Unable to load products");
    }
});

// Product details - find one product by ID
router.get("/products/:id", async function(req, res) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).render("404");
        }

        res.render("product", {
            product: product
        });

    } catch (error) {
        res.status(404).render("404");
    }
});

module.exports = router;
