import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { OfficeDirectory } from "@/components/contact/OfficeDirectory";
import { QuoteWizard } from "@/components/forms/QuoteWizard";

export const metadata: Metadata = {
  title: "Contact & Regional Offices",
  description:
    "Connect with Deccan Insurance offices in Pune (Baner), Mumbai (Tardeo), and Bengaluru (Govindraj Nagar) or submit an advisory enquiry.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Maharashtra &amp; Karnataka Presence
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Reach Our Advisory &amp; Claims Desks
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Connect directly with our Pune, Mumbai, or Bengaluru teams, or submit an enquiry
            below. Statutory grievances can be logged via our{" "}
            <a href="/grievance-redressal" className="underline text-white">
              Grievance Redressal Portal
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <OfficeDirectory />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                Direct Enquiry
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                Request an Advisory Callback
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Share your requirement using the guided form. For official regulatory or privacy
                requests, reach our dedicated desks:
              </p>
              <div className="space-y-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-xs text-[#334155] shadow-xs">
                <div>
                  <span className="font-semibold text-[#0B1F3A]">General Advisory:</span>{" "}
                  <span className="font-mono">{COMPANY_CONFIG.emails.general}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Claims Desk:</span>{" "}
                  <span className="font-mono">{COMPANY_CONFIG.emails.claims}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Grievance Officer:</span>{" "}
                  <span className="font-mono">{COMPANY_CONFIG.emails.grievance}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0B1F3A]">Data Privacy (DPDP):</span>{" "}
                  <span className="font-mono">{COMPANY_CONFIG.emails.privacy}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteWizard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
