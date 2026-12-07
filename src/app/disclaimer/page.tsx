import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";

export const metadata: Metadata = {
  title: "Legal & Solicitation Disclaimer",
  description:
    "IRDAI solicitation disclaimer, policy wording precedence, and limitation notice for Deccan Insurance & Reinsurance Brokers Pvt. Ltd.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      eyebrow="Statutory Notice"
      title="Legal & Solicitation Disclaimer"
      subtitle="Important regulatory notices regarding insurance solicitation, product descriptions, and third-party insurer links."
      activePath="/disclaimer"
    >
      <div className="rounded-xl border border-[#B91C1C]/50 bg-[#F8FAFC] p-5 text-sm font-medium leading-relaxed text-[#0B1F3A]">
        {COMPANY_CONFIG.irdai.solicitationNotice}
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. Precedence of Policy Wordings
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          All descriptions of Personal, Corporate, and Reinsurance coverages on this website are
          concise summaries prepared for client orientation. In the event of any interpretation
          difference, the exact terms, conditions, exclusions, and endorsements issued in the
          underwriting insurer&apos;s official policy schedule shall prevail.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Indicative Benchmarks &amp; Partner Trademarks
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          Coverage illustrations in our Needs Helper or Quote Wizard are indicative only and depend
          on underwriter risk assessment. Partner insurer names displayed on this site remain the
          intellectual property of their respective companies and reflect active market placement
          relationships.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          3. Prohibition of Rebates (Section 41, Insurance Act, 1938)
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          No person shall allow or offer to allow, either directly or indirectly, as an inducement to
          any person to take out or renew or continue an insurance policy in India, any rebate of
          the whole or part of the commission payable or any rebate of the premium shown on the
          policy, except as allowed under published insurer prospectuses.
        </p>
      </section>
    </LegalPageShell>
  );
}
