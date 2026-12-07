import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { CoveragePillarsSection } from "@/components/home/CoveragePillarsSection";
import { IndustryVerticals } from "@/components/home/IndustryVerticals";
import { CoverageEstimator } from "@/components/home/CoverageEstimator";
import { ClaimsPromiseBento } from "@/components/home/ClaimsPromiseBento";
import { StoryInNumbers } from "@/components/home/StoryInNumbers";
import { PartnersShowcase } from "@/components/home/PartnersShowcase";
import { RegionalFootprint } from "@/components/home/RegionalFootprint";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoveragePillarsSection />
      <IndustryVerticals />
      <CoverageEstimator />
      <ClaimsPromiseBento />
      <StoryInNumbers />
      <PartnersShowcase />
      <RegionalFootprint />

      {/* Final Conversion Band */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Unbiased Policy Audit &amp; Placement
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A] sm:text-4xl">
              Ready to Benchmark Your Current Policies?
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Share your renewal schedule or coverage goals. Our composite advisory desk compares
              wordings, exclusions, and claim track records across India&apos;s top insurers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#991B1B]"
            >
              Request Custom Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
            >
              Speak With an Advisor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
