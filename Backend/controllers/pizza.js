import Pizza from "../model/pizza.js"

// Get Pizzas Function
export const getPizzas = async(req, res) => {
    try {
        const pizzas = await Pizza.find();
        if(!pizzas){
            console.log("No Pizza Found");
            return res.status(400).send({ message: "No Pizza Found" });
        }
        res.status(200).send(pizzas);
    } catch (error) {
        console.log("Get Pizzas Error:", error.message);
        res.status(505).send({ message: "Internal Server Error" });
    }
}
