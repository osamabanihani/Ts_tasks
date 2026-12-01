import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-add-product',
  imports: [FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProductComponent {
  productService = inject(ProductService);
  router = inject(Router);

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };

  addProduct() {
    this.product.id = Math.max(0, ...this.productService.getProducts().map(p => p.id)) + 1;
    this.productService.addProduct({ ...this.product });
    this.router.navigate(['/products']);
  }
}
