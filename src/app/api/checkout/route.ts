import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { findDeliveryZone, getOrderSettings } from "@/lib/order-settings";
import { orderRequestSchema } from "@/lib/validation";
import { rateLimited, requestKey } from "@/lib/rate-limit";

function newOrderNumber() { return `PB-${new Date().toISOString().slice(2,10).replaceAll("-","")}-${randomBytes(3).toString("hex").toUpperCase()}`; }

export async function POST(request: Request) {
  if (rateLimited(`checkout:${requestKey(request)}`, 5)) return NextResponse.json({ error: "धेरै पटक प्रयास भयो। केही समयपछि फेरि प्रयास गर्नुहोस्।" }, { status: 429 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "फारामको विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = orderRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "कृपया अर्डर र ठेगानाको विवरण ठीकसँग भर्नुहोस्। नेपालका मोबाइल नम्बर मात्र स्वीकार गरिन्छ।" }, { status: 400 });
  const db = getPrisma();
  if (!db) return NextResponse.json({ error: "अर्डर सेवा अहिले सेटअप हुँदैछ। पसलले database जडान गरेपछि पुनः प्रयास गर्नुहोस्।" }, { status: 503 });

  const quantities = new Map<string, number>();
  for (const item of parsed.data.items) quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  const ids = [...quantities.keys()];
  try {
    const [records, settings] = await Promise.all([
      db.product.findMany({ where: { id: { in: ids }, published: true }, include: { inventory: true } }),
      getOrderSettings(),
    ]);
    if (records.length !== ids.length) return NextResponse.json({ error: "केही सामग्री पसलले प्रकाशित गरेको सूचीमा छैन। सूची ताजा गरेर फेरि प्रयास गर्नुहोस्।" }, { status: 409 });
    const productMap = new Map(records.map((record) => [record.id, record]));
    for (const [productId, quantity] of quantities) {
      const product = productMap.get(productId);
      if (!product) return NextResponse.json({ error: "उत्पादन उपलब्ध छैन।" }, { status: 409 });
      if (product.inventory && product.inventory.quantity < quantity) return NextResponse.json({ error: `${product.name} को मौज्दात पर्याप्त छैन।` }, { status: 409 });
    }

    const allPriced = records.every((product) => product.pricePaisa != null);
    const allStockConfirmed = records.every((product) => product.inventory != null);
    const subtotalPaisa = allPriced ? records.reduce((sum, product) => sum + product.pricePaisa! * quantities.get(product.id)!, 0) : null;
    const zone = findDeliveryZone(settings, parsed.data);
    const shippingPaisa = zone?.feePaisa ?? null;
    const taxPaisa = subtotalPaisa != null && settings.taxBasisPoints != null ? Math.round(subtotalPaisa * settings.taxBasisPoints / 10000) : 0;
    const cashOrderReady = allPriced && allStockConfirmed && subtotalPaisa != null && zone != null && settings.codEnabled;
    const totalPaisa = cashOrderReady ? subtotalPaisa + (shippingPaisa ?? 0) + taxPaisa : null;
    const status = cashOrderReady ? "PENDING" as const : "QUOTE_REQUESTED" as const;
    const orderNumber = newOrderNumber();
    const order = await db.$transaction(async (tx) => tx.order.create({
      data: {
        orderNumber, customerName: parsed.data.name, customerPhone: parsed.data.phone,
        customerEmail: parsed.data.email || null, province: parsed.data.province, district: parsed.data.district,
        municipality: parsed.data.municipality, ward: parsed.data.ward, deliveryDetails: parsed.data.details,
        notes: parsed.data.notes || null, status, paymentStatus: "UNPAID", subtotalPaisa, shippingPaisa, taxPaisa, totalPaisa,
        items: { create: [...quantities].map(([productId, quantity]) => { const product = productMap.get(productId)!; return { productId: product.id, nameSnapshot: product.name, skuSnapshot: product.sku, pricePaisa: product.pricePaisa, quantity }; }) },
        statusHistory: { create: { status, note: cashOrderReady ? "कन्फिगर गरिएको COD अर्डर प्राप्त" : "मूल्य, मौज्दात वा ढुवानी पुष्टि गर्न अर्डर अनुरोध प्राप्त" } },
      },
    }));
    return NextResponse.json({ ok: true, orderNumber: order.orderNumber, status, totalPaisa }, { status: 201 });
  } catch (error) {
    console.error("Unable to create order request", error);
    return NextResponse.json({ error: "अर्डर अनुरोध सुरक्षित गर्न सकिएन। कृपया केही समयपछि पुनः प्रयास गर्नुहोस्।" }, { status: 500 });
  }
}
