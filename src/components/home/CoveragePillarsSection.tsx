"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, Shield, UserCheck } from "lucide-react";
import {
  CORPORATE_GROUPS,
  PERSONAL_POLICIES,
  REINSURANCE_SERVICES,
} from "@/data/solutions";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TabId = "corporate" | "personal" | "reinsurance";

export function CoveragePillarsSection() {
  const [tab, setTab] = useState<TabId>("corporate");

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Comprehensive Practice Areas"
            title="Tailored Coverage Across Every Risk Horizon"
            description="As an IRDAI-licensed Composite Broker, we place and manage Life, General, and Reinsurance programs with impartial access to all Indian underwriters."
          />

          <div
            role="tablist"
            aria-label="Coverage categories"
            className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
          >
            {[
              { id: "corporate" as const, label: "Corporate Risk", icon: Building2 },
              { id: "personal" as const, label: "Personal Lines", icon: UserCheck },
              { id: "reinsurance" as const, label: "Reinsurance", icon: Globe2 },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-[#0B1F3A] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#0B1F3A]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${active ? "text-[#FCA5A5]" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {tab === "corporate" ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CORPORATE_GROUPS.map((group) => (
              <div
                key={group.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs transition-all hover:border-[#0B1F3A]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                      {group.subtitle}
                    </span>
                    <Shield className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {group.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.policies.map((p) => (
                      <span
                        key={p.code}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-semibold text-[#0B1F3A]"
                      >
                        {p.code}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link
                    href={`/corporate-insurance#${group.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] group-hover:text-[#B91C1C]"
                  >
                    Inspect Policy Wordings &amp; Covers
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "personal" ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONAL_POLICIES.map((policy) => (
              <div
                key={policy.code}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="inline-block rounded bg-[#FEF2F2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#B91C1C]">
                    {policy.code}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                    {policy.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{policy.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3 text-xs text-[#334155]">
                    {policy.keyCovers.map((k) => (
                      <li key={k}>• {k}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5">
                  <Link
                    href="/personal-insurance"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C] hover:underline"
                  >
                    Compare Family Plans <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "reinsurance" ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {REINSURANCE_SERVICES.map((service) => (
              <div
                key={service.code}
                className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F] bg-[#0B1F3A] p-7 text-white shadow-md"
              >
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
                    {service.code} PRACTICE
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#E2E8F0]">
                    {service.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    href="/reinsurance-advisory"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FCA5A5]"
                  >
                    Discuss Placement Mandate <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
