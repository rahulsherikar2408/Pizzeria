import { Component } from '@angular/core';
import { CartItem } from 'src/app/models/cart';
import { Ingredient } from 'src/app/models/ingredient';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  // Pizza Cart
  pizzaCartItems: CartItem[] = [];
  totalPizzaCost: number = 0;
  
  // Ingredient Cart
  ingredientCartItems: Ingredient[] = [];
  totalIngredientCost: number = 0;
  ingredientCartLength: number = 0;

  grandTotal: number = 0;

  chevronDirection: string = "down";

  constructor(private cartService: CartService){}

  ngOnInit(): void {
    this.getCartItems();
  }

  // Get Pizza and Ingredients From Cart
  getCartItems(): void {
    this.pizzaCartItems = this.cartService.getPizzaCart();
    this.ingredientCartItems = this.cartService.getIngredientCart();
    this.calculateTotalCost();
    this.getIngredientCartLength();
  }
  
  // Pizza Cart
  // Increase Quantity of Pizza
  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.pizza.id, item.quantity+1);
    this.getCartItems();
  }

  // Decrease Quantity of Pizza
  decreaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.pizza.id, item.quantity-1);
    if(item.quantity === 1){
      this.cartService.removeFromCart(item.pizza.id);
    }
    this.getCartItems();
  }

  // Delete Pizza From Cart
  deleteItem(id: string): void {
    this.cartService.removeFromCart(id);
    this.getCartItems();
  }
  
  // Clear Cart
  clearCart(): void {
    this.cartService.clearPizzaCart();
    this.cartService.clearIngredientCart();
    this.getCartItems()
  }
  
  // Calculate Totl Cost
  calculateTotalCost(): void {
    this.totalPizzaCost = this.cartService.getTotalPizzaCost();
    this.totalIngredientCost = this.cartService.getTotalIngredientsCost()
    this.grandTotal = this.totalPizzaCost + this.totalIngredientCost;
  }
  
  // Ingredient Cart
  // Delete Ingredient From Cart
  deleteIngredient(id: number): void {
    this.cartService.removeIngredient(id);
    this.getCartItems();
  }

  // Get Ingredient Length
  getIngredientCartLength(): void {
    this.ingredientCartLength = this.ingredientCartItems.length;
  }

  // Get Grand Total
  getGrandTotal(): number {
    return this.totalPizzaCost + this.totalIngredientCost;
  }

  // Set Chevron Direction
  setChevronDirection(): void {
    this.chevronDirection = (this.chevronDirection === "down") ? "up" : "down";
  }

}
