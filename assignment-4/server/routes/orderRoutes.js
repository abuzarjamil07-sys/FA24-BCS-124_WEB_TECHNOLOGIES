
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

// PLACE ORDER
router.post("/", authMiddleware, async function(req, res) {
    try {
        const { products, totalPrice } = req.body;

        if (!products || products.length === 0 || !totalPrice) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        const newOrder = new Order({
            user: req.userId,
            products: products,
            totalPrice: totalPrice
        });

        await newOrder.save();

        res.status(201).json({
            message: "Order placed successfully",
            order: newOrder
        });

    } catch (error) {
        res.status(500).json({
            message: "Order failed"
        });
    }
});

module.exports = router;
