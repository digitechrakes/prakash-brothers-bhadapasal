"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

type Category = { slug: string; name: string; description: string; art: Product["art"] };
export function ProductCatalog({ initialProducts, categories, initialQuery = "", categorySlug }: { initialProducts: Product[]; categories: Category[]; initialQuery?: string; categorySlug?: string }) {
  const [query, setQuery] = useState(initialQuery); const [sort, setSort] = useState("name");
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("ne-NP");
    return initialProducts.filter((product) => (!categorySlug || product.categorySlug === categorySlug) && (!term || `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase("ne-NP").includes(term))).sort((a,b) => sort === "category" ? a.category.localeCompare(b.category, "ne") : a.name.localeCompare(b.name,"ne"));
  }, [initialProducts, query, sort, categorySlug]);
  return <div className="catalog-layout"><aside className="filter-panel"><h2>श्रेणी</h2><Link href="/products">सबै सामग्री</Link>{categories.map((category)=><Link key={category.slug} href={`/categories/${category.slug}`}>{category.name}</Link>)}</aside><section aria-label="उत्पादन सूची"><div className="catalog-toolbar"><p>{results.length} वटा सामग्री · मूल्य र मौज्दात पुष्टि हुन बाँकी हुन सक्छ</p><label style={{display:"flex",alignItems:"center",gap:8}}><span style={{position:"absolute",clipPath:"inset(50%)"}}>क्रम मिलाउनुहोस्</span><select className="sort-select" value={sort} onChange={(e)=>setSort(e.target.value)}><option value="name">नाम अनुसार</option><option value="category">श्रेणी अनुसार</option></select></label></div><div style={{position:"relative",marginBottom:18}}><Search size={17} style={{position:"absolute",left:13,top:13,color:"var(--muted)"}}/><input aria-label="सामान खोज्नुहोस्" placeholder="सामानको नाम वा श्रेणी खोज्नुहोस्" value={query} onChange={(e)=>setQuery(e.target.value)} style={{width:"100%",minHeight:44,border:"1px solid var(--line)",borderRadius:4,padding:"0 12px 0 40px"}}/></div>{results.length ? <div className="product-grid">{results.map((product)=><ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h2>सामान भेटिएन</h2><p>अर्को शब्दले खोज्नुहोस् वा सबै सामग्री हेर्नुहोस्।</p><Link className="button button-outline" href="/products">सबै सामग्री</Link></div>}</section></div>;
}
