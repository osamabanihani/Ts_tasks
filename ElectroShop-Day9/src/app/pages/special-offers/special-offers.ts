import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe, PercentPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-special-offers', imports: [RouterLink, TitleCasePipe, CurrencyPipe, PercentPipe], templateUrl: './special-offers.html', styleUrl: './special-offers.css' })
export class SpecialOffers implements OnInit {
  productService = inject(ProductService);
  offers = signal<Product[]>([]);
  loading = signal(true);
  error = signal('');
  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: data => { this.offers.set(data.filter(p => p.discount > 0)); this.loading.set(false); },
      error: () => { this.error.set('Could not load offers.'); this.loading.set(false); }
    });
  }
}
