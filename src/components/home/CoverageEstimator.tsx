"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CoverageEstimator() {
  const [employees, setEmployees] = useState<number>(75);
  const [sumPerLifeLakhs, setSumPerLifeLakhs] = useState<3 | 5 | 10>(5);
  const [includeGpa, setIncludeGpa] = useState<boolean>(true);
  const [includeGtl, setIncludeGtl] = useState<boolean>(false);

  const totalPoolCrores = ((employees * sumPerLifeLakhs) / 100).toFixed(2);
  const linesCount = 1 + (includeGpa ? 1 : 0) + (includeGtl ? 1 : 0);

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-lg lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="space-y-5 lg:col-span-6">
            <SectionHeading
              eyebrow="Employee Benefits Planner"
              title="Scope Your Corporate Group Cover in Seconds"
              description="Benchmark your organization's Group Mediclaim (GMC), Personal Accident (GPA), and Term Life (GTL) architecture before requesting insurer quotes."
            />

            <div className="space-y-5 pt-2">
              <div>
                <div className="flex items-center justify-between text-sm font-semibold text-[#0B1F3A]">
                  <label htmlFor="emp-slider">Covered Workforce Headcount</label>
                  <span className="font-mono text-base font-bold text-[#B91C1C]">
                    {employees} Employees
                  </span>
                </div>
                <input
                  id="emp-slider"
                  type="range"
                  min={10}
                  max={1000}
                  step={5}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#B91C1C]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#64748B]">
                  <span>10 Lives (Startup)</span>
                  <span>250 Lives</span>
                  <span>1,000+ Enterprise</span>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-[#0B1F3A]">
                  GMC Base Sum Insured per Employee / Family
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {([3, 5, 10] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSumPerLifeLakhs(tier)}
                      className={`rounded-lg border py-2.5 font-mono text-xs font-semibold transition-colors ${
                        sumPerLifeLakhs === tier
                          ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                      }`}
                    >
                      ₹{tier} Lakh
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B1F3A]">
                  <input
                    type="checkbox"
                    checked={includeGpa}
                    onChange={(e) => setIncludeGpa(e.target.checked)}
                    className="h-4 w-4 accent-[#B91C1C]"
                  />
                  Include Group Personal Accident (GPA)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B1F3A]">
                  <input
                    type="checkbox"
                    checked={includeGtl}
                    onChange={(e) => setIncludeGtl(e.target.checked)}
                    className="h-4 w-4 accent-[#B91C1C]"
                  />
                  Include Group Term Life (GTL / EDLI)
                </label>
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <div className="rounded-2xl bg-[#0B1F3A] p-7 text-white lg:col-span-6 lg:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#FCA5A5]">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Recommended Mandate Blueprint
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]">
                {linesCount} Policy Lines
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#132E53] p-4">
                <div className="text-xs text-[#CBD5E1]">Aggregate Health Pool</div>
                <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                  ₹{totalPoolCrores} Cr
                </div>
              </div>
              <div className="rounded-xl bg-[#132E53] p-4">
                <div className="text-xs text-[#CBD5E1]">Program Tier</div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  {employees >= 100 ? "Tailored Corporate" : "SME Rapid Placement"}
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-xs text-[#E2E8F0]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <span>Zero 30-day &amp; Day-1 pre-existing disease waivers structured for {employees}+ lives</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <span>Room-rent capping removed or benchmarked to Single Private A/C room</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <span>Multi-insurer quote comparison across HDFC ERGO, Bajaj, Star, ICICI &amp; PSUs</span>
              </li>
            </ul>

            <div className="mt-7">
              <Link
                href="/quote?type=corporate"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B]"
              >
                Get Comparative Insurer Quotes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
