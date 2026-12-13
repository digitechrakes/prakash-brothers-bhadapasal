import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { formatNpr } from "@/lib/products";
import { getPublicProduct } from "@/lib/catalog";
import { ProductArt } from "@/components/product-art";
import { ProductGallery } from "@/components/product-gallery";
import { ProductActions } from "@/components/product-actions";
import { safeJsonLd } from "@/lib/json-ld";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const product = await getPublicProduct(slug);
  return product ? { title: product.name, description: product.description, alternates: { canonical: `/products/${product.slug}` }, robots: product.sample ? { index: false, follow: false } : undefined } : {};
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const product = await getPublicProduct(slug); if (!product) notFound();
  const productSchema = !product.sample ? { "@context":"https://schema.org", "@type":"Product", name:product.name, description:product.description, category:product.category, sku:product.sku??undefined, offers:product.pricePaisa!=null?{"@type":"Offer",priceCurrency:"NPR",price:(product.pricePaisa/100).toFixed(2),availability:product.stock==null?undefined:product.stock>0?"https://schema.org/InStock":"https://schema.org/OutOfStock",url:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/products/${product.slug}`}:undefined } : null;
  const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"होम",item:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/`},{"@type":"ListItem",position:2,name:"हाम्रा सामान",item:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/products`},{"@type":"ListItem",position:3,name:product.name}]};
  return <main>{productSchema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(productSchema)}}/>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(breadcrumbSchema)}}/><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">होम</Link><span>›</span><Link href="/products">हाम्रा सामान</Link><span>›</span><span>{product.name}</span></div></div></section><div className="container detail-layout"><div className="detail-art">{product.images?.length ? <ProductGallery images={product.images} alt={product.name}/> : <ProductArt art={product.art}/>}</div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p>{product.description}</p><div className="detail-price">{formatNpr(product.pricePaisa)}</div>{product.sample && <div className="detail-note">यो विकासका लागि राखिएको नमुना सामग्री हो। वास्तविक उत्पादन विवरण, मूल्य र मौज्दात पसलले पुष्टि गरेपछि मात्र देखाइनेछ।</div>}<ProductActions product={product}/><div className="detail-meta"><span>उपलब्धता: {product.stock == null ? "पुष्टि हुन बाँकी" : product.stock > 0 ? "उपलब्ध" : "मौज्दात छैन"}</span><span>SKU: {product.sku??"पसलले थप्न बाँकी"}</span><span>श्रेणी: {product.category}</span></div><p style={{fontSize:12}}><MessageCircle size={14} style={{verticalAlign:"middle",marginRight:6}}/>उत्पादनबारे सोधपुछ गर्न <Link href="/contact" className="text-link">सम्पर्क पृष्ठ हेर्नुहोस्</Link></p><Link href="/products" className="text-link"><ArrowLeft size={14}/> सबै सामानमा फर्कनुहोस्</Link></div></div></main>;
}
