import { Component, OnInit, signal, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  productService = inject(ProductService);

  categories = signal<string[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {

    setTimeout(() => {

      this.categories.set(
        [...new Set(this.productService.getProducts().map(p => p.category))]
      );

      this.loading.set(false);

    }, 1500);

  }

}