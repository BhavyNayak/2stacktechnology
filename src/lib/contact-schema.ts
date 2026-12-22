import { z } from "zod";
import { services } from "@/data/services";

export const budgets = ["Under ₹50k", "₹50k – ₹2L", "₹2L – ₹10L", "₹10L+", "Not sure yet"] as const;

export const contactSchema = z.object({
  service: z.enum(["other", ...services.map((s) => s.slug)] as [string, ...string[]]),
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.enum(budgets).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(5000),
  website: z.string().max(500).optional(), // honeypot: real users leave it empty; the API fakes success when filled
});

export type ContactInput = z.infer<typeof contactSchema>;
