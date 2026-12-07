"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

type DirectoryCategory = "All" | "Core & Company" | "Insurance Solutions" | "Compliance & Legal" | "Technical & External";

interface DirectoryLink {
  title: string;
  href: string;
  category: Exclude<DirectoryCategory, "All">;
  description: string;
  external?: boolean;
}

const DIRECTORY_LINKS: DirectoryLink[] = [
  // Core & Company
  {
    title: "Home — 360° Insurance & Reinsurance Advisory",
    href: "/",
    category: "Core & Company",
    description: "Main overview with practice switcher, sector risk playbooks, GMC estimator, and insurer ecosystem.",
  },
  {
    title: "About Us — Heritage Since 2002",
    href: "/about",
    category: "Core & Company",
    description: "Mission, Mahatma Gandhi customer ethos, Composite vs. Tied Agent comparison, and company milestones.",
  },
  {
    title: "Contact & Regional Offices",
    href: "/contact",
    category: "Core & Company",
    description: "Pune (Baner), Mumbai (Tardeo), and Bengaluru (Govindraj Nagar) desks with copyable addresses and callback form.",
  },
  {
    title: "Request a Quote (3-Step Assessment Wizard)",
    href: "/quote",
    category: "Core & Company",
    description: "Interactive mandate wizard for Corporate, Personal, and Reinsurance quotes.",
  },
  {
    title: "Request a Personal Insurance Quote",
    href: "/quote?type=personal",
    category: "Core & Company",
    description: "Pre-selected Personal & Family quote flow (Mediclaim, Term Life, Motor, Home, PA).",
  },
  {
    title: "Request a Corporate Insurance Quote",
    href: "/quote?type=corporate",
    category: "Core & Company",
    description: "Pre-selected Corporate & MSME quote flow (GMC, Fire, Marine, Liability, Engineering).",
  },
  {
    title: "Request a Reinsurance Mandate",
    href: "/quote?type=reinsurance",
    category: "Core & Company",
    description: "Pre-selected Facultative, Treaty, and Enterprise Risk Consultancy intake.",
  },
  {
    title: "Site Directory (All Links)",
    href: "/site-directory",
    category: "Core & Company",
    description: "Complete searchable index of all pages, sections, regulatory disclosures, and external portals.",
  },

  // Insurance Solutions
  {
    title: "Corporate Insurance Solutions",
    href: "/corporate-insurance",
    category: "Insurance Solutions",
    description: "Commercial & enterprise risk programs across all Indian insurers.",
  },
  {
    title: "Employee Benefit Policies (GMC, GPA, WC, GTL)",
    href: "/corporate-insurance#employee-benefits",
    category: "Insurance Solutions",
    description: "Group Mediclaim, Group Personal Accident, Workmen's Compensation, and Group Term Life.",
  },
  {
    title: "Fire, Property & Marine Transit Insurance",
    href: "/corporate-insurance#fire-transport",
    category: "Insurance Solutions",
    description: "Standard Fire & Special Perils, Consequential Loss (LOP), and Marine Cargo/STOP covers.",
  },
  {
    title: "Specialty & Liability Insurance (PI, D&O, Cyber, PPL)",
    href: "/corporate-insurance#liability",
    category: "Insurance Solutions",
    description: "Professional Indemnity, Public & Product Liability, Directors & Officers, and Cyber Risk.",
  },
  {
    title: "Engineering & Project Insurance (CAR, EAR, MBD, ALOP)",
    href: "/corporate-insurance#engineering",
    category: "Insurance Solutions",
    description: "Contractors/Erection All Risk, Machinery Breakdown, Boiler, EEI, and Cold-Chain DOS.",
  },
  {
    title: "Personal & Family Insurance",
    href: "/personal-insurance",
    category: "Insurance Solutions",
    description: "Life-stage coverage guide plus Mediclaim, Term Life, Motor, Homeowner, and Personal Accident.",
  },
  {
    title: "Reinsurance & Risk Consultancy",
    href: "/reinsurance-advisory",
    category: "Insurance Solutions",
    description: "Facultative placements, Treaty structuring, External Think-Tank, and Government/Rural Schemes.",
  },
  {
    title: "Claims Advocacy & Intimation Desk",
    href: "/claims-support",
    category: "Insurance Solutions",
    description: "4-stage settlement SLA workflow, line-by-line document checklists, and online claim intimation.",
  },

  // Compliance & Legal
  {
    title: "Regulatory & Compliance Hub",
    href: "/compliance",
    category: "Compliance & Legal",
    description: "Central governance index summarizing IRDAI licensing, CIN, and Principal Officer disclosures.",
  },
  {
    title: "IRDAI Statutory Disclosures (Reg. No. 178)",
    href: "/irdai-disclosures",
    category: "Compliance & Legal",
    description: "Composite Broker license details, Code of Conduct, remuneration transparency, and solicitation notice.",
  },
  {
    title: "Privacy Policy (DPDP Act 2023 & IT Rules 2011)",
    href: "/privacy-policy",
    category: "Compliance & Legal",
    description: "Data Fiduciary practices, Data Principal rights, consent withdrawal, retention, and DPO contact.",
  },
  {
    title: "Grievance Redressal Policy & Ticket Portal",
    href: "/grievance-redressal",
    category: "Compliance & Legal",
    description: "3-tier escalation matrix, 14-day SLA, Ombudsman offices, and online complaint registration.",
  },
  {
    title: "Terms of Use",
    href: "/terms-of-use",
    category: "Compliance & Legal",
    description: "Website terms, Section 64VB notice, utmost good faith warranty, and Maharashtra jurisdiction.",
  },
  {
    title: "Cookie Policy & Consent Preferences",
    href: "/cookie-policy",
    category: "Compliance & Legal",
    description: "Essential, functional, and analytics cookie breakdown with live preference management.",
  },
  {
    title: "Legal & Solicitation Disclaimer",
    href: "/disclaimer",
    category: "Compliance & Legal",
    description: "Mandatory IRDAI solicitation disclaimer, policy wording precedence, and Section 41 rebate notice.",
  },

  // Technical & External
  {
    title: "XML Sitemap",
    href: "/sitemap.xml",
    category: "Technical & External",
    description: "Machine-readable index of all public site URLs for search engines.",
    external: true,
  },
  {
    title: "Robots Directive",
    href: "/robots.txt",
    category: "Technical & External",
    description: "Search engine crawler directives and sitemap reference.",
    external: true,
  },
  {
    title: "Site Vector Icon / Favicon",
    href: "/icon.svg",
    category: "Technical & External",
    description: "Enhanced Deccan Insurance vector brand mark served as application icon.",
    external: true,
  },
  {
    title: "IRDAI Bima Bharosa Portal",
    href: COMPANY_CONFIG.bimaBharosa.portalUrl,
    category: "Technical & External",
    description: "Official IRDAI policyholder grievance escalation portal (Toll-Free: 155255 / 1800 4254 732).",
    external: true,
  },
  {
    title: "Deccan Insurance on LinkedIn",
    href: COMPANY_CONFIG.social.linkedin,
    category: "Technical & External",
    description: "Official corporate LinkedIn profile for Deccan Insurance & Reinsurance Brokers Pvt. Ltd.",
    external: true,
  },
];

const CATEGORIES: DirectoryCategory[] = [
  "All",
  "Core & Company",
  "Insurance Solutions",
  "Compliance & Legal",
  "Technical & External",
];

export function SiteDirectoryExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DirectoryCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORY_LINKS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const groupedCategories = (
    category === "All"
      ? (["Core & Company", "Insurance Solutions", "Compliance & Legal", "Technical & External"] as const)
      : [category]
  ).filter((cat) => filtered.some((item) => item.category === cat));

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter links by keyword or path (e.g. GMC, privacy, /quote)..."
            aria-label="Filter site links"
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#0B1F3A] placeholder:text-[#64748B]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                category === cat
                  ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0B1F3A]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="font-mono text-xs text-[#64748B]">
        Showing <strong className="text-[#0B1F3A]">{filtered.length}</strong> of{" "}
        {DIRECTORY_LINKS.length} total links
      </div>

      {/* Grouped Link Cards */}
      {groupedCategories.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#475569]">
          No links matched &ldquo;{query}&rdquo;. Clear the search filter to view all pages.
        </div>
      ) : (
        <div className="space-y-10">
          {groupedCategories.map((group) => {
            const items = filtered.filter((item) => item.category === group);
            return (
              <section key={group} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">{group}</h2>
                  <span className="rounded-full bg-[#FEF2F2] px-3 py-1 font-mono text-xs font-semibold text-[#B91C1C]">
                    {items.length} links
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {items.map((item) => {
                    const cardContent = (
                      <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 transition-all hover:border-[#0B1F3A]/40 hover:shadow-sm">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-base font-bold text-[#0B1F3A] group-hover:text-[#B91C1C]">
                              {item.title}
                            </h3>
                            {item.external ? (
                              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                            ) : (
                              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-3 border-t border-[#F1F5F9] pt-2.5 font-mono text-[11px] text-[#64748B]">
                          {item.href}
                        </div>
                      </div>
                    );

                    if (item.external) {
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block h-full"
                        >
                          {cardContent}
                        </a>
                      );
                    }

                    return (
                      <Link key={item.href} href={item.href} className="group block h-full">
                        {cardContent}
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
