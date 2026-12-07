"use client";

import React, { useState } from "react";
import { Building } from "lucide-react";
import { InsurerCategory, PARTNER_INSURERS } from "@/data/partners";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES: InsurerCategory[] = ["All", "General", "Life", "Health"];

export function PartnersShowcase() {
  const [selected, setSelected] = useState<InsurerCategory>("All");

  const filtered =
    selected === "All"
      ? PARTNER_INSURERS
      : PARTNER_INSURERS.filter((insurer) => insurer.category === selected);

  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Underwriter Ecosystem"
            title="Market Access Across India's Leading Insurers"
            description="Active placement relationships across public-sector undertakings, private general insurers, life carriers, and standalone health insurers."
          />
          <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-white p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selected === cat
                    ? "bg-[#0B1F3A] text-white"
                    : "text-[#475569] hover:text-[#0B1F3A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((insurer) => (
            <div
              key={insurer.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-colors hover:border-[#0B1F3A]/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
                    <Building className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="font-mono text-xs font-bold tracking-wider text-[#0B1F3A]">
                    {insurer.shortCode}
                  </div>
                </div>
                <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#475569] ring-1 ring-[#E2E8F0]">
                  {insurer.category}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-sm font-semibold text-[#0B1F3A]">{insurer.name}</div>
                <p className="mt-1 text-xs text-[#64748B]">{insurer.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
