import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RegionalFootprint() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Regional Presence"
            title="Serving Maharashtra & Karnataka In Person"
            description="Visit our dedicated advisory desks in Pune, Mumbai, and Bengaluru, or schedule an on-site corporate risk inspection across India."
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C] hover:underline"
          >
            All Office Details &amp; Map Links <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {COMPANY_CONFIG.offices.map((office) => (
            <div
              key={office.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                    {office.badge}
                  </span>
                  <MapPin className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
                  {office.city}
                </h3>
                <address className="mt-3 not-italic text-sm leading-relaxed text-[#475569]">
                  {office.addressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  <div>
                    {office.state} – {office.pinCode}
                  </div>
                </address>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs">
                <a
                  href={office.telHref}
                  className="flex items-center gap-2 font-mono font-semibold text-[#0B1F3A] hover:text-[#B91C1C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                  {office.phone}
                </a>
                <div className="flex items-center gap-2 text-[#64748B]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {office.hours}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
