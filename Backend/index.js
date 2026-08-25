import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import pizzaRoute from "./routes/pizzaRouter.js";
import ingredientRoute from "./routes/ingredientsRouter.js";
import orderRoute from "./routes/orderRouter.js";

const app = express();
const PORT = 8000;

// MongoDB Connection
connectDB();

// Middleware
// CORS resource sharing
app.use(cors({
    origin: "http://localhost:4200"
}))
app.use(express.json());

// Routes
app.use('/api/pizza', pizzaRoute);
app.use('/api/ingredients', ingredientRoute);
app.use('/api/order', orderRoute);

app.listen(PORT, () => {
    console.log(`Server started at PORT: ${PORT}`);
})