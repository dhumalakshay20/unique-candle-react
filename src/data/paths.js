// SITE LINKS (single source): use these everywhere instead of writing a URL by hand
export const paths = {
  home: "/",
  shop: "/shop",
  bestSellers: "/shop?show=best-sellers",
  newArrivals: "/shop?show=new-arrivals",
  under150: "/shop?price=0-150",
  category: (slug) => `/shop?category=${slug}`,
  occasions: "/shop?category=occasions",
  occasion: (slug) => `/shop?occasion=${slug}`,
  search: (term) => `/shop?s=${encodeURIComponent(term)}`,
  product: (slug) => `/product/${slug}`,
  account: "/my-account",
  accountView: (view) => `/my-account/${view}`,
  lostPassword: "/my-account/lost-password",
  wishlist: "/wishlist",
  cart: "/cart",
  checkout: "/checkout",
  order: (no) => `/order-received?order=${no}`,
  about: "/about-us",
  contact: "/contact-us",
  shipping: "/orders-shipping",
  returns: "/returns-refund-policy",
  privacy: "/privacy-policy",
  cookies: "/cookies-policy",
  corporate: "/corporate-gifts",
  personalize: "/personalize",
  findYourScent: "/find-your-scent",
  blog: "/journal",
  post: (slug) => `/journal/${slug}`,
};

// routes without a parameter: the build writes an index.html for each (see vite.config.js)
export const staticRoutes = [
  paths.shop, paths.account, paths.lostPassword, ...["orders", "edit-address", "edit-account"].map(paths.accountView),
  paths.wishlist, paths.cart, paths.checkout, "/order-received", paths.about, paths.contact, paths.shipping, paths.returns,
  paths.privacy, paths.cookies, paths.corporate, paths.personalize, paths.findYourScent, paths.blog, "/default",
];
