import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock3 } from "lucide-react";
import { getSiteContent } from "@/lib/site-content";

export async function SiteFooter() {
  const content = await getSiteContent();
  return <footer className="site-footer"><div className="container footer-grid">
    <div className="footer-brand"><Link className="brand" href="/"><Image className="brand-logo" src="/images/bhadapasal-logo.png" alt="" width={2000} height={2000}/><span className="brand-copy"><strong>प्रकाश ब्रदर्स</strong><small>भाँडा पसल</small></span></Link><p>घरका लागि चाहिने सबै भाँडाकुँडा, एउटै ठाउँमा! तपाईंको घरको आवश्यकता, हाम्रो प्राथमिकता।</p></div>
    <div><h2 className="footer-heading">छिटो लिंक</h2><nav className="footer-links"><Link href="/">होम</Link><Link href="/products">हाम्रा सामान</Link><Link href="/about">हाम्रो बारेमा</Link><Link href="/contact">सम्पर्क</Link></nav></div>
    <div><h2 className="footer-heading">जानकारी</h2><nav className="footer-links"><Link href="/privacy">गोपनीयता नीति</Link><Link href="/terms">सेवा सर्तहरू</Link><Link href="/returns">फिर्ता तथा रिफन्ड नीति</Link><Link href="/wholesale">थोक खरिद</Link></nav></div>
    <div><h2 className="footer-heading">हामी कहाँ छौँ</h2><div className="footer-contact"><span><MapPin size={15}/>लेटाङ, मोरङ, नेपाल</span>{content.phone && <span><Phone size={14}/><a href={`tel:${content.phone}`}>{content.phone}</a></span>}{content.email && <span><Mail size={14}/><a href={`mailto:${content.email}`}>{content.email}</a></span>}{content.openingHours && <span><Clock3 size={14}/>{content.openingHours}</span>}{!content.phone && !content.email && !content.openingHours && <span>फोन, इमेल र खुल्ने समयको विवरण पसलले थप्न बाँकी छ।</span>}</div></div>
  </div><div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {new Date().getFullYear()} Prakash Brother&apos;s Bhada Pasal. सर्वाधिकार सुरक्षित।</span><span>लेटाङ, मोरङ, नेपाल</span></div></div></footer>;
}
