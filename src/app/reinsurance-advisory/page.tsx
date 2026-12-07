import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Landmark } from "lucide-react";
import { REINSURANCE_SERVICES } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Reinsurance & Risk Consultancy",
  description:
    "Facultative and Treaty reinsurance placements, enterprise risk management, and external think-tank advisory across domestic and international markets.",
};

export default function ReinsuranceAdvisoryPage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            Composite Reinsurance &amp; Consultancy
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Facultative Capacity, Treaty Design &amp; External Risk Think-Tank
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            As an IRDAI-licensed Composite Broker (Reg. No. 178), Deccan Insurance structures
            complex reinsurance placements and provides independent risk consultancy across Indian
            and global markets.
          </p>
          <div className="mt-7">
            <Link
              href="/quote?type=reinsurance"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
            >
              Initiate Reinsurance Mandate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {REINSURANCE_SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                  {service.code}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{service.description}</p>
                <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-4 text-xs text-[#334155]">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#B91C1C]">
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                  Public-Interest &amp; Mass Scheme Stewardship
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                  Urban &amp; Rural Government Insurance Programs
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Beyond corporate and treaty placements, Deccan Insurance has successfully led
                  Government Insurance Schemes delivering seamless protection across both urban and
                  rural demographics.
                </p>
              </div>
              <Link
                href="/contact"
                className="shrink-0 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53]"
              >
                Connect With Advisory Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
