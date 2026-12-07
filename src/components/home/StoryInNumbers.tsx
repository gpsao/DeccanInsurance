import React from "react";
import { Award, Briefcase, CheckCircle, Compass, HeartHandshake, Scale } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { AnimatedCounter } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ADVANTAGES = [
  {
    icon: Award,
    title: "Founded in January 2002",
    description:
      "One of India's earliest IRDAI-licensed Composite Insurance & Reinsurance Brokers with multi-cycle underwriting depth.",
  },
  {
    icon: HeartHandshake,
    title: "Swift & Fair Claims Advocacy",
    description:
      "We stand beside policyholders at the moment of loss—coordinating surveyors, TPAs, and underwriters for fair settlements.",
  },
  {
    icon: Compass,
    title: "Pune, Mumbai & Bengaluru",
    description:
      "Direct regional presence across Maharashtra and Karnataka serving MSMEs, manufacturing hubs, and technology enterprises.",
  },
  {
    icon: Briefcase,
    title: "Experienced Management",
    description:
      "Led by seasoned insurance professionals functioning as your external risk-management think-tank and knowledge bank.",
  },
  {
    icon: Scale,
    title: "Ethical & Simplified Buying",
    description:
      "Transparent terms, zero hidden exclusions, and plain-English policy comparisons designed around client interests.",
  },
  {
    icon: CheckCircle,
    title: "Pan-India Insurer Access",
    description:
      "Strong working relationships across all major Indian public and private Life, General, and Standalone Health insurers.",
  },
];

export function StoryInNumbers() {
  return (
    <section className="bg-[#0B1F3A] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Story in Numbers"
          title="Two Decades of Measured Trust & Stewardship"
          description="Our composite license empowers us to represent the policyholder—not a single insurer—across every life, commercial, and reinsurance class."
          align="center"
          theme="dark"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY_CONFIG.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/15 bg-[#132E53] p-6 text-center shadow-lg"
            >
              <div className="font-mono text-3xl font-bold text-white sm:text-4xl">
                <AnimatedCounter
                  value={metric.value}
                  prefix={"prefix" in metric ? metric.prefix : ""}
                  suffix={metric.suffix}
                />
              </div>
              <div className="mt-2 font-display text-base font-bold text-white">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-[#94A3B8]">{metric.sublabel}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((adv) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="rounded-2xl border border-white/10 bg-[#061326]/70 p-6 transition-colors hover:border-[#B91C1C]/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#132E53] text-[#FCA5A5]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{adv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{adv.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
