import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, CookingPot, Gift, House, PackageCheck, ShieldCheck, Sparkles, Store, type LucideIcon } from "lucide-react";
import { ProductArt } from "@/components/product-art";
import { ProductCard } from "@/components/product-card";
import { FAQ } from "@/components/faq";
import { getPublicCategories, getPublicProducts } from "@/lib/catalog";
import { getSiteContent } from "@/lib/site-content";
import { safeJsonLd } from "@/lib/json-ld";

const benefits: [LucideIcon,string,string][] = [
  [Store, "विविध सामानको संग्रह", "घरायसी आवश्यकताका लागि विभिन्न प्रकारका भाँडाकुँडा एउटै ठाउँमा।"],
  [Sparkles, "परम्परा र आधुनिकताको संयोजन", "परम्परागत सामग्रीसँगै आधुनिक भान्छाका सामानहरूको संग्रह।"],
  [Check, "आवश्यकताअनुसार छनोट", "आफ्नो प्रयोग, आवश्यकता र बजेटअनुसार सामान छान्न सजिलो।"],
  [PackageCheck, "खुद्रा तथा थोक सुविधा", "व्यक्तिगत ग्राहकदेखि व्यवसायिक खरिदकर्तासम्मका लागि सेवा।"],
  [ShieldCheck, "सहज किनमेल अनुभव", "सामान खोज्न, विवरण हेर्न र अर्डर अनुरोध गर्न सजिलो प्रक्रिया।"],
];
const occasions: [LucideIcon,string,string,string][] = [[House,"नयाँ घरका लागि","घरायसी भाँडाकुँडा","/categories/household"],[Gift,"विवाह तथा उपहारका लागि","तामा तथा पित्तल","/categories/taama-pittal"],[Sparkles,"चाडपर्व तथा पूजाका लागि","पूजा सामग्री","/categories/puja"],[CookingPot,"दैनिक घरायसी आवश्यकताका लागि","भान्छाका सामग्री","/categories/kitchenware"]];

export default async function HomePage() {
  const content = await getSiteContent();
  const [categories, products] = await Promise.all([getPublicCategories(), getPublicProducts()]);
  const localBusiness = { "@context": "https://schema.org", "@type": "LocalBusiness", name: "Prakash Brother's Bhada Pasal", alternateName: "प्रकाश ब्रदर्स भाँडा पसल", address: { "@type": "PostalAddress", addressLocality: "Letang", addressRegion: "Morang", addressCountry: "NP" }, description: "घरायसी भाँडाकुँडा, भान्छाका सामग्री, तामा–पित्तलका सामान तथा पूजा सामग्री।" };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(localBusiness) }} />
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow">लेटाङ, मोरङ · खुद्रा तथा थोक</span><h1>{content.heroHeading}</h1><p>{content.heroMessage}</p><div className="hero-actions"><Link className="button button-primary" href="/products">अहिले नै किनमेल गर्नुहोस् <ArrowRight size={16}/></Link><Link className="button button-outline" href="/categories">हाम्रा सामान हेर्नुहोस्</Link></div><div className="trust-list"><span><Check size={14}/> घरायसी सामानको विविध संग्रह</span><span><Check size={14}/> आधुनिक तथा परम्परागत सामग्री</span><span><Check size={14}/> खुद्रा तथा थोक बिक्री</span></div></div>
      <div className="hero-art"><div className="hero-product-image"><Image src="/products/tama-bhada-one.png" alt="तामाका भाँडाकुँडाको संग्रह" width={693} height={468} sizes="(max-width: 760px) 100vw, 45vw" preload/></div></div></div></section>

    <section className="category-section"><div className="container"><div className="section-heading"><span className="eyebrow">आफ्नो आवश्यकता छान्नुहोस्</span><h2>हाम्रा सामानका मुख्य श्रेणीहरू</h2><p>तपाईंको आवश्यकता अनुसार सामान सजिलै खोज्नुहोस्।</p></div><div className="category-grid">{categories.map((category) => <Link className="category-card" href={`/categories/${category.slug}`} key={category.slug}><div className="category-art"><ProductArt art={category.art}/></div><div className="category-body"><h3>{category.name}</h3><p>{category.description}</p><span className="text-link">सामान हेर्नुहोस् <ArrowRight size={14}/></span></div></Link>)}</div></div></section>

    <section className="featured-section" style={{background:"#fbf9f4"}}><div className="container"><div className="section-heading"><span className="eyebrow">हाम्रो संग्रह</span><h2>हाम्रा लोकप्रिय सामानहरू</h2><p>दैनिक प्रयोग र विशेष अवसरका लागि उपयोगी सामग्रीहरू हेर्नुहोस्। वास्तविक मूल्य तथा मौज्दात पसलले पुष्टि गर्न बाँकी छ।</p></div><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product}/>)}</div><div className="product-footer-cta"><Link className="button button-outline" href="/products">सबै सामान हेर्नुहोस् <ArrowRight size={15}/></Link></div></div></section>

    <section className="benefits-section"><div className="container"><div className="section-heading"><span className="eyebrow">हामीलाई चिनौं</span><h2>किन रोज्ने प्रकाश ब्रदर्स भाँडा पसल?</h2><p>तपाईंको घरको आवश्यकता, हाम्रो प्राथमिकता।</p></div><div className="benefit-grid">{benefits.map(([Icon,title,description]) => <article className="benefit" key={title}><div className="benefit-icon"><Icon size={18}/></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

    <section className="brass-section"><div className="container brass-grid"><div className="brass-visual"><ProductArt art="plate"/></div><div className="brass-copy"><span className="eyebrow">परम्परा र घरायसी प्रयोग</span><h2>तामा तथा पित्तलका परम्परागत सामग्री</h2><p>नेपाली परम्परा, संस्कार र घरायसी प्रयोगसँग जोडिएका तामा तथा पित्तलका सामग्रीहरू एकै ठाउँमा हेर्नुहोस्। छनोट गर्नुअघि यी पक्षबारे पसलसँग जानकारी लिन सक्नुहुन्छ।</p><ul className="consider-list">{["सामग्रीको बनावट","तौल तथा मोटाइ","आकार तथा क्षमता","फिनिसिङ","प्रयोग","सरसफाइ"].map((text)=><li key={text}><Check size={14}/>{text}</li>)}</ul><Link className="button button-gold" href="/categories/taama-pittal">तामा–पित्तलका सामान हेर्नुहोस् <ArrowRight size={15}/></Link></div></div></section>

    <section className="occasions-section"><div className="container"><div className="section-heading"><span className="eyebrow">घरका हरेक पलका लागि</span><h2>हरेक अवसरका लागि आवश्यक सामग्री</h2><p>आफ्नो आवश्यकता अनुसार श्रेणीबाट सामानहरू हेर्नुहोस्।</p></div><div className="occasions-grid">{occasions.map(([Icon,title,category,href])=><Link className="occasion-card" href={href} key={title}><Icon className="occasion-icon" size={23}/><strong>{title}</strong><span>{category} <ArrowRight size={12}/></span></Link>)}</div></div></section>

    <section className="wholesale-band"><div className="container wholesale-inner"><div><span className="eyebrow">व्यापारी तथा व्यवसायका लागि</span><h2>थोकमा सामान खरिद गर्न चाहनुहुन्छ?</h2><p>व्यापारी, पसल सञ्चालक तथा ठूलो परिमाणमा सामान खरिद गर्न चाहने ग्राहकहरूका लागि हामीलाई सम्पर्क गर्नुहोस्।</p></div><Link className="button button-primary" href="/wholesale">थोक खरिदका लागि सम्पर्क गर्नुहोस् <ArrowRight size={15}/></Link></div></section>

    <section className="faq-section"><div className="container"><div className="section-heading"><span className="eyebrow">सहयोग र जानकारी</span><h2>तपाईंका केही जिज्ञासाहरू</h2><p>मूल्य, मौज्दात र अर्डरका विवरण पसलसँग पुष्टि गरेर अघि बढ्नुहोस्।</p></div><FAQ items={content.faqs}/></div></section>
    <section className="final-cta"><div className="container"><h2>आफ्नो घरका लागि आवश्यक सामान आजै खोज्नुहोस्!</h2><p>भान्छादेखि पूजासम्म, घरायसी आवश्यकताका लागि प्रकाश ब्रदर्स भाँडा पसलसँग जोडिनुहोस्।</p><Link className="button button-light" href="/products">अहिले नै सामान हेर्नुहोस् <ArrowRight size={15}/></Link></div></section>
  </main>;
}
