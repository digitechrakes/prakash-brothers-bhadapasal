import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/db";
export async function GET() { if (!(await isAdmin())) return NextResponse.json({ error: "प्रवेश अनुमति छैन।" }, { status: 401 }); const db=getPrisma(); if(!db)return NextResponse.json({error:"Database जडान छैन।"},{status:503}); const enquiries=await db.wholesaleEnquiry.findMany({orderBy:{createdAt:"desc"},take:200}); return NextResponse.json({enquiries}); }
