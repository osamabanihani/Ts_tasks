import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  productService = inject(ProductService);

  product: Product | undefined = this.productService.getProductById(this.id);

}