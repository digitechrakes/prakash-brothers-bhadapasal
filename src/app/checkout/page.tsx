import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
export const metadata: Metadata = { title: "अर्डर अनुरोध", alternates: { canonical: "/checkout" } };
export default function CheckoutPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><Link href="/cart">किनमेल सूची</Link><span>›</span><span>अर्डर अनुरोध</span></div><h1>अर्डर अनुरोध</h1><p>मूल्य, मौज्दात र ढुवानी पसलले पुष्टि गरेपछि तपाईंको अर्डर निश्चित हुनेछ।</p></div></section><div className="container"><CheckoutForm/></div></main>; }
