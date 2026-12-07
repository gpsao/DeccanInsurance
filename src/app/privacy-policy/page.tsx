import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { DPDP_RIGHTS } from "@/data/compliance";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act 2023)",
  description:
    "Privacy Policy of Deccan Insurance & Reinsurance Brokers Pvt. Ltd. aligned with India's Digital Personal Data Protection Act, 2023 and IT Rules, 2011.",
};

const TOC = [
  { id: "scope", label: "1. Scope & Data Fiduciary Identity" },
  { id: "collection", label: "2. Personal Data We Collect" },
  { id: "purpose", label: "3. Purpose & Lawful Processing" },
  { id: "sharing", label: "4. Disclosures to Insurers & Regulators" },
  { id: "rights", label: "5. Your Rights Under DPDP Act 2023" },
  { id: "security", label: "6. Security & Retention" },
  { id: "dpo", label: "7. Data Protection & Grievance Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Digital Personal Data Protection Act, 2023"
      title="Privacy Policy"
      subtitle={`How ${COMPANY_CONFIG.legalName} collects, processes, safeguards, and honors your rights over personal and sensitive insurance data.`}
      activePath="/privacy-policy"
      toc={TOC}
    >
      <section id="scope" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. Scope &amp; Data Fiduciary Identity
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          This Privacy Policy governs personal data processed by{" "}
          <strong>{COMPANY_CONFIG.legalName}</strong> (CIN: {COMPANY_CONFIG.cin}, IRDAI Composite
          Broker Reg. No. {COMPANY_CONFIG.irdai.regNo}) acting as a Data Fiduciary under the{" "}
          <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the{" "}
          <strong>
            Information Technology (Reasonable Security Practices and Procedures and Sensitive
            Personal Data or Information) Rules, 2011
          </strong>
          .
        </p>
      </section>

      <section id="collection" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Personal Data We Collect
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
          <li>
            <strong>Identity &amp; Contact Information:</strong> Name, organization, corporate role,
            city, phone number, email address, and KYC particulars required by IRDAI/insurers.
          </li>
          <li>
            <strong>Risk &amp; Underwriting Data:</strong> Asset schedules, employee census data
            (for GMC/GPA/GTL), vehicle registration details, or health disclosures submitted for
            quotations.
          </li>
          <li>
            <strong>Claims &amp; Grievance Records:</strong> Policy numbers, hospitalization or loss
            narratives, survey documents, and bank NEFT details submitted directly to process claims
            or statutory complaints.
          </li>
          <li>
            <strong>Technical Metadata:</strong> Security logs and consent preferences strictly
            necessary for form integrity (subject to your Cookie settings).
          </li>
        </ul>
      </section>

      <section id="purpose" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          3. Purpose &amp; Lawful Basis of Processing
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          We process personal data solely on the basis of your explicit, informed consent or
          statutory obligations under IRDAI regulations for:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#334155]">
          <li>Preparing comparative insurance and reinsurance quotes across licensed underwriters;</li>
          <li>Policy placement, endorsements, renewals, and risk inspections;</li>
          <li>Claims intimation, TPA coordination, and settlement advocacy;</li>
          <li>Statutory record-keeping, AML/KYC compliance, and grievance redressal.</li>
        </ul>
      </section>

      <section id="sharing" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          4. Disclosures to Insurers, TPAs &amp; Regulators
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          We never sell personal data to third-party marketers. Data is shared strictly on a
          need-to-know basis with IRDAI-licensed insurers, Third-Party Administrators (TPAs),
          licensed surveyors, reinsurers (for facultative/treaty placements), or regulatory bodies
          such as IRDAI and law enforcement when mandated by Indian law.
        </p>
      </section>

      <section id="rights" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          5. Your Rights as a Data Principal (DPDP Act 2023)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {DPDP_RIGHTS.map((right) => (
            <div
              key={right.title}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div className="text-sm font-semibold text-[#0B1F3A]">{right.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{right.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="security" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          6. Data Security &amp; Retention
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          We apply transport encryption (HTTPS/TLS), strict access controls, and input validation
          safeguards. Personal data is retained only as long as necessary to fulfill your brokerage
          mandate or meet mandatory statutory retention periods prescribed under IRDAI (Insurance
          Brokers) Regulations, 2018 and Indian tax/corporate statutes.
        </p>
      </section>

      <section id="dpo" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          7. Data Protection &amp; Privacy Contact
        </h2>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm text-[#334155]">
          <div>
            <strong>Privacy &amp; Data Protection Desk:</strong>{" "}
            <span className="font-mono">{COMPANY_CONFIG.emails.privacy}</span>
          </div>
          <div className="mt-1">
            <strong>Postal Address:</strong> 201, Mont Vert Zenith, Baner Road, Baner, Pune –
            411045, Maharashtra
          </div>
          <div className="mt-1">
            <strong>Phone:</strong>{" "}
            <span className="font-mono">{COMPANY_CONFIG.offices[0].phone}</span>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
