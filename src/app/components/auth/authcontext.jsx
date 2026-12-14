"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { API } from "@/app/data/dummyjson";

const AuthContext = createContext(null);

const USER_KEY = "exclusive_user";
const USERS_KEY = "exclusive_registered_users";
const ORDERS_KEY = "exclusive_orders";
const ADDRESSES_KEY = "exclusive_addresses";
const PAYMENTS_KEY = "exclusive_payments";
const REVIEWS_KEY = "exclusive_reviews";
const LANG_KEY = "exclusive_language";

const defaultAddresses = [
  {
    id: "addr-1",
    label: "Home",
    firstName: "Md",
    lastName: "Rimel",
    street: "111 Bijoy Sarani, Dhaka",
    town: "Dhaka",
    phone: "+88015-88888-9999",
    isDefault: true,
  },
];

const defaultPayments = [
  {
    id: "pay-1",
    type: "VISA",
    label: "Visa ending in 4242",
    holder: "Md Rimel",
    expiry: "08/28",
    isDefault: true,
  },
  {
    id: "pay-2",
    type: "bKash",
    label: "bKash Wallet (+88015****9999)",
    holder: "Md Rimel",
    expiry: "Active",
    isDefault: false,
  },
];

const defaultReviews = [
  {
    id: "rev-1",
    productId: 1,
    productName: "Essence Mascara Lash Princess",
    rating: 5,
    comment: "Great quality and fast delivery!",
    date: "2026-12-01",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState(defaultAddresses);
  const [payments, setPayments] = useState(defaultPayments);
  const [reviews, setReviews] = useState(defaultReviews);
  const [language, setLanguage] = useState("English");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedOrders = localStorage.getItem(ORDERS_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedAddresses = localStorage.getItem(ADDRESSES_KEY);
      if (savedAddresses) setAddresses(JSON.parse(savedAddresses));

      const savedPayments = localStorage.getItem(PAYMENTS_KEY);
      if (savedPayments) setPayments(JSON.parse(savedPayments));

      const savedReviews = localStorage.getItem(REVIEWS_KEY);
      if (savedReviews) setReviews(JSON.parse(savedReviews));

      const savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang) setLanguage(savedLang);
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
      localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
      localStorage.setItem(LANG_KEY, language);
    } catch {
      /* ignore */
    }
  }, [user, orders, addresses, payments, reviews, language, ready]);

  const login = useCallback(async ({ email, password }) => {
    const identifier = String(email ?? "").trim();
    const pass = String(password ?? "").trim();

    if (!identifier || !pass) {
      throw new Error("Please enter both email/username and password.");
    }

    // 1. Check locally registered users first
    let localUsers = [];
    try {
      localUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      localUsers = [];
    }
    const localMatch = localUsers.find(
      (u) =>
        (u.email?.toLowerCase() === identifier.toLowerCase() ||
          u.username?.toLowerCase() === identifier.toLowerCase()) &&
        u.password === pass
    );
    if (localMatch) {
      const { password: _removed, ...safeUser } = localMatch;
      setUser(safeUser);
      return safeUser;
    }

    // 2. Authenticate with DummyJSON /auth/login
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: identifier,
        password: pass,
        expiresInMins: 60,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(
        errData.message ||
          "Invalid credentials. Try DummyJSON demo account: emilys / emilyspass or create an account."
      );
    }

    const data = await res.json();
    const loggedUser = {
      id: data.id,
      username: data.username,
      firstName: data.firstName || data.username,
      lastName: data.lastName || "",
      email: data.email || `${data.username}@exclusive.com`,
      address: "111 Bijoy Sarani, Dhaka",
      image: data.image,
      token: data.accessToken,
    };
    setUser(loggedUser);
    return loggedUser;
  }, []);

  const signup = useCallback(async ({ name, email, password }) => {
    const cleanName = String(name ?? "").trim();
    const cleanEmail = String(email ?? "").trim();
    const cleanPass = String(password ?? "").trim();

    if (!cleanName || !cleanEmail || !cleanPass) {
      throw new Error("Please fill out all fields.");
    }
    if (cleanPass.length < 4) {
      throw new Error("Password must be at least 4 characters.");
    }

    const parts = cleanName.split(/\s+/);
    const firstName = parts[0];
    const lastName = parts.slice(1).join(" ");

    // Call DummyJSON /users/add so signup hits the fake API
    let apiId = Date.now();
    try {
      const res = await fetch(`${API}/users/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: cleanEmail,
          username: cleanEmail.split("@")[0],
        }),
      });
      if (res.ok) {
        const created = await res.json();
        apiId = created.id ?? apiId;
      }
    } catch {
      /* fallback to local registration if offline */
    }

    const newUser = {
      id: apiId,
      username: cleanEmail.split("@")[0],
      firstName,
      lastName,
      email: cleanEmail,
      address: "",
      password: cleanPass,
    };

    try {
      const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      const filtered = existing.filter(
        (u) => u.email?.toLowerCase() !== cleanEmail.toLowerCase()
      );
      localStorage.setItem(USERS_KEY, JSON.stringify([...filtered, newUser]));
    } catch {
      /* ignore */
    }

    const { password: _removed, ...safeUser } = newUser;
    setUser(safeUser);
    return safeUser;
  }, []);

  const loginWithGoogleDemo = useCallback(() => {
    const demoUser = {
      id: 1001,
      username: "rimel",
      firstName: "Md",
      lastName: "Rimel",
      email: "rimel@exclusive.com",
      address: "Kingston, 5236, United State",
    };
    setUser(demoUser);
    return demoUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => ({
      ...(prev ?? {
        id: 1,
        firstName: "",
        lastName: "",
        email: "",
        address: "",
      }),
      ...updates,
    }));
  }, []);

  const placeOrder = useCallback(({ billing, payment, items, total, discount = 0 }) => {
    const order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().slice(0, 10),
      status: "Processing",
      billing,
      payment,
      items,
      discount,
      total,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const cancelOrder = useCallback((orderId, reason = "Changed mind") => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: "Cancelled", cancelReason: reason } : o
      )
    );
  }, []);

  const requestReturnOrder = useCallback((orderId, reason = "Product return") => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: "Returned", returnReason: reason } : o
      )
    );
  }, []);

  const addAddress = useCallback((addr) => {
    setAddresses((prev) => {
      const next = addr.isDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : prev;
      return [...next, { ...addr, id: `addr-${Date.now()}` }];
    });
  }, []);

  const removeAddress = useCallback((id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const setDefaultAddress = useCallback((id) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }, []);

  const addPayment = useCallback((pm) => {
    setPayments((prev) => {
      const next = pm.isDefault
        ? prev.map((p) => ({ ...p, isDefault: false }))
        : prev;
      return [...next, { ...pm, id: `pay-${Date.now()}` }];
    });
  }, []);

  const removePayment = useCallback((id) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addReview = useCallback((review) => {
    setReviews((prev) => [
      {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      orders,
      addresses,
      payments,
      reviews,
      language,
      setLanguage,
      login,
      signup,
      loginWithGoogleDemo,
      logout,
      updateProfile,
      placeOrder,
      cancelOrder,
      requestReturnOrder,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPayment,
      removePayment,
      addReview,
    }),
    [
      user,
      ready,
      orders,
      addresses,
      payments,
      reviews,
      language,
      login,
      signup,
      loginWithGoogleDemo,
      logout,
      updateProfile,
      placeOrder,
      cancelOrder,
      requestReturnOrder,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPayment,
      removePayment,
      addReview,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
