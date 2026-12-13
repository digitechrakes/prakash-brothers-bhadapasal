export type Product = {
  id: string;
  slug: string;
  sku: string | null;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  pricePaisa: number | null;
  stock: number | null;
  sample: boolean;
  art: "plate" | "pot" | "puja" | "pan";
  images?: string[];
};

export const copperUtensilImages = [
  "/copper/COPPER-UTENSILS-1.webp",
  "/copper/copper-utensils-2.avif",
  "/copper/copper-utensils-3.jpg",
  "/copper/copper-thaal.jpg",
  "/copper/Copper-Handi.webp",
];

// Intentionally marked development samples: no prices, stock, or specifications are fabricated.
export const products: Product[] = [
  { id: "sample-taama-thaal", slug: "taama-thaal", sku:null, name: "तामाका भाँडाकुँडाहरू", category: "तामा तथा पित्तल", categorySlug: "taama-pittal", description: "तामाका घरायसी भाँडाकुँडाका तस्बिरहरू यहाँ राखिएका छन्। ठ्याक्कै प्रकार, मूल्य र मौज्दात पसलबाट पुष्टि हुन बाँकी छ।", pricePaisa: null, stock: null, sample: true, art: "plate", images: copperUtensilImages },
  { id: "sample-pittal-lota", slug: "pittal-lota", sku:null, name: "नमुना: पित्तलको लोटा", category: "तामा तथा पित्तल", categorySlug: "taama-pittal", description: "सामग्री, आकार र मूल्य पसलले थपेपछि ग्राहकलाई देखाइनेछ।", pricePaisa: null, stock: null, sample: true, art: "pot" },
  { id: "sample-kitchen-pot", slug: "kitchen-pot", sku:null, name: "नमुना: भान्छाको भाँडा", category: "भान्छाका भाँडाकुँडा", categorySlug: "kitchenware", description: "यो विकासका लागि राखिएको नमुना सामग्री हो, वास्तविक मौज्दात होइन।", pricePaisa: null, stock: null, sample: true, art: "pan" },
  { id: "sample-puja-set", slug: "puja-set", sku:null, name: "नमुना: पूजा सामग्री", category: "पूजा तथा धार्मिक सामग्री", categorySlug: "puja", description: "उत्पादन विवरण पसलले पुष्टि गरेपछि प्रकाशित गर्न सकिन्छ।", pricePaisa: null, stock: null, sample: true, art: "puja" },
];

export const categories = [
  { slug: "kitchenware", name: "भान्छाका भाँडाकुँडा", description: "दैनिक पकाउने र खानेकुराका लागि सामग्रीहरू", art: "pan" as const },
  { slug: "taama-pittal", name: "तामा तथा पित्तलका सामग्री", description: "घरायसी र परम्परागत प्रयोगका धातु सामग्री", art: "plate" as const },
  { slug: "household", name: "घरायसी भाँडाकुँडा", description: "घरका विभिन्न आवश्यकताका सामग्रीहरू", art: "pot" as const },
  { slug: "puja", name: "पूजा तथा धार्मिक सामग्री", description: "पूजा र संस्कारमा प्रयोग हुने सामग्रीहरू", art: "puja" as const },
];

export const faqs = [
  ["प्रकाश ब्रदर्स भाँडा पसलमा कस्ता सामानहरू पाइन्छन्?", "हामी घरायसी भाँडाकुँडा, भान्छाका सामग्री, तामा–पित्तलका सामान तथा पूजा सामग्रीको संग्रह प्रस्तुत गर्छौं। उपलब्ध सामान पसलसँग पुष्टि गर्नुहोस्।"],
  ["के यहाँ दैनिक प्रयोगका भाँडाकुँडा उपलब्ध छन्?", "दैनिक प्रयोगका सामानबारे हालको मौज्दात र विवरणका लागि पसलसँग सम्पर्क गर्नुहोस्।"],
  ["तामा तथा पित्तलका सामग्रीहरू पनि पाइन्छन्?", "तामा तथा पित्तलका सामग्री हाम्रो व्यवसायको मुख्य श्रेणीमध्ये एक हो। उत्पादनको उपलब्धता पुष्टि गरेर मात्र अर्डर गर्नुहोस्।"],
  ["के थोकमा सामान खरिद गर्न सकिन्छ?", "थोक खरिदबारे आवश्यक सामान र परिमाणसहितको जिज्ञासा फाराम पठाउनुहोस्। पसलले तपाईंलाई सम्पर्क गर्नेछ।"],
  ["सामानको मूल्य कसरी थाहा पाउन सकिन्छ?", "मूल्यहरू पसलले पुष्टि नगरेसम्म वेबसाइटमा देखाइँदैन। उत्पादनको पृष्ठबाट मूल्य सोध्न सक्नुहुन्छ।"],
  ["के अनलाइनबाट सामान अर्डर गर्न सकिन्छ?", "अनलाइन सूचीमा सामान थपेर अर्डर अनुरोध गर्न सकिन्छ। मूल्य, मौज्दात, ढुवानी र भुक्तानी पसलबाट पुष्टि भएपछि मात्र अर्डर निश्चित हुन्छ।"],
  ["सामान डेलिभरी तथा अर्डरसम्बन्धी जानकारी कहाँ पाउन सकिन्छ?", "डेलिभरी क्षेत्र र शुल्क पसलले पुष्टि गर्न बाँकी छ। अर्डर अघि पसलसँग विवरण सोध्नुहोस्।"],
] as const;

export function formatNpr(paisa: number | null | undefined) {
  if (paisa == null) return "मूल्य सोध्नुहोस्";
  return `रु. ${new Intl.NumberFormat("ne-NP", { maximumFractionDigits: 0 }).format(paisa / 100)}`;
}
