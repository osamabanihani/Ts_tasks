import { ProductService } from './product.service';
import { Product } from '../models/product.model';

describe('ProductService', () => {
  it('shares products and supports CRUD and counts', () => {
    const service = new ProductService();
    const product: Product = {
      id: 9, name: 'Test', description: 'Test product', price: 10,
      category: 'Accessories', image: '/images/mouse.svg',
      isAvailable: true, discount: 0
    };
    expect(service.getProducts().length).toBe(8);
    service.addProduct(product);
    expect(service.getProductById(9)).toEqual(product);
    service.updateProduct(9, { ...product, price: 20 });
    expect(service.getProductById(9)?.price).toBe(20);
    service.getProductCount().subscribe(count => {
      expect(count).toEqual({ total: 9, available: 6 });
    });
    service.deleteProduct(9);
    service.getProductsObservable().subscribe(products => {
      expect(products.length).toBe(8);
    });
  });
});
