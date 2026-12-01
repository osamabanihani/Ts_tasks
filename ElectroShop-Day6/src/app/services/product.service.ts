import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Laptop for work and study.',
      price: 850,
      image: '/images/laptop.avif',
      category: 'Electronics',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Smartphone for everyday use.',
      price: 450,
      image: '/images/phone.svg',
      category: 'Electronics',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Headphones for listening to music.',
      price: 120,
      image: '/images/headphones.svg',
      category: 'Accessories',
      isAvailable: false,
      discount: 10
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Smart watch for daily activity.',
      price: 180,
      image: '/images/watch.svg',
      category: 'Accessories',
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Tablet',
      description: 'Tablet for reading and browsing.',
      price: 300,
      image: '/images/tablet.svg',
      category: 'Electronics',
      isAvailable: false,
      discount: 5
    },
    {
      id: 6,
      name: 'Keyboard',
      description: 'Keyboard for typing and gaming.',
      price: 65,
      image: '/images/keyboard.svg',
      category: 'Accessories',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      description: 'Gaming mouse with a comfortable grip.',
      price: 45,
      image: '/images/mouse.svg',
      category: 'Accessories',
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Monitor',
      description: 'Monitor for work and entertainment.',
      price: 220,
      image: '/images/monitor.svg',
      category: 'Electronics',
      isAvailable: false,
      discount: 0
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...updatedProduct, id };
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    return of({
      total: this.products.length,
      available: this.products.filter(p => p.isAvailable).length
    });
  }
}
