import type { Metadata } from "next";
import Link from "next/link";
import { WholesaleForm } from "@/components/wholesale-form";
export const metadata: Metadata = { title: "थोक खरिदका लागि सोधपुछ", description: "थोक खरिदका लागि सामान र परिमाणसहित सोधपुछ पठाउनुहोस्।", alternates: { canonical: "/wholesale" } };
export default function WholesalePage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><span>थोक खरिद</span></div><h1>थोकमा सामान खरिद गर्न चाहनुहुन्छ?</h1><p>व्यापारी, पसल सञ्चालक तथा ठूलो परिमाणमा सामान खरिद गर्न चाहने ग्राहकहरूका लागि सोधपुछ पठाउनुहोस्।</p></div></section><WholesaleForm/></main>; }
