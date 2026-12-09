import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";

const schema = z.object({ status: z.enum(["QUOTE_REQUESTED","PENDING","CONFIRMED","PROCESSING","SHIPPED","DELIVERED","CANCELLED"]), note: z.string().max(500).optional() }).strict();

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = schema.safeParse(body); if (!parsed.success) return NextResponse.json({ error: "स्थिति जाँच्नुहोस्।" }, { status: 400 });
  const { id } = await params;
  try {
    const order = await db.$transaction(async (tx) => {
      const current = await tx.order.findUnique({ where: { id }, include: { items: true } });
      if (!current) throw new Error("NOT_FOUND");
      if (["CANCELLED","DELIVERED","REFUNDED"].includes(current.status) && current.status !== parsed.data.status) throw new Error("FINAL_STATUS");
      if (current.status === parsed.data.status) return current;
      if (parsed.data.status === "CONFIRMED" && ["QUOTE_REQUESTED","PENDING"].includes(current.status)) {
        for (const item of current.items) {
          const changed = await tx.inventory.updateMany({ where: { productId: item.productId, quantity: { gte: item.quantity } }, data: { quantity: { decrement: item.quantity } } });
          if (changed.count !== 1) throw new Error("INSUFFICIENT_STOCK");
        }
      }
      if (parsed.data.status === "CANCELLED" && ["CONFIRMED","PROCESSING"].includes(current.status)) {
        for (const item of current.items) await tx.inventory.updateMany({ where: { productId: item.productId }, data: { quantity: { increment: item.quantity } } });
      }
      const updated = await tx.order.update({ where: { id }, data: { status: parsed.data.status } });
      await tx.orderStatusHistory.create({ data: { orderId: id, status: parsed.data.status, note: parsed.data.note || null } });
      return updated;
    });
    return NextResponse.json({ order });
  } catch (error) {
    if (error instanceof Error && error.message === "NOT_FOUND") return NextResponse.json({ error: "अर्डर भेटिएन।" }, { status: 404 });
    if (error instanceof Error && error.message === "INSUFFICIENT_STOCK") return NextResponse.json({ error: "मौज्दात पुष्टि हुन सकेन। पुष्टि भएको संख्या अद्यावधिक गरी फेरि प्रयास गर्नुहोस्।" }, { status: 409 });
    if (error instanceof Error && error.message === "FINAL_STATUS") return NextResponse.json({ error: "अन्तिम अवस्थामा पुगेको अर्डरको स्थिति फेरबदल गर्न मिल्दैन।" }, { status: 409 });
    console.error("Unable to update order status", error);
    return NextResponse.json({ error: "अर्डर स्थिति अद्यावधिक भएन।" }, { status: 500 });
  }
}
