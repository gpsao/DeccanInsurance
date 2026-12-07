"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CORPORATE_GROUPS } from "@/data/solutions";

export function CorporateExplorer() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleGroups =
    activeId === "all"
      ? CORPORATE_GROUPS
      : CORPORATE_GROUPS.filter((group) => group.id === activeId);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveId("all")}
          className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
            activeId === "all"
              ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
              : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#B91C1C]"
          }`}
        >
          All Commercial Lines
        </button>
        {CORPORATE_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveId(g.id)}
            className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
              activeId === g.id
                ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#B91C1C]"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-12">
        {visibleGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-28">
            <div className="border-b border-[#E2E8F0] pb-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#B91C1C]">
                {group.subtitle}
              </div>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A]">
                {group.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
                {group.description}
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.policies.map((policy) => (
                <div
                  key={policy.code}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
                >
                  <div>
                    <span className="inline-block rounded bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#B91C1C] ring-1 ring-[#E2E8F0]">
                      {policy.code}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1F3A]">
                      {policy.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{policy.summary}</p>
                    <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#334155]">
                      {policy.keyCovers.map((cover) => (
                        <li key={cover} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C]" />
                          <span>{cover}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Ideal for: <span className="text-[#0B1F3A]">{policy.idealFor}</span>
                    </div>
                    <Link
                      href="/quote?type=corporate"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#B91C1C]"
                    >
                      Request Proposal <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
