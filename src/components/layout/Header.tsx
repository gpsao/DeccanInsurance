"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Globe2,
  HeartHandshake,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

const SOLUTIONS_MENU = [
  {
    href: "/corporate-insurance",
    title: "Corporate Insurance",
    description: "Employee Benefits (GMC/GPA/GTL), Fire, Marine, Liability & Engineering.",
    icon: Building2,
  },
  {
    href: "/personal-insurance",
    title: "Personal & Family",
    description: "Mediclaim, Pure Term Life, Motor, Homeowner & Personal Accident.",
    icon: UserCheck,
  },
  {
    href: "/reinsurance-advisory",
    title: "Reinsurance & Advisory",
    description: "Facultative & Treaty placements and enterprise risk think-tank.",
    icon: Globe2,
  },
  {
    href: "/claims-support",
    title: "Claims Advocacy",
    description: "24×7 claims escalation, document checklists & live intimation.",
    icon: HeartHandshake,
  },
];

const QUICK_LINES = [
  { label: "Group Mediclaim (GMC)", href: "/corporate-insurance#employee-benefits" },
  { label: "Fire & Marine Transit", href: "/corporate-insurance#fire-transport" },
  { label: "D&O, Cyber & PI Liability", href: "/corporate-insurance#liability" },
  { label: "Engineering (CAR / EAR)", href: "/corporate-insurance#engineering" },
];

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isSolutionActive =
    pathname.startsWith("/corporate-insurance") ||
    pathname.startsWith("/personal-insurance") ||
    pathname.startsWith("/reinsurance-advisory") ||
    pathname.startsWith("/claims-support");

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Executive Navy Statutory Micro-Bar */}
      <div className="bg-[#0B1F3A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FCA5A5]" aria-hidden="true" />
            <span className="font-mono tracking-wide text-[#E2E8F0]">
              IRDAI Reg. No. {COMPANY_CONFIG.irdai.regNo} • Composite Broker • Est.{" "}
              {COMPANY_CONFIG.foundedYear}
            </span>
          </div>
          <div className="hidden items-center gap-6 sm:flex">
            <Link
              href="/claims-support"
              className="text-[#CBD5E1] transition-colors hover:text-white"
            >
              24×7 Claims Desk
            </Link>
            <Link
              href="/grievance-redressal"
              className="text-[#CBD5E1] transition-colors hover:text-white"
            >
              Grievance Redressal
            </Link>
            <Link
              href="/irdai-disclosures"
              className="font-medium text-white underline decoration-[#B91C1C] decoration-2 underline-offset-4 hover:text-[#FCA5A5]"
            >
              IRDAI Disclosures
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation */}
      <div className="border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-white shadow-sm transition-transform group-hover:scale-[1.03]">
              <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M18 3L5 8.5V17.5C5 25.4 10.55 31.6 18 33.5C25.45 31.6 31 25.4 31 17.5V8.5L18 3Z"
                  stroke="#B91C1C"
                  strokeWidth="2.2"
                />
                <path
                  d="M13 13H18.5C21.5 13 23.5 15 23.5 18C23.5 21 21.5 23 18.5 23H13V13Z"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-tight text-[#0B1F3A]">
                Deccan Insurance
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                &amp; Reinsurance Brokers
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isSolutionActive || megaOpen
                    ? "bg-[#F8FAFC] text-[#B91C1C]"
                    : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
                }`}
              >
                Solutions
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                />
              </button>

              {megaOpen ? (
                <div className="absolute left-0 top-full mt-3 w-[680px] rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xl">
                  <div className="grid grid-cols-12 gap-5">
                    <div className="col-span-8 space-y-2">
                      <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B91C1C]">
                        Core Broking Practices
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {SOLUTIONS_MENU.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="group flex items-start gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC]"
                            >
                              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-white group-hover:bg-[#B91C1C]">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-[#0B1F3A]">
                                  {item.title}
                                </div>
                                <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="col-span-4 rounded-xl bg-[#F8FAFC] p-4">
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0B1F3A]">
                        Popular Covers
                      </div>
                      <ul className="mt-3 space-y-2 text-xs font-medium text-[#334155]">
                        {QUICK_LINES.map((line) => (
                          <li key={line.href}>
                            <Link
                              href={line.href}
                              className="flex items-center justify-between rounded-md py-1 hover:text-[#B91C1C]"
                            >
                              <span>{line.label}</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                        <Link
                          href="/quote"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C] hover:underline"
                        >
                          Launch Quote Wizard <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/claims-support"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname === "/claims-support"
                  ? "bg-[#F8FAFC] text-[#B91C1C]"
                  : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
              }`}
            >
              Claims
            </Link>
            <Link
              href="/about"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname === "/about"
                  ? "bg-[#F8FAFC] text-[#B91C1C]"
                  : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/compliance"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname === "/compliance" ||
                pathname === "/privacy-policy" ||
                pathname === "/irdai-disclosures" ||
                pathname === "/grievance-redressal"
                  ? "bg-[#F8FAFC] text-[#B91C1C]"
                  : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
              }`}
            >
              Compliance
            </Link>
            <Link
              href="/contact"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname === "/contact"
                  ? "bg-[#F8FAFC] text-[#B91C1C]"
                  : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Primary Heritage Crimson CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/quote"
              className="hidden items-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B] sm:inline-flex"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B1F3A] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="border-t border-[#E2E8F0] bg-white px-4 py-5 lg:hidden">
            <div className="space-y-4">
              <div>
                <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B91C1C]">
                  Insurance Solutions
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {SOLUTIONS_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#0B1F3A]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-[#E2E8F0] pt-4 text-sm font-medium text-[#334155]">
                <Link href="/about" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  About Us
                </Link>
                <Link href="/contact" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  Offices &amp; Contact
                </Link>
                <Link href="/compliance" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  Compliance Hub
                </Link>
                <Link href="/privacy-policy" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  Privacy Policy
                </Link>
                <Link href="/irdai-disclosures" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  IRDAI Disclosures
                </Link>
                <Link href="/grievance-redressal" className="rounded-md px-2 py-1.5 hover:bg-[#F8FAFC]">
                  Grievance Redressal
                </Link>
              </div>
              <Link
                href="/quote"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-3 text-sm font-semibold text-white"
              >
                Request Custom Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
