"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  applyGoogleConsentUpdate,
  loadConsentPreferences,
  OPEN_CONSENT_EVENT,
  saveConsentPreferences,
  type CookieConsentPreferences,
} from "@/lib/analytics/consent";

export function CookieConsentBanner() {
  const [hydrated, setHydrated] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Default state: essential ON, analytics OFF until accepted, marketing & ad personalization OFF by default
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [adPersonalizationEnabled, setAdPersonalizationEnabled] = useState(false);

  useEffect(() => {
    const existing = loadConsentPreferences();
    if (existing) {
      applyGoogleConsentUpdate(existing);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnalyticsEnabled(existing.analytics);
      setMarketingEnabled(existing.marketing);
      setAdPersonalizationEnabled(existing.adPersonalization);
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }
    setHydrated(true);

    const handleOpenPreferences = () => {
      const latest = loadConsentPreferences();
      if (latest) {
        setAnalyticsEnabled(latest.analytics);
        setMarketingEnabled(latest.marketing);
        setAdPersonalizationEnabled(latest.adPersonalization);
      }
      setShowModal(true);
    };

    window.addEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
  }, []);

  // Expose banner visibility state for mobile floating controls without extra JS subscriptions
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (hydrated && showBanner && !showModal) {
      document.documentElement.dataset.cookieBanner = "open";
    } else {
      delete document.documentElement.dataset.cookieBanner;
    }
    return () => {
      delete document.documentElement.dataset.cookieBanner;
    };
  }, [hydrated, showBanner, showModal]);

  if (!hydrated) return null;

  const commit = (next: Pick<CookieConsentPreferences, "analytics" | "marketing" | "adPersonalization">) => {
    saveConsentPreferences(next);
    setAnalyticsEnabled(next.analytics);
    setMarketingEnabled(next.marketing);
    setAdPersonalizationEnabled(next.adPersonalization);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    // Enable analytics measurement while keeping advertising personalization OFF by default
    commit({
      analytics: true,
      marketing: false,
      adPersonalization: false,
    });
  };

  const handleReject = () => {
    commit({
      analytics: false,
      marketing: false,
      adPersonalization: false,
    });
  };

  const handleSaveCustom = () => {
    commit({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
      adPersonalization: marketingEnabled && adPersonalizationEnabled,
    });
  };

  return (
    <>
      {/* Non-intrusive bottom-left banner (avoids bottom-right WhatsApp button) */}
      {showBanner && !showModal && (
        <aside
          role="dialog"
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[440px] z-50 rounded-2xl bg-[#0B0B0F]/95 text-white border border-white/15 shadow-2xl backdrop-blur-md p-5 space-y-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF5A00]/15 border border-[#FF5A00]/30 text-[#FF8A3D] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-white">Your privacy choices</h2>
              <p className="text-xs text-stone-300 leading-relaxed">
                We use privacy-respecting analytics (Google Tag Manager &amp; GA4) to understand how visitors use our website and improve our services. We never send your personal details or enable ad personalization by default.{" "}
                <Link href="/privacy" className="text-[#FF8A3D] underline underline-offset-2 hover:text-white">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="px-4 py-2 rounded-lg bg-[#FF5A00] hover:bg-[#e85200] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/15 transition-colors cursor-pointer"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-stone-300 hover:text-white transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Manage Preferences</span>
            </button>
          </div>
        </aside>
      )}

      {/* Manage Preferences Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage cookie preferences"
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white text-[#0B0B0F] border border-[#E8E5E2] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8E5E2] flex items-center justify-between bg-[#FFF9F4]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FF5A00]" />
                <h2 className="text-base font-bold text-[#0B0B0F]">Cookie &amp; Analytics Preferences</h2>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-[#0B0B0F] hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Choose which categories of measurement cookies you allow on kash-technology.com. Personal contact details submitted through our enquiry forms are never sent to Google Analytics.
              </p>

              {/* Essential */}
              <div className="p-4 rounded-xl bg-[#FFF9F4] border border-[#E8E5E2] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0B0B0F]">Essential Cookies</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Required for core site navigation, form security, and remembering your consent choice.
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                  Always Active
                </span>
              </div>

              {/* Analytics */}
              <label className="p-4 rounded-xl bg-white border border-[#E8E5E2] flex items-start justify-between gap-4 cursor-pointer hover:border-[#FF5A00]/40 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0B0B0F]">Analytics Cookies (GA4 &amp; GTM)</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Helps us measure page visits, popular services, portfolio engagement, and enquiry conversions using Google Consent Mode.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#FF5A00] rounded cursor-pointer shrink-0"
                />
              </label>

              {/* Marketing & Conversion */}
              <label className="p-4 rounded-xl bg-white border border-[#E8E5E2] flex items-start justify-between gap-4 cursor-pointer hover:border-[#FF5A00]/40 transition-colors">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0B0B0F]">Marketing Measurement</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Optional campaign attribution tags managed via Google Tag Manager. Disabled by default.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setMarketingEnabled(checked);
                    if (!checked) setAdPersonalizationEnabled(false);
                  }}
                  className="mt-1 h-4 w-4 accent-[#FF5A00] rounded cursor-pointer shrink-0"
                />
              </label>

              {/* Ad Personalization */}
              <label
                className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-colors ${
                  marketingEnabled
                    ? "bg-white border-[#E8E5E2] cursor-pointer hover:border-[#FF5A00]/40"
                    : "bg-stone-50 border-stone-200 opacity-60 cursor-not-allowed"
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0B0B0F]">Ad Personalization</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Always disabled by default. Only active if you explicitly enable both Marketing Measurement and Ad Personalization.
                  </p>
                </div>
                <input
                  type="checkbox"
                  disabled={!marketingEnabled}
                  checked={marketingEnabled && adPersonalizationEnabled}
                  onChange={(e) => setAdPersonalizationEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#FF5A00] rounded cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="px-6 py-4 bg-[#FFF9F4] border-t border-[#E8E5E2] flex flex-wrap items-center justify-between gap-3">
              <Link href="/privacy" className="text-xs font-semibold text-[#4B5563] hover:text-[#FF5A00] underline underline-offset-2">
                Read Privacy Policy
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReject}
                  className="px-4 py-2 rounded-lg bg-white border border-[#E8E5E2] text-xs font-bold text-[#0B0B0F] hover:border-stone-400 cursor-pointer"
                >
                  Reject All
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="px-4 py-2 rounded-lg bg-[#FF5A00] hover:bg-[#e85200] text-white text-xs font-bold cursor-pointer"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
        }
      }}
      className={className ?? "hover:text-[#FF5A00] transition-colors cursor-pointer"}
    >
      Cookie Preferences
    </button>
  );
}
