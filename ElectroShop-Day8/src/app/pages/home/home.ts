import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-home', imports: [RouterLink, TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe], templateUrl: './home.html', styleUrl: './home.css' })
export class Home implements OnInit {
  productService = inject(ProductService);
  featuredProducts = signal<Product[]>([]);
  loading = signal(true);
  error = signal('');
  total = computed(() => this.featuredProducts().length);
  available = computed(() => this.featuredProducts().filter(p => p.isAvailable).length);
  discounted = computed(() => this.featuredProducts().filter(p => p.discount > 0).length);
  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: data => { this.featuredProducts.set(data); this.loading.set(false); },
      error: () => { this.error.set('Could not load products. Please check your internet connection.'); this.loading.set(false); }
    });
  }
}
