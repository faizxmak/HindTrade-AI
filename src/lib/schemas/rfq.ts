import { z } from "zod";

// Admin RFQ Creation Schema
export const createRfqSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long"),
  category: z.string().min(1, "Category is required"),
  quantity: z.number().positive("Quantity must be a positive number"),
  target_date: z.string().optional(),
  notes: z.string().optional(),
  tech_pack_url: z.string().url().optional(),
});

// AI Webhook RFQ Creation Schema
export const aiRfqWebhookSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long"),
  category: z.string().min(1, "Category is required"),
  quantity: z.number().positive("Quantity must be a positive number"),
  target_date: z.string().optional(),
  notes: z.string().optional(),
});

// Vendor Bid Submission Schema
export const submitBidSchema = z.object({
  per_unit_price: z.number().positive("Price must be a positive number"),
  lead_time_days: z.number().positive("Lead time must be at least 1 day"),
  factory_name: z.string().min(2, "Factory name must be at least 2 characters long"),
  whatsapp_number: z.string().regex(
    /^(?:\+91|91)?[6789]\d{9}$/,
    "Must be a valid 10-digit Indian mobile number (e.g., 9876543210 or +919876543210)"
  ),
  honeypot: z.string().max(0).optional(), // Must be empty to pass
});
