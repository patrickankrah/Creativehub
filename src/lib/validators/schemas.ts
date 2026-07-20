import { z } from 'zod';

// ─── Auth Schemas ────────────────────────────────────────

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  role: z.enum(['CONSUMER', 'CREATIVE']),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// ─── Creative Profile Schema ─────────────────────────────

export const creativeProfileSchema = z.object({
  displayName: z.string().min(2).max(50),
  slug: z.string().min(3).max(50).regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens'),
  tagline: z.string().max(120).optional(),
  about: z.string().max(2000).optional(),
  category: z.string(),
  subcategories: z.array(z.string()).max(5).optional(),
  skills: z.array(z.string()).max(20).optional(),
  location: z.string().max(100).optional(),
  website: z.string().url().optional().or(z.literal('')),
  socialLinks: z.object({
    twitter: z.string().optional(),
    instagram: z.string().optional(),
    linkedin: z.string().optional(),
    behance: z.string().optional(),
    dribbble: z.string().optional(),
    github: z.string().optional(),
    youtube: z.string().optional(),
    tiktok: z.string().optional(),
  }).optional(),
  hourlyRate: z.number().min(0).optional(),
  currency: z.string().default('GHS'),
  availableForHire: z.boolean().default(true),
});

// ─── Post Schema ─────────────────────────────────────────

export const createPostSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(5000).optional(),
  category: z.string(),
  tags: z.array(z.string()).max(10).optional(),
  visibility: z.enum(['PUBLIC', 'PRIVATE', 'FOLLOWERS_ONLY', 'PAID']).default('PUBLIC'),
  media: z.array(z.object({
    url: z.string().url(),
    publicId: z.string().optional(),
    type: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    order: z.number(),
  })).min(1, 'At least one media item is required'),
});

// ─── Product Schema ──────────────────────────────────────

export const createProductSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(20).max(10000),
  shortDesc: z.string().max(300).optional(),
  type: z.enum(['DIGITAL', 'PHYSICAL', 'SERVICE']),
  price: z.number().min(0),
  comparePrice: z.number().min(0).optional(),
  currency: z.string().default('GHS'),
  category: z.string(),
  tags: z.array(z.string()).max(15).optional(),
  images: z.array(z.object({ url: z.string().url(), alt: z.string().optional() })).min(1),
  files: z.array(z.object({ url: z.string(), name: z.string(), size: z.number() })).optional(),
  stock: z.number().int().min(0).optional(),
  isFree: z.boolean().default(false),
});

// ─── Booking Schema ──────────────────────────────────────

export const createBookingSchema = z.object({
  serviceId: z.string(),
  date: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  notes: z.string().max(1000).optional(),
  paymentMethod: z.enum(['STRIPE', 'PAYSTACK', 'MTN_MOMO', 'TELECEL_CASH', 'AIRTELTIGO_CASH']),
});

// ─── Message Schema ──────────────────────────────────────

export const sendMessageSchema = z.object({
  receiverId: z.string(),
  content: z.string().min(1).max(5000),
  attachments: z.array(z.object({
    url: z.string(),
    name: z.string(),
    type: z.string(),
    size: z.number(),
  })).optional(),
});

// ─── Review Schema ───────────────────────────────────────

export const createReviewSchema = z.object({
  targetId: z.string(),
  productId: z.string().optional(),
  rating: z.number().int().min(1).max(5),
  title: z.string().max(200).optional(),
  content: z.string().min(10).max(2000),
});

// ─── Report Schema ───────────────────────────────────────

export const createReportSchema = z.object({
  contentType: z.string(),
  contentId: z.string(),
  reason: z.enum(['SPAM', 'INAPPROPRIATE', 'COPYRIGHT', 'HARASSMENT', 'FRAUD', 'OTHER']),
  description: z.string().max(1000).optional(),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreativeProfileInput = z.infer<typeof creativeProfileSchema>;
export type CreatePostInput = z.infer<typeof createPostSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
