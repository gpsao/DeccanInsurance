import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_CONFIG } from "@/config/company";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";

export const metadata: Metadata = {
  title: "IRDAI Statutory Disclosures",
  description:
    "Official IRDAI Composite Broker registration details (Reg. No. 178), CIN, Principal Officer, Code of Conduct, and remuneration disclosures.",
};

const TOC = [
  { id: "registration", label: "1. Broker Registration & Corporate Identity" },
  { id: "scope", label: "2. Composite Broker Scope of Services" },
  { id: "conduct", label: "3. Code of Conduct (IRDAI Regulations 2018)" },
  { id: "remuneration", label: "4. Remuneration & Conflict of Interest" },
  { id: "solicitation", label: "5. Mandatory Solicitation Notice" },
];

export default function IrdaDisclosuresPage() {
  return (
    <LegalPageShell
      eyebrow="IRDAI (Insurance Brokers) Regulations, 2018"
      title="IRDAI Statutory & Regulatory Disclosures"
      subtitle="Mandatory institutional transparency disclosures published in accordance with Insurance Regulatory and Development Authority of India guidelines."
      activePath="/irdai-disclosures"
      toc={TOC}
    >
      <section id="registration" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. Broker Registration &amp; Corporate Identity
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr className="bg-[#F8FAFC]">
                <th className="w-1/3 px-4 py-3 font-semibold text-[#0B1F3A]">Registered Entity</th>
                <td className="px-4 py-3 text-[#334155]">{COMPANY_CONFIG.legalName}</td>
              </tr>
              <tr>
                <th className="px-4 py-3 font-semibold text-[#0B1F3A]">IRDAI Registration No.</th>
                <td className="px-4 py-3 font-mono font-semibold text-[#0B1F3A]">
                  {COMPANY_CONFIG.irdai.regNo}
                </td>
              </tr>
              <tr className="bg-[#F8FAFC]">
                <th className="px-4 py-3 font-semibold text-[#0B1F3A]">Broker Category</th>
                <td className="px-4 py-3 text-[#334155]">{COMPANY_CONFIG.irdai.category}</td>
              </tr>
              <tr>
                <th className="px-4 py-3 font-semibold text-[#0B1F3A]">License Status</th>
                <td className="px-4 py-3 text-[#334155]">{COMPANY_CONFIG.irdai.validityStatus}</td>
              </tr>
              <tr className="bg-[#F8FAFC]">
                <th className="px-4 py-3 font-semibold text-[#0B1F3A]">Corporate Identity (CIN)</th>
                <td className="px-4 py-3 font-mono text-[#334155]">{COMPANY_CONFIG.cin}</td>
              </tr>
              <tr>
                <th className="px-4 py-3 font-semibold text-[#0B1F3A]">Principal Officer</th>
                <td className="px-4 py-3 text-[#334155]">
                  {COMPANY_CONFIG.irdai.principalOfficer.name} (
                  {COMPANY_CONFIG.irdai.principalOfficer.designation})
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="scope" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Composite Broker Scope of Services
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          As a licensed Composite Insurance &amp; Reinsurance Broker, Deccan Insurance is authorized
          to arrange both <strong>Direct Insurance</strong> (Life and General/Health classes) for
          retail and corporate clients, as well as <strong>Reinsurance Placements</strong>{" "}
          (Facultative and Treaty) for insurers across domestic and international markets.
        </p>
      </section>

      <section id="conduct" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          3. Code of Conduct Highlights
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
          <li>
            Always act in the best interest of the policyholder and provide unbiased, factual
            comparisons across insurers.
          </li>
          <li>
            Explain material policy terms, exclusions, waiting periods, deductibles, and warranties
            prior to placement.
          </li>
          <li>
            Never issue misleading illustrations, promise non-contractual claim outcomes, or offer
            prohibited rebates under Section 41 of the Insurance Act, 1938.
          </li>
          <li>
            Provide prompt assistance during policy servicing, endorsements, and claim settlement.
          </li>
        </ul>
      </section>

      <section id="remuneration" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          4. Remuneration &amp; Conflict of Interest
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          For standard insurance placements, Deccan Insurance is remunerated via brokerage/commission
          paid by the underwriting insurer within ceilings regulated by IRDAI. Any separate risk
          consultancy or fee-based advisory mandate is agreed transparently in writing beforehand.
          We maintain independence from any single insurer group.
        </p>
      </section>

      <section id="solicitation" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          5. Mandatory Solicitation &amp; Grievance Notice
        </h2>
        <p className="rounded-xl border border-[#B91C1C]/40 bg-[#F8FAFC] p-4 text-sm font-medium text-[#0B1F3A]">
          {COMPANY_CONFIG.irdai.solicitationNotice}
        </p>
        <p className="text-sm text-[#475569]">
          For policyholder complaints or escalations, please visit our{" "}
          <Link href="/grievance-redressal" className="font-semibold underline text-[#0B1F3A]">
            Grievance Redressal Portal
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
