import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UpperCasePipe, TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe, DecimalPipe, NgClass } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-products', imports: [RouterLink, UpperCasePipe, TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe, DecimalPipe, NgClass], templateUrl: './products.html', styleUrl: './products.css' })
export class Products implements OnInit {
  productService = inject(ProductService);
  cart = inject(CartService);
  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal('');
  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: data => { this.products.set(data); this.loading.set(false); },
      error: () => { this.error.set('Could not load products. Please try again.'); this.loading.set(false); }
    });
  }
}
