import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { CorporateExplorer } from "@/components/solutions/CorporateExplorer";

export const metadata: Metadata = {
  title: "Corporate Insurance Solutions",
  description:
    "Customised corporate risk programs: Employee Benefits (GMC, GPA, WC, GTL), Fire & Marine, Liability (PI, D&O, Cyber), and Engineering insurance.",
};

export default function CorporateInsurancePage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Commercial &amp; Enterprise Risk
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
              Corporate Insurance Engineered for Business Continuity
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              We audit existing policy schedules, eliminate coverage gaps, benchmark quotes across
              India&apos;s leading underwriters, and manage end-to-end claims.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/quote?type=corporate"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#991B1B]"
              >
                Request Corporate Proposal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reinsurance-advisory"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
              >
                Mega Risk &amp; Reinsurance
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-lg">
              <Image
                src="/images/corporate-risk.jpg"
                alt="Modern industrial manufacturing plant and maritime container port infrastructure"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CorporateExplorer />
        </div>
      </section>
    </div>
  );
}
