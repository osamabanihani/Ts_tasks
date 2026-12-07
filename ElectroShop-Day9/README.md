# ElectroShop — Angular Task 9 (continuation of Task 8)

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

## Task 9 — Product Management

This project continues Day 8 without removing its shopping, cart, checkout or confirmation pages. Open Product Management from the navigation or visit `/product-management`.

- GET `/products?limit=0`: load the existing electronics catalog (not unrelated products).
- GET `/products/:id`: load a product before editing it.
- PUT `/products/:id`: submit the eight editable fields using DummyJSON field names.
- DELETE `/products/:id`: ask for confirmation, then delete and remove the row after the API confirms.

The form is displayed above the table. Success messages and table updates use the API responses. Since DummyJSON does not persist PUT or DELETE, ProductService remembers changes in memory so the catalog reflects the simulated operations until a full browser refresh. The management page is a training interface, not an authenticated admin system. Existing cart items are order snapshots.

Test: open management, edit a product and change its price/stock, submit and check the updated row; reopen Edit to check the current values; cancel a deletion, then confirm it and check that the row disappears. Use the browser Network tab to see GET, PUT and DELETE requests.
