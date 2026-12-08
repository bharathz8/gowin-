import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,18}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  projectType: z.enum([
    "Residential Construction",
    "Commercial Construction",
    "Home Renovation",
    "Plumbing & Electrical",
    "Interior & Finishing",
  ]),
  plotLocation: z
    .string()
    .trim()
    .min(2, "Please enter your plot locality in Bangalore"),
  budgetRange: z.enum([
    "Under ₹30 Lakhs",
    "₹30 – ₹60 Lakhs",
    "₹60 Lakhs – ₹1 Crore",
    "₹1 Crore – ₹2 Crores",
    "Above ₹2 Crores",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (min. 10 characters)"),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
