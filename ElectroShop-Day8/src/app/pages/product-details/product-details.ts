import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe, PercentPipe, DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-product-details', imports: [RouterLink, TitleCasePipe, CurrencyPipe, PercentPipe, DecimalPipe], templateUrl: './product-details.html', styleUrl: './product-details.css' })
export class ProductDetails implements OnInit {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cart = inject(CartService);
  product = signal<Product | null>(null);
  loading = signal(true);
  error = signal('');
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: data => { this.product.set(data); this.loading.set(false); },
      error: () => { this.error.set('Product not found or connection failed.'); this.loading.set(false); }
    });
  }
}
