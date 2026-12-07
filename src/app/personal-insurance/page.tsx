import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, UserCheck } from "lucide-react";
import { PERSONAL_POLICIES } from "@/data/solutions";
import { PersonalNeedsHelper } from "@/components/solutions/PersonalNeedsHelper";

export const metadata: Metadata = {
  title: "Personal & Family Insurance",
  description:
    "Hand-picked Mediclaim, Term Life, Motor, Homeowner, and Personal Accident policies backed by unbiased broker advice and cashless claims support.",
};

export default function PersonalInsurancePage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Individuals &amp; Families
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
              Hand-Picked Personal Coverage With Zero Ambiguity
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Protection for over 1,00,000+ individuals across Mediclaim, Term Life, Motor, Home,
              and Personal Accident—curated for real claim payout performance, not just low
              first-year premiums.
            </p>
            <div className="mt-7">
              <Link
                href="/quote?type=personal"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
              >
                Compare Personal Plans <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-lg">
              <Image
                src="/images/family-protection.jpg"
                alt="Multi-generational Indian family enjoying peace of mind at home"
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
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <PersonalNeedsHelper />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PERSONAL_POLICIES.map((policy) => (
              <div
                key={policy.code}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div>
                  <span className="inline-block rounded bg-[#FEF2F2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#B91C1C]">
                    {policy.code}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[#0B1F3A]">
                    {policy.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{policy.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#334155]">
                    {policy.keyCovers.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <div className="text-[11px] text-[#64748B]">
                    Ideal for: <strong className="text-[#0B1F3A]">{policy.idealFor}</strong>
                  </div>
                  <Link
                    href="/quote?type=personal"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C] hover:underline"
                  >
                    Compare Quotes <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
