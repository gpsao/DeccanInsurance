import { describe, expect, it } from "vitest";
import {
  claimIntimationSchema,
  generateReferenceId,
  grievanceSchema,
  quoteLeadSchema,
} from "./validation";

describe("validation schemas", () => {
  it("accepts a valid corporate quote payload with DPDP consent", () => {
    const result = quoteLeadSchema.safeParse({
      mandateType: "corporate",
      coverages: ["Group Mediclaim (GMC)"],
      companyOrFamilySize: "50 Employees",
      estimatedSumInsured: "₹1 Crore – ₹10 Crore",
      renewalTimeline: "Within 30 Days",
      fullName: "Aarav Kulkarni",
      organization: "Deccan Precision Ltd",
      city: "Pune",
      phone: "+91 98220 12345",
      email: "aarav@example.com",
      notes: "Need cashless network in Pune",
      dpdpConsent: true,
      websiteHoneypot: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects quote submission when DPDP consent is missing or honeypot is filled", () => {
    const missingConsent = quoteLeadSchema.safeParse({
      mandateType: "personal",
      coverages: ["Mediclaim"],
      companyOrFamilySize: "Family of 3",
      estimatedSumInsured: "₹15 Lakh – ₹50 Lakh",
      renewalTimeline: "Immediate",
      fullName: "Neha Joshi",
      city: "Mumbai",
      phone: "9820012345",
      email: "neha@example.com",
      dpdpConsent: false,
      websiteHoneypot: "",
    });
    expect(missingConsent.success).toBe(false);

    const botSubmission = quoteLeadSchema.safeParse({
      mandateType: "personal",
      coverages: ["Mediclaim"],
      companyOrFamilySize: "Family of 3",
      estimatedSumInsured: "₹15 Lakh – ₹50 Lakh",
      renewalTimeline: "Immediate",
      fullName: "Bot User",
      city: "Mumbai",
      phone: "9820012345",
      email: "bot@example.com",
      dpdpConsent: true,
      websiteHoneypot: "http://spam.example",
    });
    expect(botSubmission.success).toBe(false);
  });

  it("validates claim intimation and grievance schemas", () => {
    const claim = claimIntimationSchema.safeParse({
      policyCategory: "Health / Mediclaim",
      insurerName: "HDFC ERGO",
      policyNumber: "POL-998811",
      claimantName: "Rohan Patwardhan",
      phone: "080-23102970",
      email: "rohan@example.com",
      incidentDate: "2026-12-01",
      summary: "Emergency hospitalization admission at Sahyadri Hospital Pune.",
      dpdpConsent: true,
      websiteHoneypot: "",
    });
    expect(claim.success).toBe(true);

    const grievance = grievanceSchema.safeParse({
      complainantName: "Sneha Rao",
      phone: "+91 99703 91013",
      email: "sneha@example.com",
      branchOffice: "Bengaluru",
      grievanceType: "Claims Assistance Delay",
      policyOrRefNumber: "CLM-2026-44",
      description: "Reimbursement claim pending survey clarification for over 10 days.",
      dpdpConsent: true,
      websiteHoneypot: "",
    });
    expect(grievance.success).toBe(true);
  });

  it("generates formatted reference IDs for Quote, Claim, and Grievance", () => {
    expect(generateReferenceId("Q")).toMatch(/^DEC-Q-\d{4}-\d{4}$/);
    expect(generateReferenceId("CLM")).toMatch(/^DEC-CLM-\d{4}-\d{4}$/);
    expect(generateReferenceId("GRV")).toMatch(/^DEC-GRV-\d{4}-\d{4}$/);
  });
});
