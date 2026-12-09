"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

type CartLine = { product: Product; quantity: number };
type StoreContextValue = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (product: Product) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  cartCount: number;
};
const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart = localStorage.getItem("pb-cart");
        const savedWishlist = localStorage.getItem("pb-wishlist");
        if (savedCart) setCart(JSON.parse(savedCart) as CartLine[]);
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist) as string[]);
      } catch { localStorage.removeItem("pb-cart"); localStorage.removeItem("pb-wishlist"); }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (ready) { localStorage.setItem("pb-cart", JSON.stringify(cart)); localStorage.setItem("pb-wishlist", JSON.stringify(wishlist)); } }, [cart, wishlist, ready]);
  const value = useMemo<StoreContextValue>(() => ({
    cart, wishlist,
    addToCart: (product) => setCart((current) => { const line = current.find((entry) => entry.product.id === product.id); return line ? current.map((entry) => entry.product.id === product.id ? { ...entry, quantity: entry.quantity + 1 } : entry) : [...current, { product, quantity: 1 }]; }),
    updateQuantity: (id, quantity) => setCart((current) => current.map((entry) => entry.product.id === id ? { ...entry, quantity: Math.max(1, quantity) } : entry)),
    removeFromCart: (id) => setCart((current) => current.filter((entry) => entry.product.id !== id)),
    toggleWishlist: (id) => setWishlist((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]),
    cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
  }), [cart, wishlist]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
