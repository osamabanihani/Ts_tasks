import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { NotFound } from './pages/not-found/not-found';
import { AddProductComponent } from './pages/add-product/add-product';
import { SpecialOffers } from './pages/special-offers/special-offers';
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'products/:id', component: ProductDetails },
  { path: 'add-product', component: AddProductComponent },
  { path: 'offers', component: SpecialOffers },
  { path: '**', component: NotFound }
];
