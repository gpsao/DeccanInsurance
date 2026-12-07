import type { Metadata } from "next";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { GRIEVANCE_TIERS, OMBUDSMAN_CENTERS } from "@/data/compliance";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";
import { GrievanceForm } from "@/components/forms/GrievanceForm";

export const metadata: Metadata = {
  title: "Grievance Redressal Policy",
  description:
    "3-tier policyholder grievance redressal mechanism, Principal Officer escalation, IRDAI Bima Bharosa portal, and Insurance Ombudsman centers.",
};

const TOC = [
  { id: "escalation", label: "1. 3-Tier Escalation Matrix" },
  { id: "register", label: "2. Register a Grievance Online" },
  { id: "ombudsman", label: "3. Insurance Ombudsman Centers" },
];

export default function GrievanceRedressalPage() {
  return (
    <LegalPageShell
      eyebrow="Policyholder Protection"
      title="Grievance Redressal Policy"
      subtitle="Transparent, time-bound resolution framework for servicing, claims assistance, or regulatory grievances."
      activePath="/grievance-redressal"
      toc={TOC}
    >
      <section id="escalation" className="scroll-mt-28 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. 3-Tier Escalation Matrix
        </h2>
        <div className="space-y-4">
          {GRIEVANCE_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#0B1F3A] px-2.5 py-1 font-mono text-xs font-semibold text-[#FCA5A5]">
                  {tier.tier}
                </span>
                <span className="font-mono text-xs text-[#0F766E]">{tier.sla}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1F3A]">
                {tier.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{tier.description}</p>
              <ul className="mt-3 space-y-1 border-t border-[#E2E8F0] pt-3 font-mono text-xs text-[#334155]">
                {tier.channels.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-[#B91C1C]/40 bg-[#0B1F3A] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
            <div>
              <div className="text-sm font-semibold">IRDAI Bima Bharosa Portal</div>
              <p className="text-xs text-[#CBD5E1]">
                Toll-Free: {COMPANY_CONFIG.bimaBharosa.tollFree.join(" / ")} •{" "}
                {COMPANY_CONFIG.bimaBharosa.email}
              </p>
            </div>
          </div>
          <a
            href={COMPANY_CONFIG.bimaBharosa.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
          >
            Visit Bima Bharosa <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <section id="register" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Register a Grievance Online
        </h2>
        <GrievanceForm />
      </section>

      <section id="ombudsman" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          3. Jurisdictional Insurance Ombudsman Centers
        </h2>
        <p className="text-sm text-[#475569]">
          Under the Insurance Ombudsman Rules, 2017, individual policyholders may escalate unresolved
          disputes to the relevant Ombudsman office:
        </p>
        <div className="grid gap-4">
          {OMBUDSMAN_CENTERS.map((center) => (
            <div
              key={center.region}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm"
            >
              <div className="font-semibold text-[#0B1F3A]">{center.region}</div>
              <div className="mt-1 text-xs text-[#475569]">{center.address}</div>
              <div className="mt-1.5 font-mono text-[11px] text-[#B91C1C]">
                Jurisdiction: {center.jurisdiction}
              </div>
            </div>
          ))}
        </div>
      </section>
    </LegalPageShell>
  );
}
