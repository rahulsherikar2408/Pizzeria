import mongoose from "mongoose";

const pizzaSchema = mongoose.Schema({
    id: String,
    type: String,
    price: Number,
    name: String,
    image: String,
    description: String,
    ingredients: [String],
    topping: [String]
}, { timestamps: true });

const Pizza = mongoose.model('pizzas', pizzaSchema);

export default Pizza;