# ElectroShop Day 7 – continuation of Day 6
Based on the Day 6 source at https://github.com/osamabanihani/Ts_tasks/tree/main/ElectroShop-Day6.

- Preserves the existing Product model, eight products (same IDs, names, prices, categories, availability and discount values), CRUD methods, Observable methods, Add Product, Delete, routing and black/orange design.
- Adds four products, all Day 7 pipes, category selection and counts, special offers, and final-price calculation.
- Discounts remain whole percentages (15 means 15%). Divide by 100 for PercentPipe and price calculation.
- Existing seven SVG images are preserved; the original laptop AVIF could not be copied, so a local SVG is used instead.
- Preserves the Angular version range and SSR architecture from the GitHub source. Project names/config are updated for Day 7; lockfile and original unit tests are not included.

## Run
```
npm install
npm start
```
Open http://localhost:4200. Use your working Day 6 Node/npm environment.

Build: `npm run build`. Runtime compilation was not performed in the offline preparation environment.
