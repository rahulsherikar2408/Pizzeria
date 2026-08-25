import mongoose from "mongoose";

const ingredientSchema = mongoose.Schema({
    id: Number,
    tname: String,
    price: Number,
    image: String
}, { timestamps: true });

const Ingredients = mongoose.model('ingredients', ingredientSchema);

export default Ingredients;