import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { products } from '../../data/products';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products = products;
}