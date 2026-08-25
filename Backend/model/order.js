import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    customerDetails: {
        name: String,
        phoneNumber: String,
        address: String,
        modeOfPayment: String
    },
    pizza: Array,
    ingredients: Array,
    totalPizzaCost: Number,
    totalIngredientCost: Number,
    grandTotal: Number
}, { timestamps: true });

const Order = mongoose.model('order', orderSchema);

export default Order;