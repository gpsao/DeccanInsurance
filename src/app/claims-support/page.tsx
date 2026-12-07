import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, Phone } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";
import { ClaimsChecklistAccordion } from "@/components/solutions/ClaimsChecklistAccordion";
import { ClaimsIntimationForm } from "@/components/forms/ClaimsIntimationForm";

export const metadata: Metadata = {
  title: "Claims Advocacy & Intimation",
  description:
    "24x7 claims guidance, surveyor coordination, required document checklists, and instant claim intimation with Deccan Insurance.",
};

const STEPS = [
  {
    step: "01",
    title: "Immediate Intimation",
    text: "Notify our Claims Desk via the online form or regional phone before discharge or surveyor inspection.",
  },
  {
    step: "02",
    title: "Document & Checklist Audit",
    text: "We verify invoices, discharge summaries, FIRs, or carrier notices upfront to prevent query loops.",
  },
  {
    step: "03",
    title: "Insurer & Surveyor Alignment",
    text: "Our team liaises directly with TPAs, marine/fire surveyors, and underwriters to defend policy intent.",
  },
  {
    step: "04",
    title: "Fair & Timely Settlement",
    text: "We track NEFT disbursement, explain any standard deductions transparently, and escalate delays.",
  },
];

export default function ClaimsSupportPage() {
  return (
    <div>
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Claims Advocacy Desk
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
              Standing Beside You When a Claim Matters Most
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              We deliver to our clients the true essence of an insurance policy: timely and fair
              settlement of claims across health, property, marine, motor, and liability lines.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {COMPANY_CONFIG.offices.map((o) => (
                <a
                  key={o.id}
                  href={o.telHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#0B1F3A] hover:border-[#B91C1C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B91C1C]" />
                  {o.city}: {o.phone}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-lg">
              <Image
                src="/images/claims-desk.jpg"
                alt="Deccan Insurance advisor guiding a client through claim settlement documents"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#B91C1C]">STAGE {s.step}</span>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0B1F3A]">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B91C1C]">
                Preparation Kits
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                Document Checklists by Line of Business
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Prepare these standard records to accelerate TPA authorization or loss assessment.
              </p>
              <div className="pt-2">
                <ClaimsChecklistAccordion />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClaimsIntimationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
