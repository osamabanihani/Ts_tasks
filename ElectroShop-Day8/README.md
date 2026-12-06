# ElectroShop — Angular Task 8

Continuation of ElectroShop Day 7. Same Angular configuration, navigation and black/orange design. ProductService now uses HttpClient instead of local product data. The local-only Add/Delete Product controls were removed because Task 8 uses an external catalog and adds a customer shopping flow.

## Run

```bash
npm install
npm start
```

Open http://localhost:4200. An internet connection is needed for DummyJSON and product images. Use a Node.js version supported by the Angular version in package.json (the same dependencies as Day 7).

## REST requests

- GET https://dummyjson.com/products?limit=0 — retrieve all, filter electronics in the service.
- GET https://dummyjson.com/products/:id — details.
- GET https://dummyjson.com/products/category/:category?limit=0 — category products.
- POST https://dummyjson.com/carts/add — submit a simulated order with userId, products, customer and total.

The catalog uses the API's laptops, smartphones, tablets and mobile-accessories categories. Other example categories in the assignment do not have separate matching slugs in the documented API; accessories such as headphones are grouped in mobile-accessories. No fake products are added. Prices are shown in USD, not relabeled as JOD. Product specifications are displayed only if returned by the API.

## Test the workflow

1. Open Products and verify the API catalog loads.
2. Select a category, open a product, and inspect its discount and stock.
3. Add an in-stock product to the cart. Change quantities, remove products and check subtotals.
4. Open Checkout and use fictional customer details. Confirm the order.
5. Check the confirmation ID from the API and the submitted customer, items, quantity, total and address.

DummyJSON is a test service: it simulates an order and does not persist it. Extra customer fields may not be returned, so the confirmation uses the submitted order snapshot and API response ID. Cart and confirmation state are in memory for the current session; refreshing resets them. There is no real payment or delivery. Do not enter actual personal information.
