"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";

interface ConsentState {
  essential: true;
  analytics: boolean;
  functional: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "deccan_cookie_consent_v1";

export function CookieConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setShowBanner(true);
      } else {
        const parsed = JSON.parse(saved) as ConsentState;
        setAnalytics(Boolean(parsed.analytics));
        setFunctional(Boolean(parsed.functional));
      }
    } catch {
      setShowBanner(true);
    }

    const handleOpen = () => {
      setShowModal(true);
      setShowBanner(false);
    };
    window.addEventListener("deccan:open-cookie-settings", handleOpen);
    return () => window.removeEventListener("deccan:open-cookie-settings", handleOpen);
  }, []);

  const persistConsent = (nextAnalytics: boolean, nextFunctional: boolean) => {
    const payload: ConsentState = {
      essential: true,
      analytics: nextAnalytics,
      functional: nextFunctional,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures
    }
    setAnalytics(nextAnalytics);
    setFunctional(nextFunctional);
    setShowBanner(false);
    setShowModal(false);
  };

  if (!showBanner && !showModal) {
    return null;
  }

  return (
    <>
      {showBanner ? (
        <aside
          aria-label="Cookie and privacy consent"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-xl border border-[#1E3A5F] bg-[#0B1F3A] p-5 text-white shadow-2xl sm:p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FCA5A5]">
                <Cookie className="h-4 w-4" aria-hidden="true" />
                Privacy &amp; Cookie Notice (DPDP Act 2023)
              </div>
              <p className="text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                We use essential cookies to keep quote and grievance forms secure, and optional
                analytics cookies to improve advisory performance. Read our{" "}
                <Link href="/privacy-policy" className="underline text-white">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/cookie-policy" className="underline text-white">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
              >
                Manage Preferences
              </button>
              <button
                type="button"
                onClick={() => persistConsent(false, false)}
                className="rounded-lg border border-white/25 bg-[#132E53] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A5F]"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => persistConsent(true, true)}
                className="rounded-lg bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {showModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Consent Management
                </div>
                <h2 id="cookie-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div>
                  <div className="text-sm font-semibold text-[#0B1F3A]">Strictly Necessary Cookies</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Required for security headers, CSRF protection, and saving your DPDP consent state.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0F766E]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F766E]">
                  Always Active
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] p-4">
                <div>
                  <div className="text-sm font-semibold text-[#0B1F3A]">Functional Preferences</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Remembers your selected office branch and quote wizard progress across page navigation.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0B1F3A]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] p-4">
                <div>
                  <div className="text-sm font-semibold text-[#0B1F3A]">Performance &amp; Analytics</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Helps us measure aggregated page load quality and navigation clarity without selling personal data.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0B1F3A]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={() => persistConsent(false, false)}
                className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC]"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => persistConsent(analytics, functional)}
                className="rounded-lg bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#132E53]"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
