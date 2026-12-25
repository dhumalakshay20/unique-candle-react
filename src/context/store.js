import { createContext, use } from "react";

export const StoreContext = createContext(null);

// cart, wishlist, account, orders and the "added to bag" popup — see StoreProvider.jsx
export const useStore = () => use(StoreContext);
