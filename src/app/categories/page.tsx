import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublicCategories } from "@/lib/catalog";
import { ProductArt } from "@/components/product-art";

export const metadata: Metadata = { title: "सामानका श्रेणीहरू", alternates: { canonical: "/categories" } };
export default async function CategoriesPage() { const categories=await getPublicCategories(); return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>श्रेणीहरू</span></div><h1>हाम्रा सामानका श्रेणीहरू</h1><p>तपाईंको आवश्यकता अनुसार सामान छान्नुहोस्।</p></div></section><section className="container" style={{paddingBlock:"38px 75px"}}><div className="category-grid">{categories.map((category)=><Link className="category-card" href={`/categories/${category.slug}`} key={category.slug}><div className="category-art"><ProductArt art={category.art}/></div><div className="category-body"><h3>{category.name}</h3><p>{category.description}</p><span className="text-link">सामान हेर्नुहोस् <ArrowRight size={14}/></span></div></Link>)}</div></section></main>; }
