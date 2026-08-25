import express from "express";
import { getGrandTotalById, placeOrder } from "../controllers/order.js";

const router = express.Router();

router.post('/', placeOrder);

router.get('/:id', getGrandTotalById);

export default router;