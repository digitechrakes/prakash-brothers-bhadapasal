"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/components/store-provider";

const links = [["होम", "/"], ["हाम्रा सामान", "/products"], ["तामा–पित्तल", "/categories/taama-pittal"], ["पूजा सामग्री", "/categories/puja"], ["हाम्रो बारेमा", "/about"], ["सम्पर्क", "/contact"]];

export function SiteHeader() {
  const pathname = usePathname(); const router = useRouter(); const { cartCount, wishlist } = useStore();
  const [menuOpen, setMenuOpen] = useState(false); const [searchOpen, setSearchOpen] = useState(false); const [query, setQuery] = useState("");
  function submitSearch(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); const term = query.trim(); router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products"); setSearchOpen(false); setMenuOpen(false); }
  return <>
    <div className="topline"><div className="container topline-inner"><span>प्रकाश ब्रदर्स भाँडा पसल · लेटाङ, मोरङ</span><span>खुद्रा तथा थोक जानकारीका लागि <Link href="/wholesale">हामीलाई सम्पर्क गर्नुहोस्</Link></span></div></div>
    <header className="site-header">
      <div className="container header-main">
        <Link className="brand" href="/" aria-label="प्रकाश ब्रदर्स भाँडा पसल होमपेज"><Image className="brand-logo" src="/images/bhadapasal-logo.png" alt="" width={2000} height={2000} loading="eager"/><span className="brand-copy"><strong>प्रकाश ब्रदर्स</strong><small>भाँडा पसल</small></span></Link>
        <nav className="desktop-nav" aria-label="मुख्य नेभिगेसन">{links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="खोज खोल्नुहोस्" onClick={() => setSearchOpen((open) => !open)}><Search size={18}/></button>
          <Link className="icon-link" href="/wishlist" aria-label={`मनपर्ने सूची, ${wishlist.length} सामग्री`}><Heart size={18}/>{wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}</Link>
          <Link className="icon-link" href="/cart" aria-label={`किनमेल सूची, ${cartCount} सामग्री`}><ShoppingBag size={18}/>{cartCount > 0 && <span className="count-badge">{cartCount}</span>}</Link>
          <button className="icon-button mobile-toggle" aria-label={menuOpen ? "मेनु बन्द गर्नुहोस्" : "मेनु खोल्नुहोस्"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {searchOpen && <form className="container" onSubmit={submitSearch} style={{display:"flex",gap:8,paddingBottom:13}}><input autoFocus aria-label="सामान खोज्नुहोस्" placeholder="सामान खोज्नुहोस्…" value={query} onChange={(e)=>setQuery(e.target.value)} style={{flex:1,minHeight:42,border:"1px solid var(--line)",borderRadius:4,padding:"0 12px"}}/><button className="button button-primary" type="submit">खोज्नुहोस्</button></form>}
      {menuOpen && <nav className="mobile-nav" aria-label="मोबाइल नेभिगेसन">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}<Link href="/wholesale" onClick={() => setMenuOpen(false)}>थोक खरिद</Link></nav>}
    </header>
  </>;
}
