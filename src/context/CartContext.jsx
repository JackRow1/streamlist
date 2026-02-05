import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "streamlist_cart_v1";

function sanitizeItems(input) {
  if (!Array.isArray(input)) return [];
  return input
    .filter((it) => it && it.id)
    .map((it) => {
      const price = Number(it.price);
      const quantity = Number(it.quantity);
      const type = it.type ?? it.category ?? "accessory";
      return {
        id: String(it.id),
        name: it.name ?? "Item",
        price: Number.isFinite(price) ? price : 0,
        quantity: Number.isFinite(quantity) ? quantity : 1,
        type,
      };
    })
    .filter((it) => it.quantity > 0);
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return sanitizeItems(JSON.parse(raw));
  } catch {
    return [];
  }
}

function saveToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadFromStorage());
  const [warning, setWarning] = useState("");

  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  const itemCount = useMemo(
    () => items.reduce((sum, it) => sum + (Number(it.quantity) || 0), 0),
    [items]
  );

  const totalPrice = useMemo(() => {
    return items.reduce((sum, it) => {
      const price = Number(it.price);
      const qty = Number(it.quantity) || 0;
      return sum + (Number.isFinite(price) ? price : 0) * qty;
    }, 0);
  }, [items]);

  function clearWarningSoon() {
    window.clearTimeout(clearWarningSoon._t);
    clearWarningSoon._t = window.setTimeout(() => setWarning(""), 2500);
  }

  function hasSubscription(cartItems) {
    return cartItems.some(
      (it) => it.type === "subscription" && (Number(it.quantity) || 1) > 0
    );
  }

  function addItem(product) {
    // Accepts: { id, name, price, type } (type required)
    if (!product?.id) return { error: "Invalid item." };

    const type = product.type ?? product.category ?? "accessory";
    const id = String(product.id);
    const name = product.name ?? "Item";
    const priceNum = Number(product.price);

    // Rule: only one subscription in cart
    if (type === "subscription" && hasSubscription(items)) {
      const msg = "Only one subscription can be added at a time.";
      setWarning(msg);
      clearWarningSoon();
      return { error: msg };
    }

    setItems((prev) => {
      const existing = prev.find((it) => it.id === id);
      if (existing) {
        return prev.map((it) =>
          it.id === id ? { ...it, quantity: (Number(it.quantity) || 0) + 1 } : it
        );
      }

      return [
        ...prev,
        {
          id,
          name,
          price: Number.isFinite(priceNum) ? priceNum : 0,
          type,
          quantity: 1,
        },
      ];
    });

    return { ok: true };
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function increment(id) {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, quantity: (Number(it.quantity) || 0) + 1 } : it
      )
    );
  }

  function decrement(id) {
    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id
            ? { ...it, quantity: Math.max(0, (Number(it.quantity) || 0) - 1) }
            : it
        )
        .filter((it) => (Number(it.quantity) || 0) > 0)
    );
  }

  function clearCart() {
    setItems([]);
    setWarning("");
  }

  const value = {
    // canonical API
    items,
    itemCount,
    totalPrice,
    warning,
    addItem,
    removeItem,
    increment,
    decrement,
    clearCart,
    setWarning,

    // alias (prevents old code from breaking)
    cartItems: items,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
