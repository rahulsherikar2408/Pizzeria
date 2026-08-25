import { Component } from '@angular/core';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  count: number = 0;

  constructor(private cartService: CartService){}

  ngOnInit(): void{
    this.cartService.pizzaCartLength$.subscribe((length) => {
      this.count = length;
    });
  }

}
