import { Component, OnInit, signal } from '@angular/core';
import { products } from '../../data/products';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  categories = signal<string[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {

    setTimeout(() => {

      this.categories.set(
        [...new Set(products.map(p => p.category))]
      );

      this.loading.set(false);

    }, 1500);

  }

}