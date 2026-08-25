import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css'],
})
export class ConfirmationComponent {
  total = 0;
  orderId: string | null = '';
  loading: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private orderService: OrderService,
  ) {}

  ngOnInit(): void {

    this.loading = true;

    this.orderId = this.route.snapshot.paramMap.get('id');

    // Get Grand Total From Cart
    this.orderService.getGrandTotal(this.orderId).subscribe({
      next: (result) => {
        this.total = result.grandTotal;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  // Navigate to Order Page
  continueShopping(): void {
    this.router.navigate(['/order']);
  }

}
