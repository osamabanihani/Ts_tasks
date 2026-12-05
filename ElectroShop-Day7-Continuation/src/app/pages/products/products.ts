import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UpperCasePipe, TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe, DecimalPipe, NgClass, NgStyle } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-products', imports: [RouterLink, UpperCasePipe, TitleCasePipe, SlicePipe, CurrencyPipe, PercentPipe, DecimalPipe, NgClass, NgStyle], templateUrl: './products.html', styleUrl: './products.css' })
export class Products implements OnInit {
  productService = inject(ProductService);
  products: Product[] = [];
  ngOnInit() { this.loadProducts(); }
  loadProducts() { this.productService.getProductsObservable().subscribe(data => { this.products = data; }); }
  deleteProduct(id: number) { this.productService.deleteProduct(id); this.loadProducts(); }
}
