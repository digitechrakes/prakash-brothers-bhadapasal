import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";
import { defaultOrderSettings } from "@/lib/order-settings";

const settingsSchema = z.object({
  codEnabled: z.boolean(),
  taxBasisPoints: z.number().int().min(0).max(10000).nullable(),
  deliveryZones: z.array(z.object({ province:z.string().trim().min(2).max(80), district:z.string().trim().min(2).max(80), municipality:z.string().trim().min(2).max(100), feePaisa:z.number().int().nonnegative(), enabled:z.boolean() }).strict()).max(250),
}).strict();

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db = getPrisma(); if (!db) return NextResponse.json({ settings: defaultOrderSettings });
  try { const row=await db.siteSetting.findUnique({where:{key:"order-settings"}}); return NextResponse.json({settings:row?.value??defaultOrderSettings}); }
  catch { return NextResponse.json({settings:defaultOrderSettings}); }
}

export async function PUT(request:Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 });
  const db=getPrisma();if(!db)return NextResponse.json({error:"Database जडान छैन।"},{status:503});
  let body:unknown;try{body=await request.json()}catch{return NextResponse.json({error:"विवरण बुझिएन।"},{status:400})}
  const parsed=settingsSchema.safeParse(body);if(!parsed.success)return NextResponse.json({error:"ढुवानी, COD वा करको विवरण जाँच्नुहोस्।"},{status:400});
  try{await db.siteSetting.upsert({where:{key:"order-settings"},update:{value:parsed.data},create:{key:"order-settings",value:parsed.data}});return NextResponse.json({ok:true})}
  catch(error){console.error("Unable to save order settings",error);return NextResponse.json({error:"अर्डर सेटिङ सुरक्षित भएन।"},{status:500})}
}
