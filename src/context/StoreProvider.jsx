import { useEffect, useMemo, useState } from "react";
import { catalog } from "../data/catalog.js";
import { SHIPPING_COST, demoAccount, demoAddress, demoCart, demoOrders } from "../data/demo.js";
import { StoreContext } from "./store.js";

// state kept in localStorage; blocked or broken storage falls back to memory
const usePersistentState = (key, initial) => {
  const name = `unique-candle:${key}`;
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(name)) ?? initial; } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(name, JSON.stringify(value)); } catch { /* private mode */ }
  }, [name, value]);
  return [value, setValue];
};

const clampQty = (qty) => Math.min(Math.max(Math.trunc(qty) || 1, 1), 99);
// same product + same options = same cart line
const lineId = ({ slug, options, gift }) => JSON.stringify([slug, options, gift ?? null]);

export default function StoreProvider({ children }) {
  const [cart, setCart] = usePersistentState("cart", demoCart);
  const [wishlist, setWishlist] = usePersistentState("wishlist", []);
  const [account, setAccount] = usePersistentState("account", null);
  const [addresses, setAddresses] = usePersistentState("addresses", { billing: demoAddress, shipping: demoAddress });
  const [placedOrders, setPlacedOrders] = usePersistentState("orders", []);
  const [bag, setBag] = useState(null); // item shown in the "added to bag" popup

  const store = useMemo(() => {
    // a product that has left the catalogue drops out of old saved carts and wishlists
    const lines = cart.filter((item) => catalog[item.slug]).map((item) => ({ ...item, id: lineId(item), product: catalog[item.slug], price: catalog[item.slug].price }));
    const orders = [...placedOrders, ...demoOrders];

    return {
      lines,
      cartCount: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal: lines.reduce((sum, line) => sum + line.price * line.qty, 0),
      addToCart: ({ slug, qty = 1, options = {}, gift }) => setCart((items) => {
        const added = { slug, qty: clampQty(qty), options, ...(gift && { gift }) };
        const id = lineId(added);
        return items.some((item) => lineId(item) === id)
          ? items.map((item) => (lineId(item) === id ? { ...item, qty: clampQty(item.qty + added.qty) } : item))
          : [...items, added];
      }),
      setQty: (id, qty) => setCart((items) => items.map((item) => (lineId(item) === id ? { ...item, qty: clampQty(qty) } : item))),
      removeLine: (id) => setCart((items) => items.filter((item) => lineId(item) !== id)),

      wishlist: wishlist.filter((slug) => catalog[slug]),
      toggleWish: (slug) => setWishlist((slugs) => (slugs.includes(slug) ? slugs.filter((other) => other !== slug) : [...slugs, slug])),

      // DEMO ACCOUNT: no server, so any details are accepted; the password is never read or stored
      account,
      login: (user) => setAccount({ ...demoAccount, ...(user.includes("@") && { email: user }) }),
      logout: () => setAccount(null),
      updateAccount: setAccount,
      addresses,
      setAddress: (type, address) => setAddresses((saved) => ({ ...saved, [type]: address })),

      orders,
      placeOrder: (details) => {
        const no = Math.max(...orders.map((order) => order.no)) + 1;
        const items = lines.map(({ slug, qty, options, gift, price }) => ({ slug, qty, options, gift, price }));
        setPlacedOrders((saved) => [{ no, date: new Date().toISOString(), status: "Processing", shipping: SHIPPING_COST, items, ...details }, ...saved]);
        setCart([]);
        return no;
      },

      bag,
      openBag: (item) => setBag({ ...item, id: Date.now() }),
      clearBag: () => setBag(null),
    };
  }, [cart, wishlist, account, addresses, placedOrders, bag, setCart, setWishlist, setAccount, setAddresses, setPlacedOrders]);

  return <StoreContext value={store}>{children}</StoreContext>;
}
