import { z } from "zod";

const spamFields = {
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.coerce.number().optional()
};

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(80),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number").max(24),
  subject: z.string().min(3, "Subject is required").max(120),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  ...spamFields
});

export const bulkOrderSchema = z.object({
  companyName: z.string().min(2, "Company name is required").max(120),
  contactPerson: z.string().min(2, "Contact person is required").max(80),
  country: z.string().min(2, "Country is required").max(80),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number").max(24),
  productRequirement: z.string().min(2, "Product requirement is required").max(160),
  quantity: z.string().min(1, "Quantity is required").max(80),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  ...spamFields
});

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
  ...spamFields
});

export type ContactInput = z.infer<typeof contactSchema>;
export type BulkOrderInput = z.infer<typeof bulkOrderSchema>;
