import { NextResponse } from "next/server";
import { z } from "zod";
import { adminConfigReady, setAdminSession, verifyAdminPassword } from "@/lib/admin-auth";
import { rateLimited, requestKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (rateLimited(`admin-login:${requestKey(request)}`, 6, 15 * 60 * 1000)) return NextResponse.json({ error: "धेरै पटक प्रयास भयो। १५ मिनेटपछि पुनः प्रयास गर्नुहोस्।" }, { status: 429 });
  if (!adminConfigReady()) return NextResponse.json({ error: "Admin पहुँच सक्षम छैन। .env मा ADMIN_EMAIL, ADMIN_PASSWORD_HASH र ३२ वा बढी अक्षरको SESSION_SECRET सेट गर्नुहोस्।" }, { status: 503 });
  const schema = z.object({ email: z.string().email().max(254), password: z.string().min(1).max(200) }).strict();
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "लगइन विवरण बुझिएन।" }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success || parsed.data.email.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase() || !verifyAdminPassword(parsed.data.password)) return NextResponse.json({ error: "इमेल वा पासवर्ड मिलेन।" }, { status: 401 });
  await setAdminSession(parsed.data.email.toLowerCase());
  return NextResponse.json({ ok: true });
}
