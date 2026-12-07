import { z } from "zod";

const indianPhoneRegex = /^(\+91[\-\s]?)?[0]?[6-9]\d{9}$|^(0\d{2,4}[\-\s]?\d{6,8})$/;

export const quoteLeadSchema = z.object({
  mandateType: z.enum(["personal", "corporate", "reinsurance"]),
  coverages: z.array(z.string().min(1)).min(1, "Select at least one coverage line"),
  companyOrFamilySize: z.string().min(1, "Please specify organization/family scale").max(120),
  estimatedSumInsured: z.string().min(1, "Select an approximate coverage tier").max(100),
  renewalTimeline: z.string().min(1, "Select target timeline").max(80),
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  organization: z.string().trim().max(150).optional().default(""),
  city: z.string().trim().min(2, "City is required").max(80),
  phone: z
    .string()
    .trim()
    .refine((val) => indianPhoneRegex.test(val.replace(/\s+/g, "")), {
      message: "Enter a valid 10-digit Indian mobile or landline number",
    }),
  email: z.string().trim().email("Enter a valid email address"),
  notes: z.string().trim().max(1200).optional().default(""),
  dpdpConsent: z.literal(true, {
    errorMap: () => ({ message: "Consent under the DPDP Act, 2023 is required to process your quote request" }),
  }),
  websiteHoneypot: z.string().max(0, "Spam check failed").optional().default(""),
});

export type QuoteLeadInput = z.infer<typeof quoteLeadSchema>;

export const claimIntimationSchema = z.object({
  policyCategory: z.enum(["Health / Mediclaim", "Fire / Property", "Marine / Transit", "Motor", "Engineering / Liability", "Life / PA"]),
  insurerName: z.string().trim().min(2, "Insurer name is required").max(120),
  policyNumber: z.string().trim().max(80).optional().default(""),
  claimantName: z.string().trim().min(2, "Claimant or company name is required").max(120),
  phone: z
    .string()
    .trim()
    .refine((val) => indianPhoneRegex.test(val.replace(/\s+/g, "")), {
      message: "Enter a valid Indian phone number",
    }),
  email: z.string().trim().email("Enter a valid email address"),
  incidentDate: z.string().trim().min(4, "Incident/hospitalization date is required").max(40),
  summary: z.string().trim().min(10, "Provide a brief summary of the claim").max(1500),
  dpdpConsent: z.literal(true, {
    errorMap: () => ({ message: "Please authorize Deccan Insurance to process your claim intimation" }),
  }),
  websiteHoneypot: z.string().max(0, "Spam check failed").optional().default(""),
});

export type ClaimIntimationInput = z.infer<typeof claimIntimationSchema>;

export const grievanceSchema = z.object({
  complainantName: z.string().trim().min(2, "Your full name is required").max(120),
  phone: z
    .string()
    .trim()
    .refine((val) => indianPhoneRegex.test(val.replace(/\s+/g, "")), {
      message: "Enter a valid Indian phone number",
    }),
  email: z.string().trim().email("Enter a valid email address"),
  branchOffice: z.enum(["Pune", "Mumbai", "Bengaluru", "Head Office / Unspecified"]),
  grievanceType: z.enum([
    "Policy Servicing & Endorsement",
    "Claims Assistance Delay",
    "Mis-selling / Quote Discrepancy",
    "Data Privacy (DPDP Act)",
    "Other Regulatory Matter",
  ]),
  policyOrRefNumber: z.string().trim().max(80).optional().default(""),
  description: z.string().trim().min(15, "Please describe the grievance in at least 15 characters").max(2000),
  dpdpConsent: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to log and investigate your grievance" }),
  }),
  websiteHoneypot: z.string().max(0, "Spam check failed").optional().default(""),
});

export type GrievanceInput = z.infer<typeof grievanceSchema>;

export function generateReferenceId(prefix: "Q" | "CLM" | "GRV"): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `DEC-${prefix}-${year}-${random}`;
}
