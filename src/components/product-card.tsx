"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatNpr } from "@/lib/products";
import { useStore } from "@/components/store-provider";
import { ProductArt } from "@/components/product-art";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);
  return <article className="product-card">
    <div className="product-photo"><Link href={`/products/${product.slug}`} aria-label={`${product.name} विवरण हेर्नुहोस्`}>
      {product.images?.length ? <div className="product-photo-collage">{product.images.map((src) => <span key={src}><Image src={src} alt="" fill sizes="(max-width: 700px) 100vw, 25vw"/></span>)}</div> : <ProductArt art={product.art}/>}
      {product.sample&&<span className="sample-tag">{product.images?.length ? "नमुना · विवरण पुष्टि बाँकी" : "नमुना · तस्बिर बाँकी"}</span>}
    </Link>
      <button className="wishlist-button" data-active={saved} aria-label={saved ? "मनपर्नेबाट हटाउनुहोस्" : "मनपर्नेमा राख्नुहोस्"} aria-pressed={saved} onClick={() => toggleWishlist(product.id)}><Heart size={17} fill={saved ? "currentColor" : "none"}/></button>
    </div>
    <div className="product-info"><span className="product-category">{product.category}</span><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><div className="product-info-row"><div><span className="product-price">{formatNpr(product.pricePaisa)}</span><div className="product-category">{product.stock == null ? "उपलब्धता पुष्टि हुन बाँकी" : product.stock > 0 ? "उपलब्ध" : "मौज्दात छैन"}</div></div><button className="add-cart" onClick={() => addToCart(product)}><Plus size={14}/> सूचीमा थप्नुहोस्</button></div></div>
  </article>;
}
