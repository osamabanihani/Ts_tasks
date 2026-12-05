import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe, PercentPipe, SlicePipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
@Component({ selector: 'app-special-offers', imports: [RouterLink, TitleCasePipe, CurrencyPipe, PercentPipe, SlicePipe], templateUrl: './special-offers.html', styleUrl: './special-offers.css' })
export class SpecialOffers {
  offers = inject(ProductService).getProducts().filter(p => p.discount > 0);
}
