"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/store-provider";
import type { Product } from "@/lib/products";

export function ProductActions({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore(); const saved = wishlist.includes(product.id); const [added, setAdded] = useState(false);
  function add() { addToCart(product); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }
  return <div className="detail-actions"><button className="button button-primary" onClick={add}><ShoppingBag size={16}/>{added ? "सूचीमा थपियो" : "सूचीमा थप्नुहोस्"}</button><button className="button button-outline" aria-pressed={saved} onClick={() => toggleWishlist(product.id)}><Heart size={16} fill={saved ? "currentColor" : "none"}/>{saved ? "मनपर्नेमा छ" : "मनपर्नेमा राख्नुहोस्"}</button></div>;
}
