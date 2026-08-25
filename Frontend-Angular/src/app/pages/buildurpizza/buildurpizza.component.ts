import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Ingredient } from 'src/app/models/ingredient';
import { CartService } from 'src/app/services/cart.service';
import { IngredientService } from 'src/app/services/ingredient.service';

@Component({
  selector: 'app-buildurpizza',
  templateUrl: './buildurpizza.component.html',
  styleUrls: ['./buildurpizza.component.css'],
})
export class BuildurpizzaComponent {

  pizzaCartLength: number = 0;
  ingredients: Ingredient[] = [];
  selectedIngredients: Ingredient[] = [];
  totalCost = 0;
  loading = false;
  errorMessage = '';

  constructor(private ingredientService: IngredientService, private cartService: CartService) {}

  ngOnInit(): void {
    this.selectedIngredients = this.cartService.getIngredientCart();
    this.calculateTotal();
    this.getIngredients();
    this.getPizzaCartLength();
  }

  // Get Ingredient From Ingredient Service
  getIngredients(): void {
    this.loading = true;
    this.errorMessage = '';
    this.ingredientService.getIngredients().subscribe({
      next: (data) => {
        this.ingredients = data;
        console.log(data);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error Loading Ingredients:', err.error.message);
        this.errorMessage = 'Unable to load ingredients. Please try again.';
        this.loading = false;
      },
    });
  }

  // Check if the ingredient is selected
  isIngredientSelected(id: number): boolean {
    return this.selectedIngredients.some(
      ingredient => ingredient.id === id
    );
  }

  
  onIngredientSelection(ingredient: Ingredient, selected: boolean): void {
    if (selected) {
      if (!this.isIngredientSelected(ingredient.id)) {
        this.selectedIngredients = [...this.selectedIngredients, ingredient];
      }
    } else {
      this.selectedIngredients = this.selectedIngredients.filter(
        (item) => item.id !== ingredient.id,
      );
    }
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalCost = this.selectedIngredients.reduce(
      (total, ingredient) => total + ingredient.price,
      0,
    );
  }

  // Ingredient Cart
  addIngredientsToCart(): void {
    this.cartService.addIngredients(this.selectedIngredients);
  }

  getPizzaCartLength(): void {
    this.cartService.pizzaCartLength$.subscribe((length) => {
      this.pizzaCartLength = length;
    });
  }

}
