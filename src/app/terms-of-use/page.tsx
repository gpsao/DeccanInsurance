import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Website Terms of Use and advisory engagement conditions for Deccan Insurance & Reinsurance Brokers Pvt. Ltd.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPageShell
      eyebrow="Website & Brokerage Terms"
      title="Terms of Use"
      subtitle={`Conditions governing your access to ${COMPANY_CONFIG.websiteUrl} and informational resources published by ${COMPANY_CONFIG.legalName}.`}
      activePath="/terms-of-use"
    >
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. Acceptance &amp; Regulatory Capacity
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          By accessing this website, you agree to these Terms of Use.{" "}
          {COMPANY_CONFIG.legalName} operates as an IRDAI-licensed Composite Insurance &amp;
          Reinsurance Broker (Reg. No. {COMPANY_CONFIG.irdai.regNo}) and is not an insurance
          underwriter. Policy issuance, risk acceptance, and claim payouts remain governed by the
          underwriting insurer&apos;s contract.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Informational Nature &amp; Mandate Requirement
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          Product summaries, coverage matrices, and benchmark illustrations on this portal are
          general educational resources and do not constitute an offer or binding insurance cover.
          Coverage becomes effective only after formal proposal submission, underwriting acceptance,
          and premium realization by the chosen insurer in accordance with Section 64VB of the
          Insurance Act, 1938.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          3. Accurate Disclosure Duty (Utmost Good Faith)
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          Insurance contracts operate on the principle of <em>Uberrimae Fidei</em> (utmost good
          faith). Users submitting quote or claim forms warrant that all material facts, loss
          histories, and KYC details provided are complete and accurate.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          4. Intellectual Property &amp; Governing Law
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          All website text, layout designs, and advisory materials belong to{" "}
          {COMPANY_CONFIG.legalName} unless attributed to respective partner insurers. These Terms
          are governed by the laws of India, subject to the exclusive jurisdiction of competent
          courts in Maharashtra (Mumbai / Pune).
        </p>
      </section>
    </LegalPageShell>
  );
}
