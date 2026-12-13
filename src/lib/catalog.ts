import { categories as demoCategories, products as demoProducts, type Product } from "@/lib/products";
import { getPrisma } from "@/lib/db";

const artFor = (slug: string): Product["art"] => slug.includes("puja") ? "puja" : slug.includes("taama") || slug.includes("pittal") ? "plate" : slug.includes("kitchen") ? "pan" : "pot";

export async function getPublicProducts(): Promise<Product[]> {
  const db = getPrisma(); if (!db) return demoProducts;
  try {
    const records = await db.product.findMany({ where: { published: true }, include: { category: true, inventory: true }, orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });
    if (!records.length) return demoProducts;
    return records.map((record) => {
      const sampleContent = record.isSample ? demoProducts.find((product) => product.slug === record.slug) : undefined;
      return {
        id: record.id,
        slug: record.slug,
        sku: record.sku,
        name: sampleContent?.name ?? record.name,
        category: record.category?.name ?? "घरायसी सामग्री",
        categorySlug: record.category?.slug ?? "household",
        description: sampleContent?.description ?? record.description ?? "विवरण पसलले थप्न बाँकी छ।",
        pricePaisa: record.pricePaisa,
        stock: record.inventory?.quantity ?? null,
        sample: record.isSample,
        art: artFor(record.category?.slug ?? ""),
        images: sampleContent?.images,
      };
    });
  } catch { return demoProducts; }
}

export async function getPublicCategories() {
  const db = getPrisma(); if (!db) return demoCategories;
  try {
    const records = await db.category.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
    return records.length ? records.map((record) => ({ slug: record.slug, name: record.name, description: record.description ?? "विवरण पसलले थप्न बाँकी छ।", art: artFor(record.slug) })) : demoCategories;
  } catch { return demoCategories; }
}

export async function getPublicProduct(slug: string) { return (await getPublicProducts()).find((product) => product.slug === slug); }
