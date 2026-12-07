import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Check, Shield, Users } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

export const metadata: Metadata = {
  title: "About Us — Heritage Since 2002",
  description:
    "Founded in January 2002, Deccan Insurance & Reinsurance Brokers Pvt. Ltd. (IRDAI Reg. No. 178) is one of India's earliest Composite Brokers.",
};

const MISSION_PILLARS = [
  "Providing financial security and peace of mind to our customers, enabling them to focus on personal or business goals.",
  "Making the process of buying insurance straightforward, transparent, and easy to understand.",
  "Delivering ethical, prompt, and courteous service backed by swift claims advocacy.",
  "Providing gainful employment and opportunities for personal and professional growth while fostering a spirit of family.",
];

const MILESTONES = [
  {
    year: "2002",
    title: "Incorporation & Early Composite License",
    detail: "Established in January 2002 as one of India's earliest Composite Insurance & Reinsurance Brokers (Reg. No. 178).",
  },
  {
    year: "2008+",
    title: "Multi-City Regional Footprint",
    detail: "Expanded advisory and claims operations across Pune, Mumbai, and Bengaluru serving industrial and IT corridors.",
  },
  {
    year: "2015+",
    title: "Government & Rural Scheme Leadership",
    detail: "Administered large-scale public insurance schemes extending seamless protection across urban and rural India.",
  },
  {
    year: "Today",
    title: "₹10,000 Cr+ Assets & 1,00,000+ Lives Covered",
    detail: "Trusted by 2,500+ businesses and 1,00,000+ individuals as an external risk think-tank and claims advocate.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
            <Award className="h-4 w-4" aria-hidden="true" />
            Established January 2002 • IRDAI Reg. No. {COMPANY_CONFIG.irdai.regNo}
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Two Decades of Independent Risk Counsel &amp; Ethical Broking
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            {COMPANY_CONFIG.legalName} is among the first insurance broking companies established in
            India—acting as an external think-tank and knowledge bank for diverse corporate and
            retail clients.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                Our Mission
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                Stewardship Built on Clarity &amp; Care
              </h2>
              <ul className="space-y-3 pt-2">
                {MISSION_PILLARS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#334155]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#0B1F3A] p-8 text-white shadow-lg lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FCA5A5]">
                <Users className="h-4 w-4" aria-hidden="true" />
                Message From Our Team
              </div>
              <blockquote className="mt-4 font-display text-xl font-medium leading-relaxed text-white">
                &ldquo;A customer is the most important visitor on our premises. He is not dependent
                on us. We are dependent on him. He is not an interruption in our work—he is the
                purpose of it. We are not doing him a favour by serving him. He is doing us a favour
                by giving us the opportunity to serve him.&rdquo;
              </blockquote>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#FCA5A5]">
                — Mahatma Gandhi (Guiding Spirit of Deccan Insurance)
              </p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#CBD5E1]">
                We would rather under-promise and over-deliver. Our endeavour is to deliver the best
                for our client through legal, transparent, and ethical means—especially during
                moments of crisis.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Why Work With a Composite Broker?
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
              Representing the Policyholder—Not One Insurer
            </h2>
            <div className="mt-6 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase tracking-wider text-[#64748B]">
                    <th className="px-5 py-3.5">Dimension</th>
                    <th className="px-5 py-3.5 text-[#0B1F3A]">
                      Deccan Insurance (Composite Broker)
                    </th>
                    <th className="px-5 py-3.5">Single-Insurer Tied Agent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#0B1F3A]">Fiduciary Duty</td>
                    <td className="px-5 py-4 font-semibold text-[#0F766E]">
                      Represents the client &amp; policyholder under IRDAI Regulations
                    </td>
                    <td className="px-5 py-4 text-[#64748B]">Represents one specific insurer</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#0B1F3A]">Market Breadth</td>
                    <td className="px-5 py-4">
                      Life, General &amp; Reinsurance across 14+ Indian &amp; global insurers
                    </td>
                    <td className="px-5 py-4 text-[#64748B]">Restricted to one carrier&apos;s products</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#0B1F3A]">Claims Advocacy</td>
                    <td className="px-5 py-4">
                      Independent claim representation, surveyor &amp; TPA coordination
                    </td>
                    <td className="px-5 py-4 text-[#64748B]">Limited escalation leverage</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
              Milestones Since 2002
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <div className="font-mono text-lg font-bold text-[#B91C1C]">{m.year}</div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F3A]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#991B1B]"
            >
              Partner With Deccan Insurance <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
