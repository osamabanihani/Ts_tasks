import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from './cart.service';

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
}
export interface Order {
  id: number;
  customer: Customer;
  items: CartItem[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  lastOrder = signal<Order | null>(null);

  placeOrder(customer: Customer, items: CartItem[], total: number) {
    // DummyJSON carts require a test userId and product IDs with quantities.
    // Extra checkout fields are sent but the mock API may not return them.
    return this.http.post<{ id: number }>('https://dummyjson.com/carts/add', {
      userId: 1,
      products: items.map(item => ({ id: item.product.id, quantity: item.quantity })),
      customer,
      total
    });
  }
}
