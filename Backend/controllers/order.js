import Order from "../model/order.js"

export const getGrandTotalById = async(req, res) => {
    try {
        const id = req.params.id;
        const result = await Order.findOne({_id: id});
        if(!result){
            return res.status(404).send({ message: "No order found" });
        }
        return res.status(200).send(result);
    } catch (error) {
        console.log("Get Grand Total Error:", error.message);
        res.status(500).send({ message: 'Internal server error' });
    }
}

export const placeOrder = async(req, res) => {
    try {
        const order = await Order.create(req.body);
        res.status(201).send({
            message: "Order placed successfully",
            _id: order._id
        });
    } catch (error) {
        console.log("Add Order Error:", error.message);
        res.status(500).send({ message: 'Unable to place order' });
    }
}