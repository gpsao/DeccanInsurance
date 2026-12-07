"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileWarning } from "lucide-react";

const GRIEVANCE_TYPES = [
  "Policy Servicing & Endorsement",
  "Claims Assistance Delay",
  "Mis-selling / Quote Discrepancy",
  "Data Privacy (DPDP Act)",
  "Other Regulatory Matter",
] as const;

const BRANCHES = ["Pune", "Mumbai", "Bengaluru", "Head Office / Unspecified"] as const;

export function GrievanceForm() {
  const [complainantName, setComplainantName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [branchOffice, setBranchOffice] = useState<string>(BRANCHES[0]);
  const [grievanceType, setGrievanceType] = useState<string>(GRIEVANCE_TYPES[0]);
  const [policyOrRefNumber, setPolicyOrRefNumber] = useState("");
  const [description, setDescription] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [ticket, setTicket] = useState<{ referenceId: string; sla: string; message: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/grievances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          complainantName,
          phone,
          email,
          branchOffice,
          grievanceType,
          policyOrRefNumber,
          description,
          dpdpConsent,
          websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.issues?.[0]?.message || data.error || "Check your inputs.");
      } else {
        setTicket({ referenceId: data.referenceId, sla: data.sla, message: data.message });
      }
    } catch {
      setErrorMsg("Submission error. Please email our Grievance Redressal Officer directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (ticket) {
    return (
      <div className="rounded-2xl border border-[#0F766E]/30 bg-white p-8 shadow-lg">
        <CheckCircle2 className="h-10 w-10 text-[#0F766E]" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
          Grievance Ticket Registered
        </h3>
        <p className="mt-2 text-sm text-[#475569]">{ticket.message}</p>
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="text-xs uppercase tracking-wider text-[#64748B]">Ticket ID</div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B1F3A]">{ticket.referenceId}</div>
          <div className="mt-2 text-xs text-[#0F766E]">{ticket.sla}</div>
        </div>
        <button
          type="button"
          onClick={() => setTicket(null)}
          className="mt-6 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Register Another Grievance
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
        <FileWarning className="h-4 w-4" aria-hidden="true" />
        Online Grievance Registration
      </div>
      <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
        Register a Formal Complaint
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
          <label htmlFor="grv-name" className="block text-sm font-semibold text-[#0B1F3A]">
            Complainant Full Name *
          </label>
          <input
            id="grv-name"
            type="text"
            required
            value={complainantName}
            onChange={(e) => setComplainantName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="grv-phone" className="block text-sm font-semibold text-[#0B1F3A]">
            Phone Number *
          </label>
          <input
            id="grv-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98200 00000"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="grv-email" className="block text-sm font-semibold text-[#0B1F3A]">
            Email Address *
          </label>
          <input
            id="grv-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="grv-branch" className="block text-sm font-semibold text-[#0B1F3A]">
            Related Branch Office *
          </label>
          <select
            id="grv-branch"
            value={branchOffice}
            onChange={(e) => setBranchOffice(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
          >
            {BRANCHES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="grv-type" className="block text-sm font-semibold text-[#0B1F3A]">
            Nature of Grievance *
          </label>
          <select
            id="grv-type"
            value={grievanceType}
            onChange={(e) => setGrievanceType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm"
          >
            {GRIEVANCE_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="grv-ref" className="block text-sm font-semibold text-[#0B1F3A]">
            Policy / Claim Reference Number
          </label>
          <input
            id="grv-ref"
            type="text"
            value={policyOrRefNumber}
            onChange={(e) => setPolicyOrRefNumber(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="grv-desc" className="block text-sm font-semibold text-[#0B1F3A]">
          Detailed Description of Concern *
        </label>
        <textarea
          id="grv-desc"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Provide chronological details, dates, and expected resolution..."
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
          I consent to processing this grievance record in accordance with IRDAI Guidelines and the{" "}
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
        {submitting ? "Submitting Ticket..." : "Register Grievance Ticket"}
      </button>
    </form>
  );
}
