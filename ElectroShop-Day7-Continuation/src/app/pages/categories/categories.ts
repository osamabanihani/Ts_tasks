import { Component, inject, OnInit } from '@angular/core';
import { TitleCasePipe, CurrencyPipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
@Component({ selector: 'app-categories', imports: [TitleCasePipe, CurrencyPipe, NgClass, RouterLink], templateUrl: './categories.html', styleUrl: './categories.css' })
export class Categories implements OnInit {
  productService = inject(ProductService);
  categories: string[] = [];
  selectedCategory = '';
  ngOnInit() {
    this.categories = [...new Set(this.productService.getProducts().map(p => p.category))];
    this.selectedCategory = this.categories[0] || '';
  }
  selectCategory(category: string) { this.selectedCategory = category; }
  getCategoryProducts(category: string) { return this.productService.getProducts().filter(p => p.category === category); }
}
