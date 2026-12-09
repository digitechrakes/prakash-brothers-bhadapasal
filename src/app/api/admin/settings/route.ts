import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";
import { getSiteContent } from "@/lib/site-content";

const contentSchema = z.object({
  heroHeading: z.string().trim().min(5).max(180),
  heroMessage: z.string().trim().min(5).max(500),
  phone: z.string().trim().max(30),
  email: z.union([z.string().email().max(254), z.literal("")]),
  openingHours: z.string().trim().max(160),
  faqs: z.array(z.tuple([z.string().trim().min(4).max(200), z.string().trim().min(4).max(700)])).min(1).max(20),
}).strict();

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  return NextResponse.json({ content: await getSiteContent() });
}
export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ error: "Database जडान छैन।" }, { status: 503 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = contentSchema.safeParse(body); if (!parsed.success) return NextResponse.json({ error: "पृष्ठको विवरण जाँच्नुहोस्।" }, { status: 400 });
  try {
    await db.siteSetting.upsert({ where: { key: "site-content" }, update: { value: parsed.data }, create: { key: "site-content", value: parsed.data } });
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("Unable to save site content", error); return NextResponse.json({ error: "वेबसाइटको विवरण सुरक्षित भएन।" }, { status: 500 }); }
}
