"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent("deccan:open-cookie-settings"));
  };

  return (
    <footer className="border-t border-[#1E3A5F] bg-[#0B1F3A] text-white">
      {/* Statutory Notice Ribbon */}
      <div className="border-b border-white/10 bg-[#061326]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-white">
            {COMPANY_CONFIG.irdai.solicitationNotice}
          </p>
          <span className="shrink-0 font-mono text-[11px] text-[#94A3B8]">
            CIN: {COMPANY_CONFIG.cin}
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11 shrink-0 drop-shadow-sm" />
            <div>
              <div className="font-display text-lg font-bold text-white">
                {COMPANY_CONFIG.shortName}
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                &amp; Reinsurance Brokers Pvt. Ltd.
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
            One of India&apos;s early Composite Insurance &amp; Reinsurance Brokers since{" "}
            {COMPANY_CONFIG.foundedLabel}. Delivering tailored risk placement and swift, fair claims
            advocacy across Life, General, and Reinsurance lines.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#132E53] px-3.5 py-2 text-xs text-white">
            <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            <span className="font-mono font-semibold">
              IRDAI Reg. No. {COMPANY_CONFIG.irdai.regNo}
            </span>
            <span className="text-white/30">•</span>
            <span className="text-[#CBD5E1]">Composite Broker</span>
          </div>

          <div className="mt-5">
            <a
              href={COMPANY_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FCA5A5]"
            >
              Connect on LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Solutions Column */}
        <div className="lg:col-span-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            Solutions
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
            <li>
              <Link href="/corporate-insurance" className="hover:text-white">
                Corporate Insurance
              </Link>
            </li>
            <li>
              <Link href="/personal-insurance" className="hover:text-white">
                Personal Insurance
              </Link>
            </li>
            <li>
              <Link href="/reinsurance-advisory" className="hover:text-white">
                Reinsurance &amp; Advisory
              </Link>
            </li>
            <li>
              <Link href="/claims-support" className="hover:text-white">
                Claims Advocacy
              </Link>
            </li>
            <li>
              <Link href="/quote" className="hover:text-white">
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>

        {/* Statutory & Compliance Column */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            Compliance &amp; Legal
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
            <li>
              <Link href="/compliance" className="hover:text-white">
                Regulatory &amp; Compliance Hub
              </Link>
            </li>
            <li>
              <Link href="/irdai-disclosures" className="hover:text-white">
                IRDAI Statutory Disclosures
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy (DPDP Act 2023)
              </Link>
            </li>
            <li>
              <Link href="/grievance-redressal" className="hover:text-white">
                Grievance Redressal Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-use" className="hover:text-white">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:text-white">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-white">
                Solicitation Disclaimer
              </Link>
            </li>
          </ul>
        </div>

        {/* Regional Offices Column */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            Regional Offices
          </h3>
          <ul className="mt-4 space-y-4 text-xs leading-relaxed text-[#CBD5E1]">
            {COMPANY_CONFIG.offices.map((office) => (
              <li key={office.id} className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#FCA5A5]" aria-hidden="true" />
                  <span>{office.city}</span>
                </div>
                <p className="text-[#94A3B8]">
                  {office.addressLines[0]}, {office.state} – {office.pinCode}
                </p>
                <a
                  href={office.telHref}
                  className="inline-flex items-center gap-1 font-mono text-white hover:text-[#FCA5A5]"
                >
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  {office.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY_CONFIG.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/site-directory" className="hover:text-white">
              Site Directory (All Links)
            </Link>
            <a
              href={COMPANY_CONFIG.bimaBharosa.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              IRDAI Bima Bharosa Portal
            </a>
            <button
              type="button"
              onClick={openCookieSettings}
              className="cursor-pointer underline decoration-[#B91C1C] underline-offset-4 hover:text-white"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
