import { bestSellers, catalog, categories, newArrivals } from "./catalog.js";

// SHOP FILTERS — the URL query is the single source of truth (?category=gift-sets&scent=Floral&orderby=price&page=2).
// match(product, value) decides if a product fits one picked value; values inside a group are OR, groups are AND
const products = Object.values(catalog);
const order = ["pillar-candles", "container-candles", "taper-candles", "hurricane-candles", "floating-candles", "sculptural-candles", "gift-sets"];
const lists = { "best-sellers": bestSellers, "new-arrivals": newArrivals };
const same = (label) => ({ label, value: label });

export const filterGroups = [
  {
    key: "show", count: true,
    options: [{ label: "All Products", value: "" }, { label: "Best Sellers", value: "best-sellers" }, { label: "New Arrivals", value: "new-arrivals" }],
    match: (product, value) => !lists[value] || lists[value].includes(product.slug),
  },
  {
    key: "category", title: "Category", count: true,
    options: order.map((slug) => ({ value: slug, label: categories.find((category) => category.slug === slug).title })),
    match: (product, value) => product.collection === value,
  },
  {
    key: "occasion", title: "Occasion", count: true,
    options: [{ label: "Baby Shower", value: "baby-shower" }, { label: "Birthday", value: "birthday" }, { label: "Ramadan", value: "ramadan" }, { label: "Wedding", value: "wedding" }],
    match: (product, value) => product.occasions.includes(value),
  },
  {
    key: "size", title: "Size", count: true,
    options: ['3" × 4"', '3" × 6"', '3.5" × 4.5"', '3" × 8"', '4"'].map(same),
    match: (product, value) => !!product.sizes?.includes(value),
  },
  {
    key: "scent", title: "Scent",
    options: ["Floral", "Woody", "Citrus", "Fresh", "Herbal", "Unscented"].map(same),
    match: (product, value) => (value === "Unscented" ? !product.scents : !!product.scents?.includes(value)),
  },
  {
    // value = the swatch class, which is also the colour slug in the catalogue ("Pink" there is "rose")
    key: "color", title: "Color",
    options: [["White", "white"], ["Navy", "navy"], ["Beige", "beige"], ["Pink", "rose", "pink"], ["Blue", "blue"], ["Green", "sage"], ["Black", "black"]].map(([label, value, swatch = value]) => ({ label, value, swatch })),
    match: (product, value) => !!product.colours?.includes(value),
  },
  {
    key: "price", title: "Price",
    options: [["AED 0 – 250", "0-250"], ["AED 251 – 500", "251-500"], ["AED 501 – 1,000", "501-1000"], ["AED 1,001 +", "1001-"]].map(([label, value]) => ({ label, value })),
    match: (product, value) => {
      const [min, max] = value.split("-").map(Number);
      return product.price >= min && (!max || product.price <= max);
    },
  },
].map((group) => ({
  ...group,
  options: group.options.map((option) => ({ ...option, count: group.count ? products.filter((product) => group.match(product, option.value)).length : 0 })),
}));

export const sortOptions = { "": "Featured", price: "Price Low To High", "price-desc": "Price High To Low" };

// name of a picked value: from the group's options, else made from the value (menu links such as ?occasion=eid, ?price=0-150)
export const valueLabel = (group, value) => {
  const option = group.options.find((item) => item.value === value);
  if (option) return option.label;
  if (group.key === "price") return `AED ${value.replace("-", " – ")}`;
  return value.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

// picked values per group ("occasions" is the parent of every occasion: it shows the whole shop)
export const pickedFilters = (params) => Object.fromEntries(
  filterGroups.map(({ key }) => [key, [...new Set(params.getAll(key))].filter((value) => value && value !== "occasions")]),
);

export const filterProducts = (picked, search, orderby) => {
  const term = search.toLowerCase();
  const found = products.filter((product) => filterGroups.every(({ key, match }) => !picked[key].length || picked[key].some((value) => match(product, value)))
    && `${product.title} ${product.text}`.toLowerCase().includes(term));
  if (orderby === "price") found.sort((a, b) => a.price - b.price);
  if (orderby === "price-desc") found.sort((a, b) => b.price - a.price);
  return found;
};
