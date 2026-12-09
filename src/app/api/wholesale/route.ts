import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { wholesaleSchema } from "@/lib/validation";
import { rateLimited, requestKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (rateLimited(`wholesale:${requestKey(request)}`, 4)) return NextResponse.json({ error: "धेरै पटक प्रयास भयो। केही समयपछि फेरि प्रयास गर्नुहोस्।" }, { status: 429 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "फारामको विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = wholesaleSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "कृपया सबै विवरण ठीकसँग भर्नुहोस्। नेपालका मोबाइल नम्बर मात्र स्वीकार गरिन्छ।" }, { status: 400 });
  const db = getPrisma();
  if (!db) return NextResponse.json({ error: "सोधपुछ सेवा अहिले सेटअप हुँदैछ। पसलले database जडान गरेपछि पुनः प्रयास गर्नुहोस्।" }, { status: 503 });
  try {
    await db.wholesaleEnquiry.create({ data: { ...parsed.data, businessName: parsed.data.businessName || null, message: parsed.data.message || null } });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Unable to save wholesale enquiry", error);
    return NextResponse.json({ error: "सोधपुछ सुरक्षित गर्न सकिएन। कृपया केही समयपछि पुनः प्रयास गर्नुहोस्।" }, { status: 500 });
  }
}
