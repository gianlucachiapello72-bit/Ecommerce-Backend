import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {type: String, required: true, minLength: 3, maxLength: 100, trim: true},
    price: {type: Number, required: true, min: 0},
    description: {type: String, required: true, minLength: 4, maxLength: 500, trim: true},
    category: {type: String, required: true, trim: true},
    stock: {type: Number, min: 0, default: 0},
    image: {type: String, trim: true},
    characteristics: { type: [String], default: [] },
}, {timestamps: true}) 

const Product = mongoose.model("Product", productSchema);

export default Product;