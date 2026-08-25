import { CartItem } from "./cart";
import { CustomerDetail } from "./customerDetail";
import { Ingredient } from "./ingredient";

export interface OrderDetail {
    customerDetails: CustomerDetail
    pizza: CartItem[],
    ingredients?: Ingredient[],
    totalPizzaCost: number,
    totalIngredientCost: number,
    grandTotal: number,
}