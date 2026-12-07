"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Factory, HardHat, HeartPulse, Ship } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const VERTICALS = [
  {
    id: "it-saas",
    label: "IT, SaaS & Startups",
    icon: Cpu,
    exposures: [
      "Client SLA breach & software errors/omissions claims",
      "Ransomware, cloud data breach & DPDP Act liabilities",
      "Board fiduciary & investor compliance mandates",
    ],
    recommendedStack: [
      "Professional Indemnity (E&O)",
      "Cyber Risk & Data Breach",
      "Directors & Officers (D&O)",
      "Group Mediclaim (GMC)",
    ],
    benchmarkNote: "Custom MSAs & US/EU contract limits structured cleanly without hidden territorial exclusions.",
  },
  {
    id: "manufacturing",
    label: "Manufacturing & Plants",
    icon: Factory,
    exposures: [
      "Fire, explosion, storm & flood loss to plant and inventory",
      "Unplanned gross-profit interruption after machinery failure",
      "Factory floor occupational injury & contract labour statutory risk",
    ],
    recommendedStack: [
      "Industrial All Risk / Fire & LOP",
      "Machinery Breakdown (MBD)",
      "Workmen's Compensation (WC)",
      "Public & Product Liability",
    ],
    benchmarkNote: "Pre-underwriting valuation & reinstatement checks prevent under-insurance average deductions at claim time.",
  },
  {
    id: "epc",
    label: "Infrastructure & EPC",
    icon: HardHat,
    exposures: [
      "Civil works damage, testing failures & surrounding property claims",
      "Project completion delays affecting debt servicing (ALOP)",
      "Heavy earthmoving & erection equipment site hazards",
    ],
    recommendedStack: [
      "Contractors All Risk (CAR)",
      "Erection All Risk (EAR)",
      "Advance Loss of Profit (ALOP)",
      "Contractor Plant & Machinery",
    ],
    benchmarkNote: "Project-tenure policies aligned with tender clauses, maintenance periods, and principal owner endorsements.",
  },
  {
    id: "logistics",
    label: "Logistics & Exports",
    icon: Ship,
    exposures: [
      "Ocean/air transit pilferage, wet damage & general average",
      "Inland rail/road carrier non-delivery & warehouse stock spikes",
      "Third-party freight liability across multimodal hubs",
    ],
    recommendedStack: [
      "Marine Cargo ICC (A)",
      "Sales Turnover Policy (STOP)",
      "Commercial Fleet & Motor",
      "Warehouse Fire & Burglary",
    ],
    benchmarkNote: "Annual STOP declarations eliminate single-consignment reporting lapses and accelerate carrier recovery.",
  },
  {
    id: "healthcare",
    label: "Healthcare & Pharma",
    icon: HeartPulse,
    exposures: [
      "Clinical malpractice & medical establishment liability",
      "Cold-chain refrigeration failure & stock deterioration (DOS)",
      "High-value diagnostic imaging & lab electronic equipment (EEI)",
    ],
    recommendedStack: [
      "Medical Malpractice / Error",
      "Product Recall & Liability",
      "Electronic Equipment (EEI)",
      "Deterioration of Stock (DOS)",
    ],
    benchmarkNote: "Tailored protection for hospitals, diagnostic chains, and API/formulation exporters.",
  },
] as const;

export function IndustryVerticals() {
  const [activeId, setActiveId] = useState<string>(VERTICALS[0].id);
  const current = VERTICALS.find((v) => v.id === activeId) ?? VERTICALS[0];

  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sector Risk Playbooks"
          title="Industry-Specific Underwriting Expertise"
          description="Generic off-the-shelf policies fail during complex commercial claims. Select your sector to inspect the risks we engineer out before placement."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Vertical Selector Rail */}
          <div className="space-y-2 lg:col-span-4" role="tablist" aria-label="Industry verticals">
            {VERTICALS.map((v) => {
              const Icon = v.icon;
              const active = v.id === activeId;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(v.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                    active
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md"
                      : "border-[#E2E8F0] bg-white text-[#0B1F3A] hover:border-[#94A3B8]"
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <Icon
                      className={`h-4 w-4 ${active ? "text-[#FCA5A5]" : "text-[#B91C1C]"}`}
                      aria-hidden="true"
                    />
                    {v.label}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 ${active ? "text-white" : "text-[#94A3B8]"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Playbook Panel */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm lg:col-span-8 lg:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                  Sector Risk Brief
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                  {current.label}
                </h3>
              </div>
              <Link
                href="/quote?type=corporate"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
              >
                Request Sector Audit <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Key Exposures Addressed
                </div>
                <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                  {current.exposures.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B91C1C]" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Recommended Policy Stack
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.recommendedStack.map((policy) => (
                    <span
                      key={policy}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1F3A]"
                    >
                      {policy}
                    </span>
                  ))}
                </div>
                <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                  <strong className="text-[#0B1F3A]">Advisory Insight: </strong>
                  {current.benchmarkNote}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
