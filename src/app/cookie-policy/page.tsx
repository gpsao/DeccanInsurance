import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { LegalPageShell } from "@/components/compliance/LegalPageShell";
import { CookiePreferencesTrigger } from "@/components/compliance/CookiePreferencesTrigger";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Details of essential, functional, and analytics cookies used on the Deccan Insurance platform and consent preferences.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Consent & Tracking Transparency"
      title="Cookie Policy"
      subtitle={`How ${COMPANY_CONFIG.shortName} uses cookies and browser storage to ensure secure forms and remember your preferences.`}
      activePath="/cookie-policy"
    >
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          1. Categories of Cookies Used
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Purpose</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
              <tr>
                <td className="px-4 py-3 font-semibold">Strictly Necessary</td>
                <td className="px-4 py-3">
                  Stores your DPDP cookie preference (`deccan_cookie_consent_v1`) and maintains
                  form submission integrity.
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#0F766E]">Always Active</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold">Functional</td>
                <td className="px-4 py-3">
                  Remembers preferred office region or coverage selections during navigation.
                </td>
                <td className="px-4 py-3 font-mono text-xs">Opt-In / Configurable</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold">Analytics</td>
                <td className="px-4 py-3">
                  Measures aggregate site performance and navigation usability without profiling.
                </td>
                <td className="px-4 py-3 font-mono text-xs">Opt-In Only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          2. Modify or Withdraw Consent Anytime
        </h2>
        <p className="text-sm leading-relaxed text-[#334155]">
          You may update or withdraw optional cookie permissions at any time using our preference
          center below:
        </p>
        <div className="pt-1">
          <CookiePreferencesTrigger />
        </div>
      </section>
    </LegalPageShell>
  );
}
