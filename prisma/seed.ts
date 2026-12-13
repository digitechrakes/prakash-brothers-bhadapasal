import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required to seed local demo data.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const seedCategories = [
  { id: "demo-category-kitchen", slug: "kitchenware", name: "भान्छाका भाँडाकुँडा", description: "दैनिक पकाउने र खानेकुराका लागि सामग्रीहरू", sortOrder: 1 },
  { id: "demo-category-metal", slug: "taama-pittal", name: "तामा तथा पित्तलका सामग्री", description: "घरायसी र परम्परागत प्रयोगका धातु सामग्री", sortOrder: 2 },
  { id: "demo-category-household", slug: "household", name: "घरायसी भाँडाकुँडा", description: "घरका विभिन्न आवश्यकताका सामग्रीहरू", sortOrder: 3 },
  { id: "demo-category-puja", slug: "puja", name: "पूजा तथा धार्मिक सामग्री", description: "पूजा र संस्कारमा प्रयोग हुने सामग्रीहरू", sortOrder: 4 },
];
const seedProducts = [
  { id: "sample-taama-thaal", slug: "taama-thaal", name: "तामाका भाँडाकुँडाहरू", categorySlug: "taama-pittal", description: "तामाका घरायसी भाँडाकुँडाका तस्बिरहरू यहाँ राखिएका छन्। ठ्याक्कै प्रकार, मूल्य र मौज्दात पसलबाट पुष्टि हुन बाँकी छ।" },
  { id: "sample-pittal-lota", slug: "pittal-lota", name: "नमुना: पित्तलको लोटा", categorySlug: "taama-pittal", description: "सामग्री, आकार र मूल्य पसलले थपेपछि ग्राहकलाई देखाइनेछ।" },
  { id: "sample-kitchen-pot", slug: "kitchen-pot", name: "नमुना: भान्छाको भाँडा", categorySlug: "kitchenware", description: "यो विकासका लागि राखिएको नमुना सामग्री हो, वास्तविक मौज्दात होइन।" },
  { id: "sample-puja-set", slug: "puja-set", name: "नमुना: पूजा सामग्री", categorySlug: "puja", description: "उत्पादन विवरण पसलले पुष्टि गरेपछि प्रकाशित गर्न सकिन्छ।" },
];

try {
  const categoryIds = new Map<string,string>();
  for (const category of seedCategories) {
    const result = await prisma.category.upsert({ where: { slug: category.slug }, update: { name: category.name, description: category.description, sortOrder: category.sortOrder, published: true }, create: { ...category, published: true } });
    categoryIds.set(category.slug, result.id);
  }
  for (const product of seedProducts) {
    await prisma.product.upsert({ where: { id: product.id }, update: { name: product.name, description: product.description, categoryId: categoryIds.get(product.categorySlug), published: true, isSample: true }, create: { ...product, categoryId: categoryIds.get(product.categorySlug), published: true, isSample: true, pricePaisa: null } });
  }
  console.log("Development sample catalogue inserted. Replace or unpublish all sample records before launch.");
} finally {
  await prisma.$disconnect();
}
