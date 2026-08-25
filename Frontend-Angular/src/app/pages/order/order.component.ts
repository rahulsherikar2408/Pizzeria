import { Component } from '@angular/core';
import { Pizza } from 'src/app/models/pizza';
import { CartService } from 'src/app/services/cart.service';
import { PizzaService } from 'src/app/services/pizza.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent {

  pizzas: Pizza[] = [];
  loading = false;
  errorMessage = "";

  constructor(private pizzaService: PizzaService, private cartService: CartService){}

  ngOnInit(): void{
    this.getPizzas();
  }

  // Get Pizza Data
  getPizzas(): void {
    this.loading = true;
    this.errorMessage = "";
    this.pizzaService.getPizzas().subscribe({
      next: (data) => {
        this.pizzas = data;
        console.log(data);
        this.loading = false;
      },
      error: (err) => {
        console.log("Error Loading Pizzas", err.error.message);
        this.errorMessage = "Unable to load pizzas. Please try again.";
        this.loading = false;
      }
    })
  }

  addToCart(pizza: Pizza): void {
    this.cartService.addToCart(pizza);
  }

}
