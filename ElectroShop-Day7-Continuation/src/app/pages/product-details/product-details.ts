import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe, PercentPipe, SlicePipe, DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
@Component({ selector: 'app-product-details', imports: [RouterLink, TitleCasePipe, CurrencyPipe, PercentPipe, SlicePipe, DecimalPipe], templateUrl: './product-details.html', styleUrl: './product-details.css' })
export class ProductDetails {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  id = Number(this.route.snapshot.paramMap.get('id'));
  product: Product | undefined = this.productService.getProductById(this.id);
  calculateFinalPrice(product: Product): number {
    return product.price - product.price * product.discount / 100;
  }
}
