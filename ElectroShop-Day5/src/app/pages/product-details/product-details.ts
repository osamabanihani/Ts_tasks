import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { products } from '../../data/products';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  product = products.find(p => p.id === this.id);

}