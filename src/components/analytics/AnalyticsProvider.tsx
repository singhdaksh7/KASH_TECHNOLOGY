"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import {
  DEFAULT_CONVERSION_EVENTS,
  isExcludedAdminOrPreviewPath,
  isInternalBrowserTraffic,
  isProductionAnalyticsHost,
  isTagAssistantPreviewMode,
  resolveServiceForPath,
  type PublicAnalyticsConfig,
} from "@/lib/analytics/config";
import {
  applyGoogleConsentUpdate,
  getDefaultGoogleConsentState,
  loadConsentPreferences,
} from "@/lib/analytics/consent";
import { sanitizePageLocation, trackEvent } from "@/lib/analytics";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";

interface AnalyticsProviderProps {
  config: PublicAnalyticsConfig;
}

/**
 * Public-only analytics orchestration for KASH Technology:
 * - Initializes window.dataLayer + Google Consent Mode v2 default BEFORE loading GTM/GA4.
 * - Loads official Google Tag Manager (GTM-53MSFJ3X) once via Next.js afterInteractive script.
 * - Prevents duplicate direct GA4 script loading when GA4 is managed via GTM.
 * - Excludes /admin, /preview, /api, localhost, staging hosts, and internal browsers from production tags.
 * - Tracks deduplicated initial + client-side page_view, service_view, portfolio_view, and global contact clicks.
 */
export function AnalyticsProvider({ config }: AnalyticsProviderProps) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const [shouldLoadRemoteTags, setShouldLoadRemoteTags] = useState(false);

  const lastTrackedUrlRef = useRef<string | null>(null);
  const lastServiceSlugRef = useRef<string | null>(null);
  const lastPortfolioTrackedRef = useRef<boolean>(false);

  const isExcludedPath = isExcludedAdminOrPreviewPath(pathname);

  const gtmId = config.gtmContainerId?.trim() || "";
  const ga4Id = config.ga4MeasurementId?.trim() || "";
  const useGtm = config.enabled && Boolean(gtmId);
  // Prevent duplicate direct GA4 when GTM is configured & manages GA4
  const useDirectGa4 = config.enabled && Boolean(ga4Id) && (!useGtm || !config.ga4ManagedViaGtm);

  // 1. Initialize dataLayer, Google Consent Mode v2 default, and host eligibility once on mount
  useEffect(() => {
    if (isExcludedPath || typeof window === "undefined") return;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(args);
      };
    }

    // Set Google Consent Mode v2 default BEFORE any tags load
    const defaultConsent = getDefaultGoogleConsentState();
    window.gtag("consent", "default", defaultConsent);

    // Apply stored visitor consent immediately if already chosen
    const savedConsent = loadConsentPreferences();
    if (savedConsent) {
      applyGoogleConsentUpdate(savedConsent);
    }

    const prodHost = isProductionAnalyticsHost(window.location.hostname);
    const internal = isInternalBrowserTraffic();
    const tagAssistant = isTagAssistantPreviewMode();
    // Normal admin/internal browsers and non-production hosts are strictly excluded.
    // Explicit Google Tag Assistant preview (?gtm_debug / ?gtm_preview) is allowed so team members can verify GTM.
    const allowRemote = config.enabled && (tagAssistant || (prodHost && !internal));

    window.__KASH_ANALYTICS_CONFIG__ = {
      enabled: config.enabled,
      gtmActive: allowRemote && useGtm,
      directGa4Active: allowRemote && useDirectGa4,
      conversionEvents: config.conversionEvents ?? DEFAULT_CONVERSION_EVENTS,
    };

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShouldLoadRemoteTags(allowRemote);
  }, [config, isExcludedPath, useGtm, useDirectGa4]);

  // 2. Deduplicated initial & client-side App Router page_view + automatic service_view / portfolio_view
  useEffect(() => {
    if (isExcludedPath || typeof window === "undefined") return;

    const search = searchParams?.toString();
    const routeKey = `${pathname}${search ? `?${search}` : ""}`;
    if (lastTrackedUrlRef.current === routeKey) return;
    lastTrackedUrlRef.current = routeKey;

    const pageLocation = sanitizePageLocation(window.location.href);
    const pageTitle = document.title || "KASH Technology";

    trackEvent("page_view", {
      page_path: pathname,
      page_title: pageTitle,
      page_location: pageLocation,
    });

    // Automatic service_view on service routes
    const serviceMatch = resolveServiceForPath(pathname);
    if (serviceMatch && lastServiceSlugRef.current !== `${pathname}:${serviceMatch.serviceSlug}`) {
      lastServiceSlugRef.current = `${pathname}:${serviceMatch.serviceSlug}`;
      trackEvent("service_view", {
        service_name: serviceMatch.serviceName,
        service_slug: serviceMatch.serviceSlug,
        page_path: pathname,
      });
    } else if (!serviceMatch) {
      lastServiceSlugRef.current = null;
    }

    // Automatic portfolio_view on /portfolio
    if (pathname === "/portfolio" && !lastPortfolioTrackedRef.current) {
      lastPortfolioTrackedRef.current = true;
      trackEvent("portfolio_view", {
        page_path: pathname,
      });
    } else if (pathname !== "/portfolio") {
      lastPortfolioTrackedRef.current = false;
    }
  }, [pathname, searchParams, isExcludedPath]);

  // 3. Global delegated click tracking for phone, email, WhatsApp, Start Project, Consultation, and brochure downloads
  useEffect(() => {
    if (isExcludedPath || typeof document === "undefined") return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      // Avoid double-firing if a component explicitly handles its own click tracking
      if (anchor.dataset.analyticsTracked === "true") return;

      const rawHref = anchor.getAttribute("href") || "";
      const hrefLower = rawHref.toLowerCase();
      const labelText = (anchor.textContent || "").trim().toLowerCase();
      const locationTag =
        anchor.dataset.analyticsLocation ||
        (anchor.closest("header")
          ? "header"
          : anchor.closest("footer")
            ? "footer"
            : anchor.closest("nav")
              ? "navigation"
              : "page_content");

      if (hrefLower.startsWith("tel:")) {
        trackEvent("phone_click", {
          button_location: locationTag,
          page_path: pathname,
        });
        return;
      }

      if (hrefLower.startsWith("mailto:")) {
        trackEvent("email_click", {
          button_location: locationTag,
          page_path: pathname,
        });
        return;
      }

      if (hrefLower.includes("wa.me/") || hrefLower.includes("api.whatsapp.com")) {
        trackEvent("whatsapp_click", {
          button_location: locationTag,
          page_path: pathname,
        });
        return;
      }

      if (
        anchor.hasAttribute("data-track-brochure") ||
        hrefLower.endsWith(".pdf") ||
        hrefLower.includes("/brochure")
      ) {
        const brochureName =
          anchor.dataset.trackBrochure ||
          rawHref.split("/").pop()?.replace(/\.pdf$/i, "") ||
          "company_brochure";
        trackEvent("brochure_download", {
          brochure_name: brochureName,
          button_location: locationTag,
          page_path: pathname,
        });
        return;
      }

      if (
        rawHref.startsWith("/contact") &&
        (labelText.includes("start your project") ||
          labelText.includes("start a project") ||
          labelText.includes("discuss your project"))
      ) {
        trackEvent("start_project_click", {
          button_location: locationTag,
          destination_path: rawHref.split("?")[0],
          page_path: pathname,
        });
        return;
      }

      if (
        (rawHref.startsWith("/contact") || rawHref.includes("consultation") || rawHref.includes("audit")) &&
        (labelText.includes("consultation") ||
          labelText.includes("free audit") ||
          labelText.includes("book a call") ||
          labelText.includes("schedule"))
      ) {
        trackEvent("consultation_click", {
          button_location: locationTag,
          destination_path: rawHref.split("?")[0],
          page_path: pathname,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, [pathname, isExcludedPath]);

  if (isExcludedPath) return null;

  return (
    <>
      {/* Official Google Tag Manager loader (lazyOnload so gtm.js never blocks FCP/LCP/TBT; dataLayer + Consent Mode v2 are queued upfront) */}
      {shouldLoadRemoteTags && useGtm && (
        <>
          <Script id="kash-gtm-loader" strategy="lazyOnload">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}

      {/* Direct GA4 fallback ONLY when GTM is NOT active or GA4 is explicitly configured outside GTM */}
      {shouldLoadRemoteTags && useDirectGa4 && (
        <>
          <Script
            id="kash-ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
            strategy="lazyOnload"
          />
          <Script id="kash-ga4-init" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4Id}', {
                send_page_view: false,
                anonymize_ip: true
              });
            `}
          </Script>
        </>
      )}

      <CookieConsentBanner />
    </>
  );
}

/** Fires deduplicated `project_view` event on individual portfolio project pages (/work/[slug]). */
export function ProjectViewTracker({
  projectName,
  projectSlug,
  projectCategory,
  projectStatus,
}: {
  projectName: string;
  projectSlug: string;
  projectCategory: string;
  projectStatus?: string;
}) {
  const firedRef = useRef<string | null>(null);

  useEffect(() => {
    if (firedRef.current === projectSlug) return;
    firedRef.current = projectSlug;
    trackEvent("project_view", {
      project_name: projectName,
      project_slug: projectSlug,
      project_category: projectCategory,
      project_status: projectStatus || "published",
    });
  }, [projectName, projectSlug, projectCategory, projectStatus]);

  return null;
}

/** Tracks `external_project_link_click` when visitors open a live client website from a case study. */
export function TrackedExternalProjectLink({
  href,
  projectName,
  projectSlug,
  buttonLocation = "case_study_header",
  className,
  children,
}: {
  href: string;
  projectName: string;
  projectSlug: string;
  buttonLocation?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const handleClick = () => {
    let destinationHost = "";
    try {
      destinationHost = new URL(href).hostname;
    } catch {
      destinationHost = "";
    }
    trackEvent("external_project_link_click", {
      project_name: projectName,
      project_slug: projectSlug,
      destination_host: destinationHost,
      button_location: buttonLocation,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics-tracked="true"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
