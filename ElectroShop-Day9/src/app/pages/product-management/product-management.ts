import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-management',
  imports: [CurrencyPipe, TitleCasePipe, FormsModule],
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement implements OnInit {
  productService = inject(ProductService);
  products = signal<Product[]>([]);
  selectedProduct = signal<Product | null>(null);
  loading = signal(true);
  busy = signal(false);
  message = signal('');
  error = signal('');

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: products => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load products.');
        this.loading.set(false);
      }
    });
  }

  editProduct(id: number) {
    this.busy.set(true);
    this.message.set('');
    this.error.set('');
    this.selectedProduct.set(null);
    // GET the selected product before opening its form.
    this.productService.getProductById(id).subscribe({
      next: product => {
        this.selectedProduct.set({ ...product });
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Could not load product details.');
        this.busy.set(false);
      }
    });
  }

  updateProduct(form: NgForm) {
    const product = this.selectedProduct();
    if (!product || form.invalid || this.busy()) return;
    this.busy.set(true);
    this.message.set('');
    this.error.set('');
    this.productService.updateProduct(product).subscribe({
      next: updated => {
        this.products.update(products => products.map(p => p.id === updated.id ? updated : p));
        this.selectedProduct.set(null);
        this.message.set(`${updated.name} updated successfully.`);
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Could not update product. Please try again.');
        this.busy.set(false);
      }
    });
  }

  deleteProduct(product: Product) {
    if (this.busy() || !window.confirm(`Delete ${product.name}?`)) return;
    this.busy.set(true);
    this.message.set('');
    this.error.set('');
    this.productService.deleteProduct(product.id).subscribe({
      next: response => {
        if (response.isDeleted) {
          this.products.update(products => products.filter(p => p.id !== product.id));
          this.message.set(`${product.name} deleted successfully.`);
        } else {
          this.error.set('Product was not deleted.');
        }
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Could not delete product. Please try again.');
        this.busy.set(false);
      }
    });
  }
}
