// DEMO DATA — same content as the static PHP build, until a real shop API is connected
export const SHIPPING_COST = 25;

// first visit: the cart starts with these 3 items. Set to [] for an empty cart.
export const demoCart = [
  { slug: "solenne", qty: 1, options: { Color: "Burgundy", Scent: "Floral", Size: '3" × 4"' } },
  { slug: "maison-ether", qty: 1, options: { Color: "Sage", Scent: "Lavender serenity", Size: '4"' }, gift: { "Gift packaging": "Gift box", "Gift message": "Happy birthday!" } },
  { slug: "obscura", qty: 1, options: {} },
];

export const demoAddress = { first_name: "Jane", last_name: "Smith", address_1: "Warehouse 25, Majid Avenue", address_2: "Al Quoz Industrial 4", city: "Dubai", state: "Dubai", country: "United Arab Emirates", phone: "" };
export const demoAccount = { firstName: "Jane", lastName: "Smith", displayName: "Jane Smith", email: "jane@example.com" };

export const demoOrders = [
  { no: 1024, date: "2026-12-18", status: "Processing", payment: "cod", shipping: SHIPPING_COST, address: demoAddress, items: demoCart.map((item, i) => ({ ...item, price: [150, 172, 172][i] })) },
  { no: 1011, date: "2026-11-30", status: "Completed", payment: "cod", shipping: 0, address: demoAddress, items: [{ slug: "obscura", qty: 1, options: {}, price: 172 }] },
];

export const payments = {
  cod: { label: "Cash on delivery", text: "Pay with cash upon delivery." },
  card: { label: "Credit / debit card", text: "You will enter your card details securely on the next step." },
};

export const orderTotals = ({ items, shipping }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { subtotal, total: subtotal + shipping, count: items.reduce((sum, item) => sum + item.qty, 0) };
};
