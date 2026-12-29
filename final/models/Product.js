
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        required: true,
        enum: ["Necklaces", "Earrings", "Bracelets", "Rings"]
    },

    image: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    stock: {
        type: Number,
        min: 0,
        default: 10
    }
}, {
    timestamps: true
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
