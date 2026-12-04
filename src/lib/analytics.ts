import { track } from "@vercel/analytics";
import {
  DEFAULT_CONVERSION_EVENTS,
  isExcludedAdminOrPreviewPath,
  isInternalBrowserTraffic,
  isProductionAnalyticsHost,
  type ConversionEventKey,
  type ConversionTrackingConfig,
} from "@/lib/analytics/config";

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
    dataLayer?: unknown[];
    __KASH_ANALYTICS_CONFIG__?: {
      enabled: boolean;
      gtmActive: boolean;
      directGa4Active: boolean;
      conversionEvents: ConversionTrackingConfig;
    };
  }
}

export type AnalyticsEvent =
  | ConversionEventKey
  | "contact_form_submit"
  | "contact_form_submitted"
  | "contact_form_started"
  | "contact_form_failed"
  | "book_consultation_click"
  | "book_call_click"
  | "service_cta_click"
  | "cta_click"
  | "live_project_click"
  | "case_study_click"
  | (string & {});

/** Keys explicitly allowed to carry non-personal display names */
const SAFE_NAME_KEYS = new Set([
  "service_name",
  "project_name",
  "form_name",
  "brochure_name",
  "event_category",
]);

/** Keys that must NEVER be transmitted to Google Analytics / GTM */
const BLOCKED_PII_KEY_PATTERN =
  /(email|e_mail|phone|mobile|tel|whatsapp_number|message|enquiry|inquiry|comment|body|address|street|password|passwd|secret|token|cookie|session|fullname|full_name|first_name|last_name|customer_name|client_name|user_name|username|company_contact|ip_address)/i;

const EMAIL_VALUE_PATTERN = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const PHONE_VALUE_PATTERN = /(?:\+?\d[\d\s\-().]{8,}\d)/;

/**
 * Strips any personal or confidential values before pushing into window.dataLayer or GA4.
 * Guarantees customer names, emails, phone numbers, and enquiry messages are never sent.
 */
export function sanitizeEventParams(
  properties?: Record<string, string | number | boolean | undefined | null>,
): Record<string, string | number | boolean> {
  if (!properties) return {};
  const clean: Record<string, string | number | boolean> = {};

  for (const [rawKey, value] of Object.entries(properties)) {
    if (value === undefined || value === null) continue;
    const key = rawKey.trim();
    if (!key) continue;

    if (!SAFE_NAME_KEYS.has(key)) {
      if (key === "name" || BLOCKED_PII_KEY_PATTERN.test(key)) {
        continue;
      }
    }

    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) continue;
      if (EMAIL_VALUE_PATTERN.test(trimmed) || PHONE_VALUE_PATTERN.test(trimmed)) {
        continue;
      }
      clean[key] = trimmed.slice(0, 140);
    } else if (typeof value === "number" && Number.isFinite(value)) {
      clean[key] = value;
    } else if (typeof value === "boolean") {
      clean[key] = value;
    }
  }

  return clean;
}

/** Strips potentially sensitive query parameters from page URLs before analytics reporting. */
export function sanitizePageLocation(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const safeParams = new URLSearchParams();
    for (const [k, v] of parsed.searchParams.entries()) {
      if (/^(utm_source|utm_medium|utm_campaign|utm_term|utm_content|type|service|category)$/i.test(k)) {
        if (!EMAIL_VALUE_PATTERN.test(v) && !PHONE_VALUE_PATTERN.test(v)) {
          safeParams.set(k, v.slice(0, 80));
        }
      }
    }
    const qs = safeParams.toString();
    return `${parsed.origin}${parsed.pathname}${qs ? `?${qs}` : ""}`;
  } catch {
    return "";
  }
}

function normalizeEventName(name: AnalyticsEvent): string {
  switch (name) {
    case "book_call_click":
    case "book_consultation_click":
      return "consultation_click";
    case "live_project_click":
      return "external_project_link_click";
    default:
      return name;
  }
}

function isEventEnabled(eventName: string): boolean {
  if (typeof window === "undefined") return false;
  const cfg = window.__KASH_ANALYTICS_CONFIG__;
  if (!cfg) return true;
  if (!cfg.enabled) return false;
  if (eventName in DEFAULT_CONVERSION_EVENTS) {
    const enabledMap = cfg.conversionEvents ?? DEFAULT_CONVERSION_EVENTS;
    return enabledMap[eventName as ConversionEventKey] !== false;
  }
  return true;
}

/**
 * Primary analytics event dispatcher across KASH Technology.
 * - Never fires on /admin, /preview, or /api routes.
 * - Strictly strips all personal/confidential data before dispatching.
 * - Pushes clean structured events onto window.dataLayer (for GTM).
 * - Only invokes direct window.gtag("event", ...) when direct GA4 is active (never duplicates GTM).
 */
export function trackEvent(
  name: AnalyticsEvent,
  properties?: Record<string, string | number | boolean | undefined | null>,
): void {
  if (typeof window === "undefined") return;

  const pathname = window.location.pathname || "/";
  if (isExcludedAdminOrPreviewPath(pathname)) return;

  const normalizedName = normalizeEventName(name);
  if (!isEventEnabled(normalizedName)) return;

  const sanitized = sanitizeEventParams({
    page_path: pathname,
    ...properties,
  });

  const isProdHost = isProductionAnalyticsHost(window.location.hostname);
  const internalTraffic = isInternalBrowserTraffic();
  const environment = !isProdHost
    ? "non_production"
    : internalTraffic
      ? "internal_test"
      : "production";

  // 1. Push structured PII-free event to window.dataLayer (consumed by GTM on production)
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: normalizedName,
      ...sanitized,
      traffic_environment: environment,
    });
  } catch {
    // Best-effort
  }

  // Never send live telemetry to external endpoints on non-production hosts or internal browsers
  if (environment !== "production") return;

  // 2. Direct GA4 gtag() ONLY when direct GA4 is active and NOT managed via GTM (prevents duplicates)
  try {
    const cfg = window.__KASH_ANALYTICS_CONFIG__;
    if (cfg?.directGa4Active && !cfg?.gtmActive && typeof window.gtag === "function") {
      window.gtag("event", normalizedName, sanitized);
    }
  } catch {
    // Best-effort
  }

  // 3. Vercel Web Analytics (only when hosted on Vercel)
  try {
    if (process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1") {
      track(normalizedName, sanitized);
    }
  } catch {
    // Best-effort
  }
}

export function trackLeadGenerated(params: {
  formName: string;
  serviceName?: string;
  leadSource?: string;
}): void {
  trackEvent("generate_lead", {
    form_name: params.formName,
    service_name: params.serviceName || "General Enquiry",
    lead_source: params.leadSource || "website_form",
  });
}
