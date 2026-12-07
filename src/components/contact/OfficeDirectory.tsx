"use client";

import React, { useState } from "react";
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

export function OfficeDirectory() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {COMPANY_CONFIG.offices.map((office) => {
        const fullAddress = `${office.addressLines.join(", ")}, ${office.state} – ${office.pinCode}`;
        const isCopied = copiedId === office.id;
        return (
          <div
            key={office.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#B91C1C]">
                  {office.badge}
                </span>
                <MapPin className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
                {office.city} Office
              </h2>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[#475569]">
                {office.addressLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
                <div>
                  {office.state} – {office.pinCode}
                </div>
              </address>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-4 text-xs">
              <a
                href={office.telHref}
                className="flex items-center gap-2 font-mono text-sm font-semibold text-[#0B1F3A] hover:text-[#B91C1C]"
              >
                <Phone className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                {office.phone}
              </a>
              <div className="flex items-center gap-2 text-[#64748B]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {office.hours}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleCopy(office.id, fullAddress)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-medium text-[#0B1F3A] hover:border-[#B91C1C]"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${office.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-medium text-[#0B1F3A] hover:border-[#B91C1C]"
                >
                  Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
