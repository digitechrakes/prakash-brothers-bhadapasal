import { z } from "zod";

const nepalPhone = /^(?:\+?977[- ]?)?9[6-9]\d{8}$/;

export const wholesaleSchema = z.object({
  name: z.string().trim().min(2).max(100),
  businessName: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().regex(nepalPhone),
  productType: z.string().trim().min(2).max(200),
  quantity: z.string().trim().min(1).max(100),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
}).strict();

export const orderRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(nepalPhone),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  province: z.string().trim().min(2).max(80),
  district: z.string().trim().min(2).max(80),
  municipality: z.string().trim().min(2).max(100),
  ward: z.coerce.number().int().min(1).max(35),
  details: z.string().trim().min(5).max(400),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z.array(z.object({ productId: z.string().min(1), quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50),
}).strict();

export const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  sku: z.string().trim().max(80).optional().or(z.literal("")),
  description: z.string().trim().max(3000).optional().or(z.literal("")),
  categorySlug: z.string().trim().min(1).max(100),
  categoryName: z.string().trim().min(1).max(100),
  pricePaisa: z.number().int().positive().nullable(),
  stock: z.number().int().nonnegative(),
  published: z.boolean(),
}).strict();
