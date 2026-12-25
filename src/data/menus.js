import { categories } from "./catalog.js";
import { paths } from "./paths.js";

// MEGA MENUS — shop: columns of groups (style: grid = 2-col list | list | features = icon items) + image promo cards
// (contain = cut-out product shot on a beige tile, otherwise a full photo with a dark caption box)
export const megaMenus = {
  shop: {
    columns: [
      {
        groups: [{ heading: "Shop By Type", style: "grid", links: categories.map(({ title, slug }) => ({ label: title, to: paths.category(slug) })) }],
        extras: [{ label: "Shop All Candles", to: paths.shop }],
      },
      {
        groups: [
          {
            heading: "Collections", style: "list", links: [
              { label: "New Arrivals", to: paths.newArrivals, badge: "New" },
              { label: "Best Sellers", to: paths.bestSellers },
              { label: "Under 150 AED", to: paths.under150 },
            ],
          },
          {
            heading: "Make It Yours", style: "features", links: [
              { label: "Design Your Candle", text: "Colour, scent and message", to: paths.personalize, icon: "palette" },
              { label: "Corporate Gifting", text: "Bulk and branded orders", to: paths.corporate, icon: "gift" },
            ],
          },
        ],
      },
    ],
    promos: [
      { title: "New This Week", text: "Fresh sculptural pieces", to: paths.newArrivals, img: "products/product-5.webp", w: 360, h: 538, contain: true },
      { title: "Best Sellers", text: "Most-loved this month", to: paths.bestSellers, img: "products/product-2.webp", w: 360, h: 538, contain: true },
      { title: "Find Your Scent", text: "A 60-second quiz to match your mood", to: paths.findYourScent, img: "find-your-candle/find-your-scent.webp", w: 960, h: 730 },
    ],
  },
  // one heading over 3 link columns + one image that changes to the hovered occasion's image
  // TODO: only 4 occasion images exist (home slider) — they repeat until the client sends one per occasion
  occasions: {
    heading: "Shop By Occasion",
    columns: [
      [["Birthday", "birthday", "birthday"], ["Wedding", "wedding", "wedding"], ["Baby Showers", "baby-shower", "baby-shower"], ["Ramadan", "ramadan", "ramadan"]],
      [["New Year / Christmas", "new-year-christmas", "birthday"], ["Eid", "eid", "ramadan"], ["Valentine's Day", "valentines-day", "wedding"], ["Graduation", "graduation", "baby-shower"]],
      [["Anniversaries", "anniversaries", "wedding"], ["Housewarming", "housewarming", "baby-shower"], ["Condolence & Sympathy", "condolence-sympathy", "ramadan"], ["Office Parties / Events", "office-parties-events", "birthday"]],
    ].map((column) => column.map(([label, slug, img]) => ({ label, to: paths.occasion(slug), img }))),
    images: { birthday: [683, 1024], wedding: [1000, 1500], "baby-shower": [1000, 1000], ramadan: [736, 981] },
    extras: [{ label: "View All Occasions", to: paths.occasions }],
  },
};

export const primaryNav = [
  { label: "New Arrivals", to: "/#new-arrivals" },
  { label: "Shop", to: paths.shop, mega: "shop", page: paths.shop },
  { label: "Occasions", to: paths.occasions, mega: "occasions" },
  { label: "Corporate Gifts", to: "/#corporate-gifting" },
  { label: "Personalize", to: "/#find-your-candle" },
  { label: "About Us", to: paths.about, page: paths.about },
];

// above the header icons on desktop, inside the menu drawer at ≤1023px
export const secondaryNav = [
  { label: "Support", to: paths.contact },
  { label: "Find Your Scent", to: paths.findYourScent },
];

export const footerLinks = {
  Shop: [["Shop all", paths.shop], ["New arrivals", paths.newArrivals], ["Best sellers", paths.bestSellers], ["Occasions", paths.occasions], ["Corporate gifts", paths.corporate]],
  Personalise: [["Design your candle", paths.personalize], ["Find your scent", paths.findYourScent], ["Our story", paths.about]],
  Help: [["FAQs", "/#faqs"], ["Contact us", paths.contact], ["Orders and shipping", paths.shipping], ["Returns and refunds", paths.returns]],
  Account: [["Sign in or register", paths.account], ["My orders", paths.accountView("orders")], ["Wishlist", paths.wishlist], ["Cart", paths.cart], ["Account details", paths.accountView("edit-account")]],
};
export const legalLinks = [["Privacy policy", paths.privacy], ["Cookies", paths.cookies]];

// SOCIAL PROFILES — TODO: replace with the real profile URLs
export const socials = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/unique_candle_official/" },
  { icon: "facebook", label: "Facebook", url: "https://www.facebook.com/" },
  { icon: "x", label: "X", url: "https://x.com/" },
  { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
];

export const contact = {
  address: "Warehouse 25, Majid Avenue\nAl Quoz Industrial 4, Dubai, UAE", // \n = line break, see components/Lines.jsx
  email: "info@uniquecandle.ae",
  phone: "+971 5533 31892",
  whatsapp: "https://wa.me/971553331892",
};
