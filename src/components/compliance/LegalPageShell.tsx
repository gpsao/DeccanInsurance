import React from "react";
import Link from "next/link";
import { FileCheck2, ShieldCheck } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

const COMPLIANCE_NAV = [
  { href: "/compliance", label: "Regulatory & Compliance Hub" },
  { href: "/irdai-disclosures", label: "IRDAI Statutory Disclosures" },
  { href: "/privacy-policy", label: "Privacy Policy (DPDP Act 2023)" },
  { href: "/grievance-redressal", label: "Grievance Redressal Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Legal & Solicitation Disclaimer" },
];

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  activePath: string;
  toc?: { id: string; label: string }[];
  children: React.ReactNode;
}

export function LegalPageShell({
  eyebrow,
  title,
  subtitle,
  activePath,
  toc = [],
  children,
}: LegalPageShellProps) {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="border-b border-[#E2E8F0] bg-[#0B1F3A] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {eyebrow}
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {subtitle}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
            <span className="font-mono">
              IRDAI Reg. No. {COMPANY_CONFIG.irdai.regNo} • CIN: {COMPANY_CONFIG.cin}
            </span>
            <span>•</span>
            <span>Last Updated: {COMPANY_CONFIG.complianceLastUpdated}</span>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="space-y-6 lg:col-span-4">
            {toc.length > 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  On This Page
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-md px-2 py-1 text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                Statutory Documents
              </div>
              <nav aria-label="Compliance documents" className="mt-3 space-y-1.5 text-sm">
                {COMPLIANCE_NAV.map((item) => {
                  const active = activePath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block rounded-lg px-3 py-2 font-medium transition-colors ${
                        active
                          ? "bg-[#0B1F3A] text-white"
                          : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10 lg:col-span-8">
            {children}
          </article>
        </div>
      </section>
    </div>
  );
}
