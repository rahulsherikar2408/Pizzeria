import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart';
import { BehaviorSubject } from 'rxjs';
import { Pizza } from '../models/pizza';
import { Ingredient } from '../models/ingredient';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // Pizza Cart
  pizzaCartKey: string = 'pizzeria-pizza-cart-24';
  pizzaCartItems: CartItem[] = [];
  totalPizzaCost: number = 0;
  private pizzaCartLengthSubject = new BehaviorSubject<number>(
    this.pizzaCartItems.length,
  );
  pizzaCartLength$ = this.pizzaCartLengthSubject.asObservable();

  // Ingredient Cart
  ingredientCartKey: string = 'pizzeria-ingredients-cart-24';
  ingredientCartItems: Ingredient[] = [];
  totalIngredientCost: number = 0;

  constructor(private toastr: ToastrService) {
    this.getPizzaCart();
    this.getIngredientCart();
  }

  // Get Pizza Cart Items
  getPizzaCart(): CartItem[] {
    const cart = localStorage.getItem(this.pizzaCartKey);
    this.pizzaCartItems = cart ? JSON.parse(cart) : [];
    this.pizzaCartLengthSubject.next(this.pizzaCartItems.length);
    return this.pizzaCartItems;
  }

  // Add Pizza to Cart
  addToCart(pizza: Pizza): void {
    const item = this.pizzaCartItems.find((item) => item.pizza.id === pizza.id);
    if (item) {
      item.quantity++;
    } else {
      this.pizzaCartItems.push({ pizza: pizza, quantity: 1 });
    }
    localStorage.setItem(
      this.pizzaCartKey,
      JSON.stringify(this.pizzaCartItems),
    );
    this.toastr.success('Pizza added to cart successfully!', 'Success');
    this.pizzaCartLengthSubject.next(this.pizzaCartItems.length);
  }

  // Update Quantity of Pizza in Cart
  updateQuantity(id: string, quantity: number): void {
    if(quantity < 1){
      return;
    }
    const item = this.pizzaCartItems.find((item) => item.pizza.id === id);
    if (item) {
      item.quantity = quantity;
    }
    localStorage.setItem(
      this.pizzaCartKey,
      JSON.stringify(this.pizzaCartItems),
    );
  }

  // Remove Pizza From Cart
  removeFromCart(id: string): void {
    this.pizzaCartItems = this.pizzaCartItems.filter(
      (item) => item.pizza.id !== id,
    );
    localStorage.setItem(
      this.pizzaCartKey,
      JSON.stringify(this.pizzaCartItems),
    );
    this.toastr.success('Pizza removed from cart successfully!', 'Success');
    this.pizzaCartLengthSubject.next(this.pizzaCartItems.length);
  }

  // Remove Pizza Cart
  clearPizzaCart(fromRoute?: string): void {
    localStorage.removeItem(this.pizzaCartKey);
    this.pizzaCartItems = [];
    if(fromRoute !== "confirm"){
      this.toastr.success('Cart cleared successfully!', 'Success');
    }
    this.pizzaCartLengthSubject.next(0);
  }

  // Get Total Cost of Pizza in Cart
  getTotalPizzaCost(): number {
    this.totalPizzaCost = this.pizzaCartItems.reduce(
      (total, item) => total + item.pizza.price * item.quantity,
      0,
    );
    return this.totalPizzaCost;
  }

  // Get Ingredient Cart Items
  getIngredientCart(): Ingredient[] {
    const ingredients = localStorage.getItem(this.ingredientCartKey);
    this.ingredientCartItems = ingredients ? JSON.parse(ingredients) : [];
    return this.ingredientCartItems;
  }

  // Add Ingredient to Cart
  addIngredients(ingredients: Ingredient[]): void {
    this.ingredientCartItems = [...ingredients];
    this.toastr.success('Ingredients added to cart successfully!', 'Success');
    localStorage.setItem(this.ingredientCartKey, JSON.stringify(ingredients));
  }

  // Remove Ingredient from Cart
  removeIngredient(id: number): void {
    this.ingredientCartItems = this.ingredientCartItems.filter(
      (ingredient) => ingredient.id !== id,
    );
    localStorage.setItem(
      this.ingredientCartKey,
      JSON.stringify(this.ingredientCartItems),
    );
    this.toastr.success('Ingredient removed from cart successfully!', 'Success');
  }

  // Get Total Cost of Ingredients
  getTotalIngredientsCost(): number {
    this.totalIngredientCost = this.ingredientCartItems.reduce(
      (total, ingredient) => total + ingredient.price,
      0,
    );
    return this.totalIngredientCost;
  }

  // Remove Ingredient Cart
  clearIngredientCart(): void {
    localStorage.removeItem(this.ingredientCartKey);
    this.ingredientCartItems = [];
  }
  
}
