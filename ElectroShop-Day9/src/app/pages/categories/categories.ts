import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-categories', imports: [CurrencyPipe, NgClass, RouterLink], templateUrl: './categories.html', styleUrl: './categories.css' })
export class Categories implements OnInit, OnDestroy {
  productService = inject(ProductService);
  categories = this.productService.categories;
  selectedCategory = signal('laptops');
  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal('');
  private request?: Subscription;
  ngOnInit() { this.selectCategory(this.selectedCategory()); }
  selectCategory(category: string) {
    this.request?.unsubscribe();
    this.selectedCategory.set(category);
    this.loading.set(true);
    this.error.set('');
    this.products.set([]);
    this.request = this.productService.getProductsByCategory(category).subscribe({
      next: data => { this.products.set(data); this.loading.set(false); },
      error: () => { this.error.set('Could not load this category.'); this.loading.set(false); }
    });
  }
  ngOnDestroy() { this.request?.unsubscribe(); }
}
