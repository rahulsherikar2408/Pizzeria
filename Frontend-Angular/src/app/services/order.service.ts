import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OrderDetail } from '../models/orderDetail';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl: string = 'http://localhost:8000/api/order';

  constructor(private http: HttpClient) {}

  // Get Grand Total of Order By OrderID
  getGrandTotal(id: string | null): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${this.apiUrl}/${id}`);
  }

  // Add the Order Details to the Database
  placeOrder(order: OrderDetail): Observable<any> {
    console.log(order);
    return this.http.post<any>(this.apiUrl, order);
  }
  
}
