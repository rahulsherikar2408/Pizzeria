import fs from "fs";
import connectDB from "./config/db.js";
import Pizza from "./model/pizza.js";
import Ingredients from "./model/ingredients.js";


const pizzaData = JSON.parse(
    fs.readFileSync("./Data/pizza.json", "utf-8")
);

const ingredientData = JSON.parse(
    fs.readFileSync("./Data/ingredients.json", "utf-8")
);

const seedData = async () => {
    try {
        await connectDB();

        const pizzaCount = await Pizza.countDocuments();
        const ingredientCount = await Ingredients.countDocuments();

        if (pizzaCount === 0) {
            await Pizza.insertMany(pizzaData);
            console.log("Pizza data inserted");
        } else {
            console.log("Pizza data already exists");
        }

        if (ingredientCount === 0) {
            await Ingredients.insertMany(ingredientData);
            console.log("Ingredient data inserted");
        } else {
            console.log("Ingredient data already exists");
        }

        process.exit(0);

    } catch (error) {

        console.log("Seed Error:", error.message);

        process.exit(1);
    }
};

seedData();