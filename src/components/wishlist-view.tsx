"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/store-provider";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
export function WishlistView({products}:{products:Product[]}) { const {wishlist} = useStore(); const saved=products.filter((product)=>wishlist.includes(product.id)); return saved.length ? <div className="product-grid">{saved.map((product)=><ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Heart size={24}/><h2>अहिलेसम्म मनपर्ने सूची खाली छ</h2><p>उत्पादन कार्डको मुटु चिन्हबाट सामग्री बचत गर्न सक्नुहुन्छ।</p><Link className="button button-outline" href="/products">सामान हेर्नुहोस्</Link></div>; }
