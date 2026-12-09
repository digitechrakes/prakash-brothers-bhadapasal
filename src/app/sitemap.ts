import type { MetadataRoute } from "next";
import { getPublicCategories, getPublicProducts } from "@/lib/catalog";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const root = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [categories, products] = await Promise.all([getPublicCategories(), getPublicProducts()]);
  const staticPages = ["", "/products", "/categories", "/about", "/contact", "/wholesale", "/privacy", "/terms", "/returns"];
  const realProducts = products.filter((product) => !product.sample);
  const realCategorySlugs = new Set(realProducts.map((product) => product.categorySlug));
  return [...staticPages.map((path) => ({ url: `${root}${path}`, lastModified: new Date() })), ...categories.filter((category) => realCategorySlugs.has(category.slug)).map((category) => ({ url: `${root}/categories/${category.slug}`, lastModified: new Date() })), ...realProducts.map((product) => ({ url: `${root}/products/${product.slug}`, lastModified: new Date() }))];
}
