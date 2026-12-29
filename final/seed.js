
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
    {
        name: "Golden Heart Necklace",
        price: 1800,
        category: "Necklaces",
        image: "/images/necklace.svg",
        description: "A beautiful golden heart necklace.",
        stock: 15
    },
    {
        name: "Classic Hoop Earrings",
        price: 2200,
        category: "Earrings",
        image: "/images/hoops.svg",
        description: "Lightweight hoops for everyday wear.",
        stock: 12
    },
    {
        name: "Silver Charm Bracelet",
        price: 1500,
        category: "Bracelets",
        image: "/images/bracelet.svg",
        description: "A delicate silver charm bracelet.",
        stock: 10
    },
    {
        name: "Pearl Stud Earrings",
        price: 1200,
        category: "Earrings",
        image: "/images/studs.svg",
        description: "Elegant pearl studs for every occasion.",
        stock: 20
    },
    {
        name: "Minimal Gold Ring",
        price: 900,
        category: "Rings",
        image: "/images/ring.svg",
        description: "A simple ring with a timeless look.",
        stock: 8
    },
    {
        name: "Layered Gold Necklace",
        price: 2500,
        category: "Necklaces",
        image: "/images/set.svg",
        description: "A stylish layered necklace.",
        stock: 7
    },
    {
        name: "Crystal Drop Earrings",
        price: 1700,
        category: "Earrings",
        image: "/images/pearls.svg",
        description: "Sparkling crystal drop earrings.",
        stock: 14
    },
    {
        name: "Rose Gold Bracelet",
        price: 1900,
        category: "Bracelets",
        image: "/images/bracelet.svg",
        description: "A rose gold bracelet with a modern finish.",
        stock: 9
    },
    {
        name: "Classic Silver Ring",
        price: 1100,
        category: "Rings",
        image: "/images/ring.svg",
        description: "A classic silver ring.",
        stock: 11
    },
    {
        name: "Dainty Pearl Necklace",
        price: 2100,
        category: "Necklaces",
        image: "/images/pearls.svg",
        description: "A delicate pearl necklace.",
        stock: 6
    },
    {
        name: "Twisted Hoop Earrings",
        price: 1600,
        category: "Earrings",
        image: "/images/hoops.svg",
        description: "Modern twisted hoops.",
        stock: 13
    },
    {
        name: "Everyday Gold Bracelet",
        price: 1400,
        category: "Bracelets",
        image: "/images/anklet.svg",
        description: "A simple bracelet for everyday use.",
        stock: 18
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("12 products inserted successfully");
    } catch (error) {
        console.log("Seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
}

seedDatabase();
