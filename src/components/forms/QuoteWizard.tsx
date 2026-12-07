"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

type MandateType = "personal" | "corporate" | "reinsurance";

const COVERAGE_OPTIONS: Record<MandateType, string[]> = {
  corporate: [
    "Group Mediclaim (GMC)",
    "Group Personal Accident (GPA)",
    "Workmen's Compensation (WC)",
    "Group Term Life (GTL)",
    "Fire & Special Perils",
    "Marine Cargo / Transit",
    "Professional Indemnity / D&O / Cyber",
    "Engineering (CAR / EAR / MBD)",
  ],
  personal: [
    "Family Floater / Individual Mediclaim",
    "Pure Term Life Insurance",
    "Comprehensive Motor / EV Cover",
    "Homeowner & Contents Shield",
    "Personal Accident & Travel",
  ],
  reinsurance: [
    "Facultative Placement",
    "Treaty Reinsurance Structuring",
    "Enterprise Risk Audit & Consultancy",
    "Government / Rural Scheme Advisory",
  ],
};

interface QuoteWizardProps {
  initialMandate?: MandateType;
}

export function QuoteWizard({ initialMandate = "corporate" }: QuoteWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mandateType, setMandateType] = useState<MandateType>(initialMandate);
  const [coverages, setCoverages] = useState<string[]>([COVERAGE_OPTIONS[initialMandate][0]]);
  const [companyOrFamilySize, setCompanyOrFamilySize] = useState("25–100 Lives / Mid-Size Enterprise");
  const [estimatedSumInsured, setEstimatedSumInsured] = useState("₹1 Crore – ₹10 Crore");
  const [renewalTimeline, setRenewalTimeline] = useState("Within 30 Days");
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [city, setCity] = useState("Pune");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultRef, setResultRef] = useState<{ referenceId: string; message: string } | null>(null);

  const handleMandateChange = (next: MandateType) => {
    setMandateType(next);
    setCoverages([COVERAGE_OPTIONS[next][0]]);
    if (next === "personal") {
      setCompanyOrFamilySize("Family of 4 (Self, Spouse, 2 Dependents)");
      setEstimatedSumInsured("₹15 Lakh – ₹50 Lakh");
    } else if (next === "reinsurance") {
      setCompanyOrFamilySize("Insurer / Mega Infrastructure Risk");
      setEstimatedSumInsured("₹100 Crore+");
    } else {
      setCompanyOrFamilySize("25–100 Lives / Mid-Size Enterprise");
      setEstimatedSumInsured("₹1 Crore – ₹10 Crore");
    }
  };

  const toggleCoverage = (item: string) => {
    setCoverages((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mandateType,
          coverages,
          companyOrFamilySize,
          estimatedSumInsured,
          renewalTimeline,
          fullName,
          organization,
          city,
          phone,
          email,
          notes,
          dpdpConsent,
          websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        const firstIssue = data.issues?.[0]?.message;
        setErrorMsg(firstIssue || data.error || "Please review the form fields and try again.");
      } else {
        setResultRef({ referenceId: data.referenceId, message: data.message });
      }
    } catch {
      setErrorMsg("Network error submitting your request. Please call our regional desk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (resultRef) {
    return (
      <div className="rounded-2xl border border-[#0F766E]/30 bg-white p-8 shadow-lg">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F766E]/10 text-[#0F766E]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
          Advisory Mandate Registered
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{resultRef.message}</p>

        <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
            Reference Number
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B1F3A]">
            {resultRef.referenceId}
          </div>
          <div className="mt-2 text-xs text-[#64748B]">
            Selected Lines: {coverages.join(", ")}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setResultRef(null);
              setStep(1);
              setDpdpConsent(false);
            }}
            className="rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F8FAFC]"
          >
            Submit Another Request
          </button>
          <Link
            href="/"
            className="rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53]"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl sm:p-8"
      noValidate
    >
      {/* Stepper Header */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-5">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  step === num
                    ? "bg-[#0B1F3A] text-white"
                    : step > num
                    ? "bg-[#0F766E] text-white"
                    : "bg-[#E2E8F0] text-[#64748B]"
                }`}
              >
                {num}
              </span>
              {num < 3 ? <span className="h-px w-6 bg-[#E2E8F0]" /> : null}
            </div>
          ))}
        </div>
        <span className="font-mono text-xs text-[#64748B]">Step {step} of 3</span>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-honeypot">Leave blank</label>
        <input
          id="quote-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      {/* Step 1 */}
      {step === 1 ? (
        <div className="mt-6 space-y-6">
          <div>
            <label className="block font-display text-xl font-semibold text-[#0B1F3A]">
              1. Choose Mandate Category
            </label>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                { id: "corporate" as const, title: "Corporate", desc: "Businesses & MSMEs" },
                { id: "personal" as const, title: "Personal", desc: "Individuals & Families" },
                { id: "reinsurance" as const, title: "Reinsurance", desc: "Treaty & Facultative" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleMandateChange(opt.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    mandateType === opt.id
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-sm"
                      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#B91C1C]"
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.title}</div>
                  <div
                    className={`mt-0.5 text-xs ${
                      mandateType === opt.id ? "text-[#CBD5E1]" : "text-[#64748B]"
                    }`}
                  >
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0B1F3A]">
              Select Coverage Lines Required
            </label>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {COVERAGE_OPTIONS[mandateType].map((item) => {
                const selected = coverages.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleCoverage(item)}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      selected
                        ? "border-[#B91C1C] bg-[#0B1F3A] text-white"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#B91C1C]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={coverages.length === 0}
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53] disabled:opacity-50"
            >
              Continue to Risk Scale
              <ArrowRight className="h-4 w-4 text-[#B91C1C]" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Step 2 */}
      {step === 2 ? (
        <div className="mt-6 space-y-5">
          <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
            2. Coverage Scale &amp; Renewal Timeline
          </h3>

          <div>
            <label htmlFor="quote-scale" className="block text-sm font-semibold text-[#0B1F3A]">
              {mandateType === "personal" ? "Members / Asset Profile" : "Team Size / Risk Scale"}
            </label>
            <input
              id="quote-scale"
              type="text"
              value={companyOrFamilySize}
              onChange={(e) => setCompanyOrFamilySize(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-sum" className="block text-sm font-semibold text-[#0B1F3A]">
                Approximate Sum Insured
              </label>
              <select
                id="quote-sum"
                value={estimatedSumInsured}
                onChange={(e) => setEstimatedSumInsured(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F3A]"
              >
                <option>Up to ₹15 Lakh</option>
                <option>₹15 Lakh – ₹50 Lakh</option>
                <option>₹50 Lakh – ₹1 Crore</option>
                <option>₹1 Crore – ₹10 Crore</option>
                <option>₹10 Crore – ₹100 Crore</option>
                <option>₹100 Crore+</option>
              </select>
            </div>

            <div>
              <label htmlFor="quote-timeline" className="block text-sm font-semibold text-[#0B1F3A]">
                Target Placement / Renewal
              </label>
              <select
                id="quote-timeline"
                value={renewalTimeline}
                onChange={(e) => setRenewalTimeline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1F3A]"
              >
                <option>Immediate (Within 7 Days)</option>
                <option>Within 30 Days</option>
                <option>1 – 3 Months (Upcoming Renewal)</option>
                <option>Portfolio Benchmarking / Audit</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="quote-notes" className="block text-sm font-semibold text-[#0B1F3A]">
              Existing Policy Notes or Specific Exclusions to Address (Optional)
            </label>
            <textarea
              id="quote-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Need maternity cover without 9-month waiting period, or transit coverage for export machinery..."
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#334155]"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53]"
            >
              Contact &amp; Consent
              <ArrowRight className="h-4 w-4 text-[#B91C1C]" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Step 3 */}
      {step === 3 ? (
        <div className="mt-6 space-y-5">
          <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
            3. Contact Details &amp; Statutory Consent
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className="block text-sm font-semibold text-[#0B1F3A]">
                Full Name *
              </label>
              <input
                id="quote-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Priya Deshmukh"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
              />
            </div>

            <div>
              <label htmlFor="quote-org" className="block text-sm font-semibold text-[#0B1F3A]">
                Organization (if corporate)
              </label>
              <input
                id="quote-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company Pvt. Ltd."
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
              />
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0B1F3A]">
                Phone Number *
              </label>
              <input
                id="quote-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98200 00000"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
              />
            </div>

            <div>
              <label htmlFor="quote-email" className="block text-sm font-semibold text-[#0B1F3A]">
                Email Address *
              </label>
              <input
                id="quote-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-city" className="block text-sm font-semibold text-[#0B1F3A]">
              Preferred Advisory City *
            </label>
            <input
              id="quote-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1F3A]"
            />
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#334155]">
            <input
              type="checkbox"
              checked={dpdpConsent}
              onChange={(e) => setDpdpConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B1F3A]"
            />
            <span>
              I consent to Deccan Insurance &amp; Reinsurance Brokers Pvt. Ltd. processing my
              information under the <strong>Digital Personal Data Protection Act, 2023</strong> to
              obtain comparative insurance quotes in accordance with the{" "}
              <Link href="/privacy-policy" className="underline text-[#0B1F3A]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#B91C1C]"
            >
              {errorMsg}
            </div>
          ) : null}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#334155]"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53] disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4 text-[#B91C1C]" />
              {submitting ? "Submitting Request..." : "Submit Quote Request"}
            </button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
