import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { ApiProduct, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/products';
  // DummyJSON simulates writes; keep their results until the app is refreshed.
  private updated = new Map<number, Product>();
  private deleted = new Set<number>();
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
        .filter(p => !this.deleted.has(p.id))
        .map(p => this.updated.get(p.id) ?? this.toProduct(p)))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<ApiProduct>(`${this.url}/${id}`).pipe(map(p => this.updated.get(p.id) ?? this.toProduct(p)));
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<{ products: ApiProduct[] }>(`${this.url}/category/${category}?limit=0`).pipe(
      map(data => {
        const products = data.products
          .filter(p => !this.deleted.has(p.id) && !this.updated.has(p.id))
          .map(p => this.toProduct(p));
        return [...products, ...Array.from(this.updated.values()).filter(p => p.category === category)];
      })
    );
  }

  updateProduct(product: Product): Observable<Product> {
    const body = {
      title: product.name,
      description: product.description,
      price: product.price,
      brand: product.brand ?? '',
      category: product.category,
      stock: product.stock,
      discountPercentage: product.discount,
      thumbnail: product.image
    };
    return this.http.put<ApiProduct>(`${this.url}/${product.id}`, body).pipe(
      map(p => this.toProduct(p)),
      tap(p => this.updated.set(p.id, p))
    );
  }

  deleteProduct(id: number): Observable<{ id: number; isDeleted: boolean }> {
    return this.http.delete<{ id: number; isDeleted: boolean }>(`${this.url}/${id}`).pipe(
      tap(response => {
        if (response.isDeleted) {
          this.deleted.add(id);
          this.updated.delete(id);
        }
      })
    );
  }

  finalPrice(p: Product): number {
    return Math.round(p.price * (1 - p.discount / 100) * 100) / 100;
  }
}
