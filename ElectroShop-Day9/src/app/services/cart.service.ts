import { Injectable, computed, signal, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private products = inject(ProductService);
  items = signal<CartItem[]>([]);
  total = computed(() => Math.round(this.items().reduce((sum, item) => sum + this.subtotal(item), 0) * 100) / 100);

  unitPrice(item: CartItem): number { return this.products.finalPrice(item.product); }
  subtotal(item: CartItem): number { return Math.round(this.unitPrice(item) * item.quantity * 100) / 100; }

  add(product: Product): void {
    if (product.stock <= 0) return;
    const existing = this.items().find(item => item.product.id === product.id);
    if (existing) this.changeQuantity(product.id, 1);
    else this.items.update(items => [...items, { product, quantity: 1 }]);
  }

  changeQuantity(id: number, change: number): void {
    this.items.update(items => items.map(item => item.product.id === id
      ? { ...item, quantity: Math.max(1, Math.min(item.product.stock, item.quantity + change)) }
      : item));
  }

  remove(id: number): void { this.items.update(items => items.filter(item => item.product.id !== id)); }
  clear(): void { this.items.set([]); }
}
