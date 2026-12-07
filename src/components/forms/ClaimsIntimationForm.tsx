"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, HeartHandshake } from "lucide-react";

const CATEGORIES = [
  "Health / Mediclaim",
  "Fire / Property",
  "Marine / Transit",
  "Motor",
  "Engineering / Liability",
  "Life / PA",
] as const;

export function ClaimsIntimationForm() {
  const [policyCategory, setPolicyCategory] = useState<string>(CATEGORIES[0]);
  const [insurerName, setInsurerName] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [claimantName, setClaimantName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [summary, setSummary] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ referenceId: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          policyCategory,
          insurerName,
          policyNumber,
          claimantName,
          phone,
          email,
          incidentDate,
          summary,
          dpdpConsent,
          websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.issues?.[0]?.message || data.error || "Please verify all fields.");
      } else {
        setResult({ referenceId: data.referenceId, message: data.message });
      }
    } catch {
      setErrorMsg("Unable to reach the Claims API. Please call our regional desk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-2xl border border-[#0F766E]/30 bg-white p-8 shadow-lg">
        <CheckCircle2 className="h-10 w-10 text-[#0F766E]" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
          Claim Intimation Logged
        </h3>
        <p className="mt-2 text-sm text-[#475569]">{result.message}</p>
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="text-xs uppercase tracking-wider text-[#64748B]">Claims Desk ID</div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B1F3A]">{result.referenceId}</div>
        </div>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Log Another Intimation
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg sm:p-8"
      noValidate
    >
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#B91C1C]">
        <HeartHandshake className="h-4 w-4" aria-hidden="true" />
        Priority Claims Intimation
      </div>
      <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
        Notify Our Claims Advocacy Desk
      </h3>

      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        value={websiteHoneypot}
        onChange={(e) => setWebsiteHoneypot(e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="clm-cat" className="block text-sm font-semibold text-[#0B1F3A]">
            Policy Class *
          </label>
          <select
            id="clm-cat"
            value={policyCategory}
            onChange={(e) => setPolicyCategory(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="clm-insurer" className="block text-sm font-semibold text-[#0B1F3A]">
            Insurer Name *
          </label>
          <input
            id="clm-insurer"
            type="text"
            required
            value={insurerName}
            onChange={(e) => setInsurerName(e.target.value)}
            placeholder="e.g., HDFC ERGO / New India"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="clm-policy" className="block text-sm font-semibold text-[#0B1F3A]">
            Policy / E-Card Number
          </label>
          <input
            id="clm-policy"
            type="text"
            value={policyNumber}
            onChange={(e) => setPolicyNumber(e.target.value)}
            placeholder="Optional if urgent"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="clm-date" className="block text-sm font-semibold text-[#0B1F3A]">
            Date of Loss / Admission *
          </label>
          <input
            id="clm-date"
            type="date"
            required
            value={incidentDate}
            onChange={(e) => setIncidentDate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="clm-name" className="block text-sm font-semibold text-[#0B1F3A]">
            Insured / Claimant Name *
          </label>
          <input
            id="clm-name"
            type="text"
            required
            value={claimantName}
            onChange={(e) => setClaimantName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="clm-phone" className="block text-sm font-semibold text-[#0B1F3A]">
            Contact Phone *
          </label>
          <input
            id="clm-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98200 00000"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="clm-email" className="block text-sm font-semibold text-[#0B1F3A]">
          Email Address *
        </label>
        <input
          id="clm-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
        />
      </div>

      <div>
        <label htmlFor="clm-summary" className="block text-sm font-semibold text-[#0B1F3A]">
          Incident / Hospitalization Summary *
        </label>
        <textarea
          id="clm-summary"
          rows={3}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Hospital name, city, nature of incident, and immediate support needed..."
          className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
        />
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs text-[#334155]">
        <input
          type="checkbox"
          checked={dpdpConsent}
          onChange={(e) => setDpdpConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#0B1F3A]"
        />
        <span>
          I authorize Deccan Insurance to coordinate with the insurer/TPA regarding this claim
          under our{" "}
          <Link href="/privacy-policy" className="underline text-[#0B1F3A]">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {errorMsg ? (
        <div role="alert" className="rounded-lg bg-[#FEF2F2] px-4 py-2.5 text-xs text-[#B91C1C]">
          {errorMsg}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#132E53] disabled:opacity-60"
      >
        {submitting ? "Registering Intimation..." : "Submit Claim Intimation"}
      </button>
    </form>
  );
}
