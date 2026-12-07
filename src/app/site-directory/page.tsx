import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { SiteDirectoryExplorer } from "@/components/directory/SiteDirectoryExplorer";

export const metadata: Metadata = {
  title: "Site Directory — All Links",
  description:
    "Complete directory of all pages, insurance practice areas, quote wizards, regulatory disclosures, and statutory portals for Deccan Insurance.",
};

export default function SiteDirectoryPage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#0B1F3A] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Complete Navigation Index
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Site Directory &amp; All Portal Links
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Quick access to every page, practice anchor, quote workflow, and statutory compliance
            document across {COMPANY_CONFIG.legalName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SiteDirectoryExplorer />
        </div>
      </section>
    </div>
  );
}
