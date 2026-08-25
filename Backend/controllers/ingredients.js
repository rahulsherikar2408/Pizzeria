import Ingredients from "../model/ingredients.js";

// Get Ingredients Function
export const getIngredients = async(req, res) => {
    try {
        const ingredients = await Ingredients.find();
        if(!ingredients){
            console.log("No Ingredients Found");
            return res.status(400).send({ message: "No Ingredients Found" });
        }
        res.status(200).send(ingredients);
    } catch (error) {
        console.log("Get Ingredients Error:", error.message);
        res.status(505).send({ message: "Internal Server Error" });
    }
}
