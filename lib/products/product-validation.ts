import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .max(120, "Product name must be less than 120 characters"),
  
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(140, "Slug must be less than 140 characters")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug must contain only lowercase letters, numbers, and hyphens"
    ),
  
  tagline: z
    .string()
    .min(1, "Tagline is required")
    .max(200, "Tagline must be less than 200 characters"),
  
  description: z
    .string()
    .max(5000, "Description must be less than 5000 characters")
    .optional(),
  
  websiteUrl: z
    .string()
    .url("Please enter a valid URL")
    .min(1, "Website URL is required"),
  
  tags: z
    .array(z.string())
    .max(10, "You can add up to 10 tags")
    .optional(),
});

export type ProductFormData = z.infer<typeof productSchema>;