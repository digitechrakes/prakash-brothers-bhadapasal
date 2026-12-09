import Link from "next/link";
import { redirect } from "next/navigation";
import { adminConfigReady, isAdmin } from "@/lib/admin-auth";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata = { title: "व्यवस्थापन", robots: { index: false, follow: false } };
export default async function AdminPage() {
  if (!adminConfigReady()) return <main><section className="page-hero"><div className="container"><h1>व्यवस्थापक सेटअप आवश्यक छ</h1><p>Admin पहुँच सुरक्षित राख्न वातावरण चलाउनुअघि credentials सेटअप गर्नुहोस्।</p></div></section><article className="container content-page"><div className="notice">.env.local मा ADMIN_EMAIL, ADMIN_PASSWORD_HASH र कम्तीमा ३२ अक्षरको SESSION_SECRET थप्नुहोस्। DATABASE_URL पनि जडान गरेपछि मात्र उत्पादन, अर्डर र सोधपुछ व्यवस्थापन चल्नेछ।</div><p>पासवर्ड ह्यास बनाउन README मा दिइएको script प्रयोग गर्नुहोस्।</p><Link className="button button-outline" href="/">साइटमा फर्कनुहोस्</Link></article></main>;
  if (!(await isAdmin())) redirect("/admin/login");
  return <AdminDashboard/>;
}
