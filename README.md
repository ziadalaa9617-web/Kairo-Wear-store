# Kairo Wear

Run `npm install` and `npm run dev`, then open http://localhost:5173/. Run `npm run build` to create the static production bundle in `dist`.

Edit the catalog in `src/data/products.js`. Prices are in Egyptian pounds. Product and editorial images are locally stored Pexels stand-ins. Each filename contains the photo ID, which you can look up at `https://www.pexels.com/photo/<id>/`. Product detail views use a crop of the original photo.

Change the placeholder WhatsApp number in `src/data/products.js` to your store number in international format, without spaces or a plus sign. Checkout opens a draft for that number and shoppers send it themselves.
