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
const COUPON_STORAGE_KEY = "cart_coupon";

export const VALID_COUPONS = {
  SAVE10: { code: "SAVE10", type: "percent", value: 10, label: "10% off" },
  EXCLUSIVE20: { code: "EXCLUSIVE20", type: "percent", value: 20, label: "20% off" },
  WELCOME15: { code: "WELCOME15", type: "percent", value: 15, label: "15% off" },
};

const round2 = (n) => Number(Number(n).toFixed(2));

/**
 * Wrap your app once (in layout.js):
 *   <CartProvider> ...Navbar, children... </CartProvider>
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [ready, setReady] = useState(false);

  // Load saved cart once (so it survives refresh)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved));
      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) setCoupon(JSON.parse(savedCoupon));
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
      if (coupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [items, coupon, ready]);

  // product: { id, name, image, price, color?, size?, ... }
  const addToCart = useCallback((product, quantity = 1) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setItems((list) => {
      const variantSuffix = [product.color, product.size]
        .filter(Boolean)
        .join("-");
      const id = variantSuffix
        ? `${product.name}__${variantSuffix}`
        : product.name;
      const existing = list.find((i) => i.id === id);

      if (existing) {
        return list.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...list,
        {
          id,
          productId: product.productId ?? product.id,
          name: product.name,
          image: product.image,
          price: round2(product.price),
          color: product.color,
          size: product.size,
          quantity: qty,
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
          i.id === id ? { ...i, quantity: Math.max(1, Number(quantity) || 1) } : i
        )
      ),
    []
  );

  const applyCoupon = useCallback((rawCode) => {
    const code = String(rawCode ?? "").trim().toUpperCase();
    if (!code) {
      return { ok: false, message: "Please enter a coupon code." };
    }
    const found = VALID_COUPONS[code];
    if (!found) {
      return {
        ok: false,
        message: "Invalid coupon. Try SAVE10, WELCOME15, or EXCLUSIVE20.",
      };
    }
    setCoupon(found);
    return {
      ok: true,
      coupon: found,
      message: `Coupon ${found.code} applied (${found.label})!`,
    };
  }, []);

  const clearCoupon = useCallback(() => setCoupon(null), []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const subtotal = useMemo(
    () => round2(items.reduce((sum, i) => sum + i.price * i.quantity, 0)),
    [items]
  );

  const discountAmount = useMemo(() => {
    if (!coupon || subtotal <= 0) return 0;
    if (coupon.type === "percent") {
      return round2((subtotal * coupon.value) / 100);
    }
    return round2(Math.min(subtotal, coupon.value));
  }, [coupon, subtotal]);

  const total = useMemo(
    () => round2(Math.max(0, subtotal - discountAmount)),
    [subtotal, discountAmount]
  );

  const value = useMemo(
    () => ({
      items,
      coupon,
      addToCart,
      removeItem,
      setQuantity,
      applyCoupon,
      clearCoupon,
      clearCart,
      totalCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      discountAmount,
      total,
    }),
    [
      items,
      coupon,
      addToCart,
      removeItem,
      setQuantity,
      applyCoupon,
      clearCoupon,
      clearCart,
      subtotal,
      discountAmount,
      total,
    ]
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
