"use client";

import React, { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { CLAIMS_CHECKLISTS } from "@/data/solutions";

export function ClaimsChecklistAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {CLAIMS_CHECKLISTS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.category}
            className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <div>
                  <div className="font-display text-lg font-semibold text-[#0B1F3A]">
                    {item.category}
                  </div>
                  <div className="text-xs text-[#64748B]">{item.slaTarget}</div>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen ? (
              <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#B91C1C]">
                  Standard Required Documentation
                </div>
                <ul className="mt-2.5 space-y-2 text-sm text-[#334155]">
                  {item.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B91C1C]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
