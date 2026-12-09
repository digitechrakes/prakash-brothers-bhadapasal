"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { ProductArt } from "@/components/product-art";

export function CartView() {
  const { cart, updateQuantity, removeFromCart } = useStore();
  if (!cart.length) return <div className="empty-state" style={{marginBlock:"36px 80px"}}><h2>तपाईंको सूची खाली छ</h2><p>सामान ब्राउज गरेर आफ्नो सूचीमा थप्नुहोस्।</p><Link className="button button-primary" href="/products">सामान हेर्नुहोस् <ArrowRight size={15}/></Link></div>;
  return <div className="cart-layout"><div className="cart-list">{cart.map(({product,quantity})=><article className="cart-row" key={product.id}><div className="cart-thumb"><ProductArt art={product.art}/></div><div><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><p>{product.category} · मूल्य तथा मौज्दात पुष्टि हुन बाँकी</p><div className="quantity-control"><button aria-label="मात्रा घटाउनुहोस्" onClick={()=>quantity > 1 ? updateQuantity(product.id,quantity-1) : removeFromCart(product.id)}><Minus size={13}/></button><span>{quantity}</span><button aria-label="मात्रा बढाउनुहोस्" onClick={()=>updateQuantity(product.id,quantity+1)}><Plus size={13}/></button></div></div><button className="cart-remove" aria-label={`${product.name} हटाउनुहोस्`} onClick={()=>removeFromCart(product.id)}><Trash2 size={16}/></button></article>)}</div><aside className="summary-card"><h2>अर्डर अनुरोध</h2><div className="summary-line"><span>सामग्री</span><strong>{cart.reduce((sum,line)=>sum+line.quantity,0)} वटा</strong></div><div className="summary-line"><span>उपजम्मा</span><strong>पुष्टि हुन बाँकी</strong></div><div className="summary-note">मूल्य, मौज्दात, ढुवानी क्षेत्र र शुल्क पसलले पुष्टि गरेपछि मात्र अर्डर निश्चित हुनेछ। यो अनुरोधमा अनलाइन भुक्तानी लिइँदैन।</div><Link className="button button-primary" href="/checkout">अर्डर अनुरोध अघि बढाउनुहोस् <ArrowRight size={15}/></Link><Link className="text-link" href="/products" style={{marginTop:14}}>खरिद जारी राख्नुहोस्</Link></aside></div>;
}
