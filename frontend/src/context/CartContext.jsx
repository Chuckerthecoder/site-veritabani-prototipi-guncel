import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  const persist = (nextItems) => {
    setItems(nextItems);
    localStorage.setItem('cart', JSON.stringify(nextItems));
  };

  const addToCart = (product) => {
    const existing = items.find((item) => item.urunID === product.urunID);
    const nextItems = existing
      ? items.map((item) => (item.urunID === product.urunID ? { ...item, quantity: item.quantity + 1 } : item))
      : [...items, { ...product, quantity: 1 }];

    persist(nextItems);
  };

  const updateQuantity = (productId, quantity) => {
    const nextItems = items
      .map((item) => (item.urunID === productId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);
    persist(nextItems);
  };

  const clearCart = () => persist([]);

  const total = items.reduce((sum, item) => sum + item.urunFiyat * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const value = useMemo(
    () => ({ items, addToCart, updateQuantity, clearCart, total, itemCount }),
    [items, total, itemCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
