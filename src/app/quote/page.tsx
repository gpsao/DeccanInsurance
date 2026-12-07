import type { Metadata } from "next";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { QuoteWizard } from "@/components/forms/QuoteWizard";

export const metadata: Metadata = {
  title: "Request a Quote & Risk Assessment",
  description:
    "Request comparative insurance quotes across Life, General, Employee Benefits, or Reinsurance from Deccan Insurance (IRDAI Reg. No. 178).",
};

interface QuotePageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const params = await searchParams;
  const rawType = params.type;
  const initialMandate =
    rawType === "personal" || rawType === "reinsurance" || rawType === "corporate"
      ? rawType
      : "corporate";

  return (
    <div className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Unbiased Multi-Insurer Advisory
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
            Request a Custom Risk &amp; Policy Quote
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Complete this 3-step assessment so our Composite Broking team can benchmark terms,
            exclusions, and premiums across India&apos;s leading underwriters.
          </p>

          <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Why Mandate Deccan Insurance?
            </h2>
            <ul className="space-y-3 text-sm text-[#334155]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>Side-by-side policy wording comparisons without hidden sub-limits</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>Zero brokerage surcharge on standard retail insurance placements</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>Dedicated regional relationship &amp; claims desk (Pune, Mumbai, BLR)</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
              <Lock className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span>
                Protected under the DPDP Act, 2023 • IRDAI Reg. No. {COMPANY_CONFIG.irdai.regNo}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuoteWizard initialMandate={initialMandate} />
        </div>
      </div>
    </div>
  );
}
