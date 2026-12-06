import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiProduct, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/products';
  readonly categories = [
    { slug: 'laptops', name: 'Laptops' },
    { slug: 'smartphones', name: 'Smartphones' },
    { slug: 'tablets', name: 'Tablets' },
    { slug: 'mobile-accessories', name: 'Mobile Accessories' }
  ];

  private toProduct(p: ApiProduct): Product {
    return {
      id: p.id, name: p.title, description: p.description,
      price: p.price, category: p.category, image: p.thumbnail,
      discount: p.discountPercentage ?? 0, isAvailable: p.stock > 0,
      brand: p.brand, rating: p.rating, stock: p.stock,
      sku: p.sku, weight: p.weight, dimensions: p.dimensions
    };
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<{ products: ApiProduct[] }>(this.url + '?limit=0').pipe(
      map(data => data.products.filter(p => this.categories.some(c => c.slug === p.category))
        .map(p => this.toProduct(p)))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<ApiProduct>(`${this.url}/${id}`).pipe(map(p => this.toProduct(p)));
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<{ products: ApiProduct[] }>(`${this.url}/category/${category}?limit=0`).pipe(
      map(data => data.products.map(p => this.toProduct(p)))
    );
  }

  finalPrice(p: Product): number {
    return Math.round(p.price * (1 - p.discount / 100) * 100) / 100;
  }
}
