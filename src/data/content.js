// PAGE TEXTS — TODO: placeholder copy, replace with the client's approved text
export const lorem = "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
export const loremShort = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export const formatDate = (date) => new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Dubai" });

const faqAnswer = "empora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis.";
export const faqs = [
  { q: "Sed ut perspiciatis unde omnis iste natus error", a: faqAnswer },
  ...Array.from({ length: 8 }, () => ({ q: "sit voluptatem accusantium doloremque", a: faqAnswer })),
];

export const posts = [
  { slug: "consectetur-adipiscing-elit", title: "Consectetur Adipiscing Elit", date: "2026-12-18", img: "find-your-candle/find-your-scent.webp", w: 960, h: 730 },
  { slug: "ut-enim-ad-minim-veniam", title: "Ut Enim Ad Minim Veniam", date: "2026-12-10", img: "find-your-candle/personalize.webp", w: 960, h: 730 },
  { slug: "duis-aute-irure-dolor", title: "Duis Aute Irure Dolor", date: "2026-12-02", img: "product/product-gallery-1.webp", w: 715, h: 981 },
  { slug: "excepteur-sint-occaecat", title: "Excepteur Sint Occaecat", date: "2026-11-24", img: "product/product-gallery-2.webp", w: 714, h: 980 },
  { slug: "sed-ut-perspiciatis-unde-omnis", title: "Sed Ut Perspiciatis Unde Omnis", date: "2026-11-15", img: "product/product-gallery-3.webp", w: 979, h: 1344 },
  { slug: "nemo-enim-ipsam-voluptatem", title: "Nemo Enim Ipsam Voluptatem", date: "2026-11-06", img: "product/product-gallery-4.webp", w: 720, h: 988 },
];

export const legalPages = {
  privacy: { title: "Privacy Policy", updated: "2026-12-25", sections: ["Information We Collect", "How We Use Your Information", "Sharing Your Information", "Your Rights", "Contact Us"] },
  cookies: { title: "Cookies Policy", updated: "2026-12-25", sections: ["What Are Cookies", "Cookies We Use", "Managing Cookies"] },
  shipping: { title: "Orders & Shipping", updated: "2026-12-25", sections: ["Placing An Order", "Delivery Areas", "Delivery Times And Charges", "Tracking Your Order"] },
  returns: { title: "Returns & Refund Policy", updated: "2026-12-25", sections: ["Returns", "Refunds", "Damaged Or Incorrect Items", "How To Start A Return"] },
};

export const requestPages = {
  personalize: { title: "Personalize", heading: "If You Can Imagine It,\nWe Can Create It", img: "find-your-candle/personalize.webp", w: 960, h: 730 },
  corporate: { title: "Corporate Gifts", heading: "A Gift Like No Other.", img: "corporate-gifting/corporate-gifting.webp", w: 964, h: 915 },
  findYourScent: { title: "Find Your Scent", heading: "Scents You Can\nFeel Good About", img: "find-your-candle/find-your-scent.webp", w: 960, h: 730 },
};
