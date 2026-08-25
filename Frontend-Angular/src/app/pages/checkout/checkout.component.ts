import { Component } from '@angular/core';
import { CartItem } from 'src/app/models/cart';
import { Ingredient } from 'src/app/models/ingredient';
import { CustomerDetail } from 'src/app/models/customerDetail';
import { CartService } from 'src/app/services/cart.service';
import { OrderDetail } from 'src/app/models/orderDetail';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
})
export class CheckoutComponent {
  pizzaCartItems: CartItem[] = [];
  ingredientCartItems: Ingredient[] = [];
  totalPizzaCost: number = 0;
  totalIngredientCost: number = 0;
  grandTotal: number = 0;

  customer: CustomerDetail = {
    name: "",
    phoneNumber: "",
    address: "",
    modeOfPayment: "",
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.getCartItems();
  }

  getCartItems(): void {
    this.pizzaCartItems = this.cartService.getPizzaCart();
    this.ingredientCartItems = this.cartService.getIngredientCart();
    this.totalPizzaCost = this.cartService.getTotalPizzaCost();
    this.totalIngredientCost = this.cartService.getTotalIngredientsCost();
    this.grandTotal = this.totalPizzaCost + this.totalIngredientCost;
  }

  placeOrder(): void {
    const orderDetails: OrderDetail = {
      customerDetails: this.customer,
      pizza: this.pizzaCartItems,
      ingredients: this.ingredientCartItems,
      totalPizzaCost: this.totalPizzaCost,
      totalIngredientCost: this.totalIngredientCost,
      grandTotal: this.grandTotal,
    };
    console.log('Order Details: ', orderDetails);

    // Place Order
    this.orderService.placeOrder(orderDetails).subscribe({
      next: (data) => {
        console.log('Order Placed');
        this.router.navigate(['/confirmation', data._id]);
        this.toastr.success('Your order placed successfully!', 'Success');
        this.clearCart();
      },
      error: (err) => {
        console.log('Error placing order', err.error.message);
        this.toastr.error(err.error.message, 'Error');
      },
    });

  }

  clearCart(): void {
    this.cartService.clearPizzaCart('confirm');
    this.cartService.clearIngredientCart();
  }

}
