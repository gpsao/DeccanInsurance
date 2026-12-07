import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F8FAFC] py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white">
          <ShieldAlert className="h-7 w-7 text-[#FCA5A5]" aria-hidden="true" />
        </div>
        <div className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B91C1C]">
          Error 404 • Page Not Found
        </div>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#0B1F3A]">
          This Policy Page Could Not Be Located
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          The requested URL may have moved during our platform redesign. Explore our core
          insurance solutions, claims desk, or regulatory disclosures below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
          >
            Go to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/compliance"
            className="rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A]"
          >
            Compliance Hub
          </Link>
        </div>
      </div>
    </section>
  );
}
