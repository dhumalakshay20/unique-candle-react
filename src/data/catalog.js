// CATALOGUE (static stand-in for a shop API) — slug => product; images in public/assets/images/
// (photo: true = full photo; the others are cut-outs on a transparent background)
export const swatchNames = { sand: "Cream", beige: "Beige", burgundy: "Burgundy", lavender: "Lavender", navy: "Navy", rose: "Rose", sage: "Sage" };

const colours = ["beige", "burgundy", "lavender", "navy", "rose", "sage"];
const scents = ["Lavender serenity", "Floral", "Woody", "Citrus", "Fresh", "Herbal"];
const sizes = ['3.5" × 4.5"', '3" × 4"', '4"'];
const options = { colours, scents, sizes };
const floral = "A soft floral fragrance, offering a calm and soothing feel";

// occasions: demo tags, so the occasion links and filter have something to show
const products = {
  "elan-lumiere": { title: "Élan Lumière", text: floral, img: "products/product-3.webp", alt: "Two beige ribbed stacked pillar candles", price: 269, old: null, badge: "New", collection: "sculptural-candles", occasions: ["wedding", "anniversaries", "housewarming", "valentines-day"] },
  obscura: { title: "Obscura", text: floral, img: "products/product-4.webp", alt: "Ivory curved pillar candle", price: 172, old: 269, collection: "pillar-candles", occasions: ["condolence-sympathy", "office-parties-events", "graduation"] },
  "amora-solis": { title: "Amora Solis", text: floral, img: "products/product-1.webp", alt: "Pair of beige ribbed taper candles with fluted bases", price: 172, old: 269, collection: "floating-candles", occasions: ["wedding", "valentines-day", "anniversaries", "baby-shower"] },
  solenne: { title: "Solenne", text: "Let stillness become your ritual.", img: "products/product-2.webp", alt: "Ivory candle sculpted as a classical face", price: 150, old: 222, ...options, collection: "taper-candles", occasions: ["birthday", "housewarming", "graduation"] },
  "maison-ether": { title: "Maison Éther", text: "An atmosphere beyond the ordinary.", img: "products/product-6.webp", alt: "Sage green stacked pillar candle", price: 172, old: 286, ...options, collection: "sculptural-candles", occasions: ["ramadan", "eid", "housewarming"] },
  "lumen-vitae": { title: "Lumen Vitae", text: "Light that makes every moment meaningful.", img: "products/product-1.webp", alt: "Pair of beige ribbed taper candles with fluted bases", price: 172, old: 286, ...options, collection: "gift-sets", occasions: ["ramadan", "eid", "new-year-christmas"] },
  "aurelia-noctis": { title: "Aurelia Noctis", text: "Inspired by golden light and the stillness of the night", img: "products/product-4.webp", alt: "Ivory curved pillar candle", price: 172, old: 286, ...options, collection: "pillar-candles", occasions: ["new-year-christmas", "ramadan", "condolence-sympathy"] },
  velora: { title: "Velora", text: "A softer way to experience the everyday.", img: "products/product-3.webp", alt: "Two beige ribbed stacked pillar candles", price: 172, old: 286, ...options, collection: "pillar-candles", occasions: ["baby-shower", "birthday", "office-parties-events"] },
  "excepteur-sint": { title: "Excepteur Sint", text: floral, img: "products/product-5.webp", alt: "Ivory sculpted bust candle", price: 172, old: 286, ...options, collection: "pillar-candles", occasions: ["birthday", "graduation", "office-parties-events"] },
  "serein-co": { title: "Serein & Co.", text: floral, img: "products/product-5.webp", alt: "Ivory sculpted bust candle", price: 172, old: 269, collection: "gift-sets", soldOut: true, occasions: ["new-year-christmas", "wedding"] },
  "lavender-serenity": { title: "Lavender Serenity Container Candle", text: "Consectetur adipiscing elit, sed do eiusmod tempor. Reprehenderit in voluptate velit esse cillum dolore.", img: "product/product-main.webp", alt: "Lavender candle in a glass container surrounded by dark roses", photo: true, w: 811, h: 1113, price: 172, old: null, colours: ["sand", "lavender", "sage", "rose", "burgundy", "navy", "beige"], defaultColour: "lavender", scents, sizes: ['3" × 4"', '3.5" × 4.5"', '4"'], collection: "container-candles", occasions: ["baby-shower", "anniversaries", "condolence-sympathy"] },
};

export const catalog = Object.fromEntries(Object.entries(products).map(([slug, product]) => [slug, { slug, w: 360, h: 538, ...product }]));

// product lists
export const bestSellers = ["solenne", "excepteur-sint", "velora", "maison-ether", "amora-solis", "serein-co"];
export const newArrivals = ["elan-lumiere", "obscura", "amora-solis", "solenne", "maison-ether", "lumen-vitae"];
export const newInStore = ["elan-lumiere", "obscura", "amora-solis", "solenne"];
export const relatedProducts = ["obscura", "amora-solis", "maison-ether", "velora", "elan-lumiere", "lumen-vitae"];

export const categories = [
  { title: "Taper Candles", slug: "taper-candles", img: "category-taper", alt: "Green ribbed taper candles in brass holders" },
  { title: "Pillar Candles", slug: "pillar-candles", img: "category-pillar", alt: "Burgundy wave pillar candle beside a red glass candle" },
  { title: "Container Candles", slug: "container-candles", img: "category-container", alt: "Green textured container candle on a cream gift box" },
  { title: "Floating Candles", slug: "floating-candles", img: "category-floating", alt: "Three-wick candle in a painted floral glass bowl" },
  { title: "Hurricane Candles", slug: "hurricane-candles", img: "category-hurricane", alt: "Lit candle inside a plum glass hurricane" },
  { title: "Gift Sets", slug: "gift-sets", img: "category-gift-sets", alt: "Burgundy candle gift box with ribbon and stacked tins" },
  { title: "Sculptural Candles", slug: "sculptural-candles", img: "category-sculptural", alt: "White sculpted figure candle" },
];
export const categoryTitle = (slug) => categories.find((category) => category.slug === slug)?.title;

export const money = (amount) => `${amount.toLocaleString("en-US")} AED`;
