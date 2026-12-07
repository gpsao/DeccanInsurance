import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cookie, FileText, Lock, Scale, ShieldAlert, ShieldCheck } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";

export const metadata: Metadata = {
  title: "Regulatory & Compliance Hub",
  description:
    "Access all statutory IRDAI disclosures, DPDP Act 2023 Privacy Policy, Grievance Redressal framework, Terms of Use, Cookie Policy, and Disclaimer.",
};

const COMPLIANCE_CARDS = [
  {
    href: "/irdai-disclosures",
    title: "IRDAI Statutory Disclosures",
    description:
      "Composite Broker Registration No. 178, CIN, Principal Officer details, Code of Conduct, and remuneration transparency.",
    icon: ShieldCheck,
  },
  {
    href: "/privacy-policy",
    title: "Privacy Policy (DPDP Act 2023)",
    description:
      "How we collect, process, store, and protect personal and sensitive insurance data, plus Data Principal rights.",
    icon: Lock,
  },
  {
    href: "/grievance-redressal",
    title: "Grievance Redressal Policy",
    description:
      "3-tier escalation matrix, 14-day resolution SLA, IRDAI Bima Bharosa portal, Insurance Ombudsman centers, and live ticket form.",
    icon: ShieldAlert,
  },
  {
    href: "/terms-of-use",
    title: "Terms of Use",
    description:
      "Website access terms, scope of brokerage advisory, intellectual property, and Indian governing jurisdiction.",
    icon: Scale,
  },
  {
    href: "/cookie-policy",
    title: "Cookie Policy",
    description:
      "Breakdown of strictly necessary, functional, and optional analytics cookies with live consent controls.",
    icon: Cookie,
  },
  {
    href: "/disclaimer",
    title: "Legal & Solicitation Disclaimer",
    description:
      "IRDAI solicitation notice, policy wording precedence, and indicative quotation disclaimers.",
    icon: FileText,
  },
];

export default function ComplianceHubPage() {
  return (
    <LegalPageShell
      eyebrow="Governance & Statutory Transparency"
      title="Regulatory & Compliance Hub"
      subtitle={`Central repository of statutory disclosures, policyholder rights, and data protection standards maintained by ${COMPANY_CONFIG.legalName}.`}
      activePath="/compliance"
    >
      <div className="rounded-xl border border-[#B91C1C]/40 bg-[#F8FAFC] p-5">
        <div className="grid gap-4 text-xs sm:grid-cols-3">
          <div>
            <div className="font-mono uppercase tracking-wider text-[#B91C1C]">IRDAI License</div>
            <div className="mt-1 font-semibold text-[#0B1F3A]">
              Reg. No. {COMPANY_CONFIG.irdai.regNo} (Composite)
            </div>
          </div>
          <div>
            <div className="font-mono uppercase tracking-wider text-[#B91C1C]">Corporate CIN</div>
            <div className="mt-1 font-mono font-semibold text-[#0B1F3A]">{COMPANY_CONFIG.cin}</div>
          </div>
          <div>
            <div className="font-mono uppercase tracking-wider text-[#B91C1C]">Principal Officer</div>
            <div className="mt-1 font-semibold text-[#0B1F3A]">
              {COMPANY_CONFIG.irdai.principalOfficer.name}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {COMPLIANCE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#B91C1C] hover:bg-white"
            >
              <div>
                <Icon className="h-5 w-5 text-[#B91C1C]" aria-hidden="true" />
                <h2 className="mt-3 font-display text-xl font-semibold text-[#0B1F3A]">
                  {card.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{card.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] group-hover:text-[#B91C1C]">
                Read Document <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </LegalPageShell>
  );
}
