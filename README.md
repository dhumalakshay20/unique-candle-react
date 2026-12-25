# Unique Candle – React

Vite + React + React Router, GSAP (ScrollSmoother) and Swiper. Plain JavaScript.

```
npm install
npm run dev      # development, http://localhost:5173
npm run build    # production files in dist/
npm run preview  # check the production build
```

Upload the **contents of `dist/`** to the site root. Every page has its own `index.html`, so direct links and refresh
work without server rewrite rules. Site in a sub-folder: set `base` in `vite.config.js` and rebuild.

| Folder | What |
| --- | --- |
| `src/pages/` | one file per page (routes: `src/App.jsx`) |
| `src/components/` | header, footer, product card, carousel; `Page.jsx` = smooth scroll, parallax, reveals |
| `src/data/` | products, menus, texts, links (`paths.js`), demo cart and orders (`demo.js`) |
| `src/context/` | cart, wishlist, account, orders (saved in localStorage) |
| `src/assets/css/` | the site's CSS |
| `public/assets/` | images, WooCommerce base CSS for cart / checkout / account |

## Needs a backend (search for `TODO`)

Login accepts any details, and orders, payments, coupons, reviews, the newsletter and the contact / request forms are
front-end only: nothing is sent to a server.
