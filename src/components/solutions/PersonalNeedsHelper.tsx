"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";

const PROFILES = [
  {
    id: "young-pro",
    label: "Young Professional",
    recommendedHealth: "₹10 Lakh Individual + ₹25 Lakh Super Top-Up",
    recommendedLife: "15×–20× Annual Income Pure Term Cover",
    priorityNote:
      "Lock in low premiums early with zero waiting-period renewals and accidental disability income protection.",
  },
  {
    id: "growing-family",
    label: "Growing Family",
    recommendedHealth: "₹15 Lakh–₹25 Lakh Family Floater (Zero Room-Rent Cap)",
    recommendedLife: "20× Annual Income Term Cover under MWP Act",
    priorityNote:
      "Ensure maternity, restoration benefits, and critical illness riders are structured cleanly without co-pay traps.",
  },
  {
    id: "senior-parents",
    label: "Senior Parents (60+)",
    recommendedHealth: "₹10 Lakh–₹15 Lakh Dedicated Senior Health Policy",
    recommendedLife: "Focus on Liquidity & Personal Accident Shield",
    priorityNote:
      "We benchmark pre-existing disease waiting periods, daycare coverage, and cashless hospital density in Pune, Mumbai & Bengaluru.",
  },
];

export function PersonalNeedsHelper() {
  const [selected, setSelected] = useState(PROFILES[1].id);
  const current = PROFILES.find((p) => p.id === selected) ?? PROFILES[0];

  return (
    <div className="rounded-2xl border border-[#B91C1C]/40 bg-[#0B1F3A] p-6 text-white shadow-xl sm:p-8">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FCA5A5]">
        <Calculator className="h-4 w-4" aria-hidden="true" />
        Interactive Coverage Guide
      </div>
      <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
        Right-Size Your Family Protection
      </h2>
      <p className="mt-2 text-sm text-[#CBD5E1]">
        Select your life stage to view benchmark protection structures before comparing insurer quotes.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {PROFILES.map((profile) => (
          <button
            key={profile.id}
            type="button"
            onClick={() => setSelected(profile.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selected === profile.id
                ? "bg-[#B91C1C] text-white"
                : "border border-white/15 bg-[#132E53] text-[#CBD5E1] hover:border-[#B91C1C]"
            }`}
          >
            {profile.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-[#132E53]/80 p-5 sm:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#FCA5A5]">
            Suggested Health Benchmark
          </div>
          <div className="mt-1 text-base font-semibold text-white">
            {current.recommendedHealth}
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#FCA5A5]">
            Suggested Life / Protection
          </div>
          <div className="mt-1 text-base font-semibold text-white">
            {current.recommendedLife}
          </div>
        </div>
        <div className="border-t border-white/10 pt-3 text-xs leading-relaxed text-[#CBD5E1] sm:col-span-2">
          {current.priorityNote}
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/quote?type=personal"
          className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
        >
          Get Tailored Personal Quotes <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
