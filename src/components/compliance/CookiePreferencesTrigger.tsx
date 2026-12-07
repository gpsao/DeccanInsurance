"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";

export function CookiePreferencesTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("deccan:open-cookie-settings"))}
      className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E53]"
    >
      <SlidersHorizontal className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
      Manage Cookie Preferences
    </button>
  );
}
