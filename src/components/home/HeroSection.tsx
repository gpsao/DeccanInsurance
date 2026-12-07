"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Globe2, ShieldCheck, UserCheck } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

const PILLARS = [
  {
    id: "corporate",
    label: "Corporate",
    tag: "Enterprise & MSME",
    icon: Building2,
    summary: "Employee Benefits (GMC, GPA, WC, GTL), Fire, Marine, Liability & Engineering.",
    href: "/corporate-insurance",
  },
  {
    id: "personal",
    label: "Personal",
    tag: "Individuals & Families",
    icon: UserCheck,
    summary: "Hand-picked Mediclaim, Term Life, Motor, Homeowner & Accident covers.",
    href: "/personal-insurance",
  },
  {
    id: "reinsurance",
    label: "Reinsurance",
    tag: "Treaty & Facultative",
    icon: Globe2,
    summary: "Facultative & Treaty placements and independent enterprise risk audits.",
    href: "/reinsurance-advisory",
  },
] as const;

export function HeroSection() {
  const [activePillar, setActivePillar] = useState<string>("corporate");
  const current = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  return (
    <section className="subtle-architectural-grid relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFC] to-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Executive Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            <span className="font-mono tracking-wide">
              IRDAI REG. NO. {COMPANY_CONFIG.irdai.regNo} • COMPOSITE BROKER • EST.{" "}
              {COMPANY_CONFIG.foundedYear}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            Strategic Risk Placement.{" "}
            <span className="text-[#B91C1C]">Certainty When Claims Happen.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
            For over two decades, Deccan Insurance &amp; Reinsurance Brokers Pvt. Ltd. has acted as
            an independent risk think-tank—benchmarking policies across 14+ insurers and advocating
            for timely, fair claim settlements.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B]"
            >
              Request Custom Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/claims-support"
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-[#F8FAFC]"
            >
              <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              24×7 Claims Desk
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#E2E8F0] pt-7">
            <div>
              <div className="font-mono text-2xl font-bold text-[#0B1F3A] tabular-nums">24+ Yrs</div>
              <div className="text-xs font-medium text-[#64748B]">Composite License</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold text-[#0B1F3A] tabular-nums">2,500+</div>
              <div className="text-xs font-medium text-[#64748B]">Businesses Insured</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold text-[#B91C1C] tabular-nums">₹10,000 Cr+</div>
              <div className="text-xs font-medium text-[#64748B]">Assets Covered Yearly</div>
            </div>
          </div>
        </div>

        {/* Right Editorial Photography + Floating Mandate Card */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero-advisory.jpg"
                alt="Deccan Insurance corporate risk executives reviewing placement structures"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/20 to-transparent" />
            </div>

            {/* Docked Interactive Mandate Bar */}
            <div className="bg-[#0B1F3A] p-5 text-white sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
                  Select Practice Line
                </span>
                <div className="inline-flex rounded-lg bg-[#061326] p-1" role="tablist">
                  {PILLARS.map((pillar) => {
                    const active = pillar.id === activePillar;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActivePillar(pillar.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[#B91C1C] text-white"
                            : "text-[#CBD5E1] hover:text-white"
                        }`}
                      >
                        {pillar.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                    {current.tag}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">{current.summary}</p>
                </div>
                <Link
                  href={current.href}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5 text-[#B91C1C]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
