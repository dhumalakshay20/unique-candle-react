// files in public/assets/images/ (BASE_URL keeps them working when the site lives in a sub-folder)
const base = `${import.meta.env.BASE_URL}assets/images/`;

export const img = (path) => base + path;

// srcSet("shop/shop-hero-1280.webp 1280w", "shop/shop-hero.webp 2560w")
export const srcSet = (...sources) => sources.map((source) => base + source).join(", ");
