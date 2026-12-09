import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";
import { productSchema } from "@/lib/validation";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  const products = await db.product.findMany({ include: { category: true, inventory: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ products: products.map((item) => ({ ...item, pricePaisa: item.pricePaisa, stock: item.inventory?.quantity ?? null })) });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "उत्पादनका विवरण जाँच्नुहोस्।" }, { status: 400 });
  const { categorySlug, categoryName, stock, ...data } = parsed.data;
  try {
    const product = await db.$transaction(async (tx) => {
      const category = await tx.category.upsert({ where: { slug: categorySlug }, update: { name: categoryName }, create: { name: categoryName, slug: categorySlug, published: true } });
      return tx.product.create({ data: { ...data, sku: data.sku || null, description: data.description || null, categoryId: category.id, inventory: { create: { quantity: stock } } } });
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) { console.error("Unable to create product", error); return NextResponse.json({ error: "उत्पादन सुरक्षित भएन। SKU वा URL पहिले नै प्रयोग भएको हुन सक्छ।" }, { status: 409 }); }
}
