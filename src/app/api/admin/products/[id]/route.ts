import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";
import { productSchema } from "@/lib/validation";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = productSchema.safeParse(body); if (!parsed.success) return NextResponse.json({ error: "उत्पादनका विवरण जाँच्नुहोस्।" }, { status: 400 });
  const { id } = await params; const { categorySlug, categoryName, stock, ...data } = parsed.data;
  try {
    const product = await db.$transaction(async (tx) => {
      const category = await tx.category.upsert({ where: { slug: categorySlug }, update: { name: categoryName }, create: { name: categoryName, slug: categorySlug, published: true } });
      const updated = await tx.product.update({ where: { id }, data: { ...data, sku: data.sku || null, description: data.description || null, categoryId: category.id } });
      await tx.inventory.upsert({ where: { productId: id }, update: { quantity: stock }, create: { productId: id, quantity: stock } });
      return updated;
    });
    return NextResponse.json({ product });
  } catch (error) { console.error("Unable to update product", error); return NextResponse.json({ error: "उत्पादन अद्यावधिक भएन।" }, { status: 404 }); }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  const { id } = await params;
  try { await db.product.update({ where: { id }, data: { published: false } }); return NextResponse.json({ ok: true }); }
  catch { return NextResponse.json({ error: "उत्पादन भेटिएन।" }, { status: 404 }); }
}
