import type { Metadata } from "next";
import Link from "next/link";
import { WishlistView } from "@/components/wishlist-view";
import { getPublicProducts } from "@/lib/catalog";
export const metadata: Metadata = { title: "मनपर्ने सामान", alternates: { canonical: "/wishlist" } };
export default async function WishlistPage() { const products=await getPublicProducts(); return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>मनपर्ने सामान</span></div><h1>मनपर्ने सामान</h1><p>पछि हेर्नका लागि बचत गर्नुभएका सामग्रीहरू।</p></div></section><section className="container" style={{paddingBlock:"35px 75px"}}><WishlistView products={products}/></section></main>; }
