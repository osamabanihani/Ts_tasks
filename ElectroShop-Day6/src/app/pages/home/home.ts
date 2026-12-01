import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  productService = inject(ProductService);
  featuredProducts: Product[] = [];
  total = 0;
  available = 0;

  ngOnInit() {
    this.featuredProducts = this.productService.getProducts().slice(0, 3);
    this.productService.getProductCount().subscribe(data => {
      this.total = data.total;
      this.available = data.available;
    });
  }
}
