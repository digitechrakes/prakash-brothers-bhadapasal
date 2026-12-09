import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StoreProvider } from "@/components/store-provider";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  alternates: { canonical: "/" },
  title: { default: "प्रकाश ब्रदर्स भाँडा पसल | घरायसी भाँडाकुँडा", template: "%s | प्रकाश ब्रदर्स भाँडा पसल" },
  description: "प्रकाश ब्रदर्स भाँडा पसल, लेटाङ मोरङमा घरायसी भाँडाकुँडा, भान्छाका सामग्री, तामा–पित्तलका सामान तथा पूजा सामग्रीहरू खोज्नुहोस्।",
  openGraph: { type: "website", locale: "ne_NP", siteName: "प्रकाश ब्रदर्स भाँडा पसल", title: "प्रकाश ब्रदर्स भाँडा पसल", description: "घरका लागि चाहिने सबै भाँडाकुँडा, एउटै ठाउँमा!", images: [{ url: "/og.svg", width: 1200, height: 630, alt: "प्रकाश ब्रदर्स भाँडा पसल" }] },
  twitter: { card: "summary_large_image", title: "प्रकाश ब्रदर्स भाँडा पसल", description: "घरका लागि चाहिने सबै भाँडाकुँडा, एउटै ठाउँमा!", images: ["/og.svg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/images/bhadapasal-logo.png" },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ne"><body><StoreProvider><SiteHeader />{children}<SiteFooter /></StoreProvider></body></html>;
}
