import type { Metadata } from "next";
import Link from "next/link";
import { CartView } from "@/components/cart-view";
export const metadata: Metadata = { title: "किनमेल सूची", alternates: { canonical: "/cart" } };
export default function CartPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>किनमेल सूची</span></div><h1>तपाईंको किनमेल सूची</h1><p>मूल्य र उपलब्धता पसलले पुष्टि गरेपछि अर्डर निश्चित हुनेछ।</p></div></section><div className="container"><CartView/></div></main>; }
