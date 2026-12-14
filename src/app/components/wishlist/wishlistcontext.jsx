"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const WishlistContext = createContext(null);
const STORAGE_KEY = "wishlist";

/**
 * Wrap your app once (in layout.js), next to <CartProvider>:
 *   <WishlistProvider> ... </WishlistProvider>
 */
export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  // Load saved wishlist once (so it survives refresh)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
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

  // Heart click: add if missing, remove if already there (same name = same item)
  const toggleWishlist = useCallback((product) => {
    setItems((list) => {
      const id = product.name;
      if (list.some((i) => i.id === id)) {
        return list.filter((i) => i.id !== id);
      }
      return [
        ...list,
        {
          id,
          productId: product.productId ?? product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          oldPrice: product.oldPrice,
          discount: product.discount,
          rating: product.rating,
          reviews: product.reviews,
          category: product.category,
          description: product.description,
        },
      ];
    });
  }, []);

  const removeFromWishlist = useCallback(
    (id) => setItems((list) => list.filter((i) => i.id !== id)),
    []
  );

  const clearWishlist = useCallback(() => setItems([]), []);

  const isInWishlist = useCallback(
    (name) => items.some((i) => i.id === name || i.name === name),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      isInWishlist,
      totalCount: items.length,
    }),
    [items, toggleWishlist, removeFromWishlist, clearWishlist, isInWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used inside <WishlistProvider>");
  }
  return ctx;
}
