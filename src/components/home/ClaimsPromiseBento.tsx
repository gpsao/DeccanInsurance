import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, FileCheck2, ShieldAlert } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ClaimsPromiseBento() {
  return (
    <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Claims Advocacy"
            title="Insurance Is Proven at the Moment of Claim"
            description="Buying a policy is only half the contract. Our advocacy team stays embedded with you through documentation, surveyor alignment, and final settlement."
          />
          <Link
            href="/claims-support"
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#132E53]"
          >
            Open Claims Hub <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Editorial Photo + Quote Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm lg:col-span-6">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/claims-desk.jpg"
                alt="Deccan Insurance claims specialist reviewing settlement documentation with a client"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <blockquote className="font-display text-xl font-semibold leading-snug text-[#0B1F3A]">
                &ldquo;We would rather under-promise and over-deliver. We will be with you in
                moments of crisis and strive to render prompt, efficient, and speedy service.&rdquo;
              </blockquote>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Inspired by Mahatma Gandhi&apos;s customer-first ethos, our advisory mandate
                prioritizes claim-worthiness before policy issuance.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B91C1C] hover:underline"
              >
                Read Our Heritage &amp; Mission <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Feature Stack */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#B91C1C]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B1F3A]">
                Rapid Intimation &amp; Triage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Immediate claim notification workflows for hospitalization, fire, transit, and
                machinery breakdown losses.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#B91C1C]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B1F3A]">
                Zero-Friction Checklists
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Line-by-line documentation kits prepared upfront so TPA or surveyor queries never
                stall payouts.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#0B1F3A] p-6 text-white shadow-sm sm:col-span-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FCA5A5]">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    IRDAI Statutory Accountability
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    Transparent Grievance &amp; Bima Bharosa Escalation
                  </h3>
                  <p className="mt-1 text-sm text-[#CBD5E1]">
                    Full 3-tier grievance redressal, DPDP Act 2023 privacy governance, and composite
                    broker disclosures.
                  </p>
                </div>
                <Link
                  href="/compliance"
                  className="shrink-0 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:bg-[#F8FAFC]"
                >
                  Compliance Hub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
