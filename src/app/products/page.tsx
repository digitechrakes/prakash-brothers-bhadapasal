import type { Metadata } from "next";
import Link from "next/link";
import { ProductCatalog } from "@/components/product-catalog";
import { getPublicCategories, getPublicProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "हाम्रा सामान", description: "घरायसी भाँडाकुँडा, तामा–पित्तल, भान्छा तथा पूजा सामग्रीहरूको सूची हेर्नुहोस्।", alternates: { canonical: "/products" } };
export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const [products, categories] = await Promise.all([getPublicProducts(), getPublicCategories()]);
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>हाम्रा सामान</span></div><h1>हाम्रा सामान</h1><p>आफ्नो आवश्यकता अनुसार श्रेणी छानेर सामग्रीहरू हेर्नुहोस्।</p></div></section><div className="container"><ProductCatalog initialProducts={products} categories={categories} initialQuery={q}/></div></main>;
}
