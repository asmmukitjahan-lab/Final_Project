"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "cart";

/**
 * Wrap your app once (in layout.js):
 *   <CartProvider> ...Navbar, children... </CartProvider>
 *
 * Then, anywhere:
 *   const { items, addToCart, removeItem, setQuantity, totalCount, subtotal } = useCart();
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  // Load saved cart once (so it survives refresh)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // Restore after hydration to keep the server and initial client render consistent.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved));
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, []);

  // Save on every change (only after the first load finished)
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, ready]);

  // product: { name, image, price, ... } — same product name = same cart row
  const addToCart = useCallback((product, quantity = 1) => {
    setItems((list) => {
      const id = product.name;
      const existing = list.find((i) => i.id === id);

      if (existing) {
        return list.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...list,
        {
          id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback(
    (id) => setItems((list) => list.filter((i) => i.id !== id)),
    []
  );

  const setQuantity = useCallback(
    (id, quantity) =>
      setItems((list) =>
        list.map((i) =>
          i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
        )
      ),
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeItem,
      setQuantity,
      clearCart,
      totalCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    [items, addToCart, removeItem, setQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
