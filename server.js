const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =======================
   MongoDB Connection
======================= */
mongoose.connect("mongodb://localhost:27017/storeDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* =======================
   User Schema (Login)
======================= */
const User = mongoose.model("User", {
    username: String,
    password: String
});

/* =======================
   Product Schema
======================= */
const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    quantity: Number
});

const Product = mongoose.model("Product", ProductSchema);

/* =======================
   Sales Schema
======================= */
const Sales = mongoose.model("Sales", {
    productName: String,
    quantity: Number,
    totalPrice: Number,
    date: {
        type: Date,
        default: Date.now
    }
});

/* =======================
   LOGIN API
======================= */
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if(user){
        res.send("success");
    } else {
        res.send("invalid");
    }
});

/* =======================
   ADD PRODUCT
======================= */
app.post("/add-product", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.send("Product Added");
});

/* =======================
   VIEW PRODUCTS
======================= */
app.get("/products", async (req, res) => {
    const data = await Product.find();
    res.json(data);
});

/* =======================
   ADD SALE
======================= */
app.post("/add-sale", async (req, res) => {
    const sale = new Sales(req.body);
    await sale.save();
    res.send("Sale Recorded");
});

/* =======================
   SALES HISTORY
======================= */
app.get("/sales", async (req, res) => {
    const data = await Sales.find();
    res.json(data);
});

/* =======================
   SERVER START
======================= */
app.listen(5000, () => {
    console.log("Server running on port 5000");
});