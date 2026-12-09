import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCategories, getPublicProducts } from "@/lib/catalog";
import { ProductCatalog } from "@/components/product-catalog";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const [categories, products] = await Promise.all([getPublicCategories(), getPublicProducts()]); const category = categories.find((value) => value.slug === slug);
  return category ? { title: category.name, description: category.description, alternates: { canonical: `/categories/${category.slug}` }, robots: products.some((product) => product.categorySlug === slug && !product.sample) ? undefined : { index: false, follow: false } } : {};
}
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const [categories, products] = await Promise.all([getPublicCategories(), getPublicProducts()]);
  const category = categories.find((value) => value.slug === slug); if (!category) notFound();
  const filtered = products.filter((value) => value.categorySlug === slug);
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><Link href="/categories">श्रेणीहरू</Link><span>›</span><span>{category.name}</span></div><h1>{category.name}</h1><p>{category.description}</p></div></section><div className="container"><ProductCatalog initialProducts={filtered} categories={categories} categorySlug={slug}/></div></main>;
}
