import { z } from "zod";

export const productStatusSchema = z.enum([
  "CONCEPT",
  "IN_DEVELOPMENT",
  "PROTOTYPE",
  "AVAILABLE",
]);

export const enquiryCategorySchema = z.enum([
  "GENERAL",
  "PRODUCT",
  "BUSINESS",
  "EDUCATION",
  "PARTNERSHIP",
]);

export const enquiryStatusSchema = z.enum([
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
]);

export const productFeatureSchema = z.object({
  title: z.string().trim().min(2, "Feature title is required").max(120),
  description: z
    .string()
    .trim()
    .min(5, "Feature description must be at least 5 characters")
    .max(500),
  isProposed: z.boolean().optional().default(true),
});

export const productSpecificationSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(200),
  verified: z.boolean().default(false),
});

export const productGalleryItemSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1)
    .refine(
      (val) => val.startsWith("/") || val.startsWith("https://"),
      "Image URL must be a local path or HTTPS URL"
    ),
  alt: z.string().trim().min(2).max(200),
  isConceptRender: z.boolean().optional().default(true),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2, "Product name is required").max(100),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug may contain only lowercase letters, numbers, and hyphens"
    ),
  shortDescription: z.string().trim().min(10).max(320),
  description: z.string().trim().min(20).max(4000),
  category: z.string().trim().min(2).max(80),
  status: productStatusSchema.default("CONCEPT"),
  imageUrl: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || val.startsWith("/") || val.startsWith("https://"),
      "Image URL must be a relative path or HTTPS URL"
    )
    .nullable()
    .optional(),
  gallery: z.array(productGalleryItemSchema).max(8).nullable().optional(),
  features: z.array(productFeatureSchema).max(20).optional().default([]),
  specifications: z
    .array(productSpecificationSchema)
    .max(20)
    .nullable()
    .optional(),
  intendedUsers: z.array(z.string().trim().min(2).max(200)).max(12).nullable().optional(),
  useCases: z.array(z.string().trim().min(2).max(240)).max(12).nullable().optional(),
  isPublished: z.boolean().optional().default(false),
  displayOrder: z.number().int().min(0).max(999).optional().default(0),
});

export const updateProductSchema = createProductSchema.partial();

export const createEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z
    .string()
    .trim()
    .max(24, "Phone number is too long")
    .refine(
      (val) => val === "" || /^[+\d\s()-]{7,24}$/.test(val),
      "Please enter a valid phone number"
    )
    .optional()
    .or(z.literal("")),
  category: enquiryCategorySchema,
  productSlug: z.string().trim().max(60).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(3000, "Message must be 3000 characters or fewer"),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm the privacy policy consent before submitting",
    }),
  }),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0, "Invalid submission").optional().or(z.literal("")),
});

export const updateEnquirySchema = z.object({
  status: enquiryStatusSchema,
  note: z.string().trim().max(1000).optional(),
});

export const createFaqSchema = z.object({
  question: z.string().trim().min(5, "Question is required").max(300),
  answer: z.string().trim().min(10, "Answer is required").max(3000),
  category: z.string().trim().min(2).max(60),
  displayOrder: z.number().int().min(0).max(999).optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const updateFaqSchema = createFaqSchema.partial();

export const heroContentSchema = z.object({
  badge: z.string().trim().min(2).max(120),
  title: z.string().trim().min(5).max(180),
  subtitle: z.string().trim().min(10).max(500),
  primaryCtaLabel: z.string().trim().min(2).max(60),
  secondaryCtaLabel: z.string().trim().min(2).max(60),
  visualCaption: z.string().trim().min(5).max(260),
});

export const aboutContentSchema = z.object({
  headline: z.string().trim().min(5).max(180),
  summary: z.string().trim().min(20).max(1500),
  mission: z.string().trim().min(10).max(800),
  vision: z.string().trim().min(5).max(400),
  philosophy: z.string().trim().min(10).max(1000),
  approach: z.string().trim().min(10).max(1000),
});

export const contactInfoSchema = z.object({
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(5).max(40),
  location: z.string().trim().min(2).max(160),
  hours: z.string().trim().min(2).max(160),
  responseNote: z.string().trim().min(5).max(300),
});

export const homepageHighlightsSchema = z.object({
  featuresHeadline: z.string().trim().min(5).max(180),
  featuresSubtitle: z.string().trim().min(10).max(400),
  technologyHeadline: z.string().trim().min(5).max(180),
  technologySubtitle: z.string().trim().min(10).max(400),
  ctaHeadline: z.string().trim().min(5).max(200),
  ctaSubtitle: z.string().trim().min(10).max(400),
});

export const siteContentByKeySchema = {
  hero: heroContentSchema,
  about: aboutContentSchema,
  contact_info: contactInfoSchema,
  homepage_highlights: homepageHighlightsSchema,
} as const;

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
