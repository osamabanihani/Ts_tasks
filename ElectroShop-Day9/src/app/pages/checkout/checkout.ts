import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Customer, OrderService } from '../../services/order.service';
@Component({ selector: 'app-checkout', imports: [CurrencyPipe, FormsModule, RouterLink], templateUrl: './checkout.html' })
export class Checkout {
  cart = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);
  customer: Customer = { name: '', email: '', phone: '', address: '' };
  submitting = signal(false);
  error = signal('');

  submitOrder(form: NgForm) {
    if (form.invalid || this.cart.items().length === 0 || this.submitting()) return;
    const customer = { ...this.customer };
    const items = this.cart.items().map(item => ({ ...item }));
    const total = this.cart.total();
    this.submitting.set(true);
    this.error.set('');
    this.orderService.placeOrder(customer, items, total).subscribe({
      next: response => {
        this.orderService.lastOrder.set({ id: response.id, customer, items, total });
        this.cart.clear();
        this.submitting.set(false);
        this.router.navigate(['/confirmation']);
      },
      error: () => { this.error.set('Order failed. Please try again.'); this.submitting.set(false); }
    });
  }
}
