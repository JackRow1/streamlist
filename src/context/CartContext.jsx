import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addItem = (item) => {
    let blocked = false;

    setCartItems((prev) => {
      const isSubscription = item?.type === "subscription";
      const alreadyHasSub = prev.some((i) => i.type === "subscription");

      if (isSubscription && alreadyHasSub) {
        blocked = true;
        return prev;
      }

      const existing = prev.find((i) => i.id === item.id);

      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });

    return blocked ? { error: "Only one subscription allowed." } : { success: true };
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id, qty) => {
    const nextQty = Number(qty);

    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      removeItem(id);
      return;
    }

    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: nextQty } : i))
    );
  };

  const clearCart = () => setCartItems([]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = Number(item?.price ?? 0);
      const qty = Number(item?.quantity ?? 1);
      const safePrice = Number.isFinite(price) ? price : 0;
      const safeQty = Number.isFinite(qty) ? qty : 1;
      return sum + safePrice * safeQty;
    }, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
