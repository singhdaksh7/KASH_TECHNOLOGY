export const DEFAULT_GTM_CONTAINER_ID = "GTM-53MSFJ3X";

export const GTM_ID_REGEX = /^GTM-[A-Z0-9]{4,12}$/;
export const GA4_MEASUREMENT_ID_REGEX = /^G-[A-Z0-9]{6,14}$/;
export const GA4_PROPERTY_ID_REGEX = /^\d{5,15}$/;

export const CONVERSION_EVENT_KEYS = [
  "page_view",
  "service_view",
  "portfolio_view",
  "project_view",
  "whatsapp_click",
  "phone_click",
  "email_click",
  "start_project_click",
  "consultation_click",
  "generate_lead",
  "brochure_download",
  "client_review_open",
  "technology_stack_complete",
  "external_project_link_click",
] as const;

export type ConversionEventKey = (typeof CONVERSION_EVENT_KEYS)[number];

export const GA4_KEY_EVENTS: readonly ConversionEventKey[] = [
  "generate_lead",
  "whatsapp_click",
  "phone_click",
  "email_click",
  "consultation_click",
  "start_project_click",
  "brochure_download",
] as const;

export type ConversionTrackingConfig = Record<ConversionEventKey, boolean>;

export const DEFAULT_CONVERSION_EVENTS: ConversionTrackingConfig = {
  page_view: true,
  service_view: true,
  portfolio_view: true,
  project_view: true,
  whatsapp_click: true,
  phone_click: true,
  email_click: true,
  start_project_click: true,
  consultation_click: true,
  generate_lead: true,
  brochure_download: true,
  client_review_open: true,
  technology_stack_complete: true,
  external_project_link_click: true,
};

export interface PublicAnalyticsConfig {
  enabled: boolean;
  gtmContainerId: string;
  ga4MeasurementId: string;
  ga4ManagedViaGtm: boolean;
  gscVerificationToken: string;
  conversionEvents: ConversionTrackingConfig;
}

export const SERVICE_ROUTE_MAP: Record<string, string> = {
  "/services": "All Services",
  "/website-development": "Website Development",
  "/ecommerce-development": "E-commerce Development",
  "/custom-software-development": "Custom Software Development",
  "/mobile-app-development": "Mobile App Development",
  "/erp-development": "ERP Development",
  "/crm-development": "CRM Development",
  "/saas-development": "SaaS Development",
  "/ai-automation": "AI & Automation",
  "/business-automation": "Business Automation",
  "/api-integration": "API Integration",
  "/branding": "Branding & Design",
  "/content-creation": "Content Creation",
  "/video-editing": "Video Editing",
  "/digital-marketing": "Digital Marketing",
  "/seo-services": "SEO Services",
  "/social-media-management": "Social Media Management",
  "/lead-generation": "Lead Generation",
  "/performance-marketing": "Performance Marketing",
};

export function resolveServiceForPath(pathname: string): { serviceName: string; serviceSlug: string } | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const direct = SERVICE_ROUTE_MAP[normalized];
  if (direct) {
    return {
      serviceName: direct,
      serviceSlug: normalized.replace(/^\//, ""),
    };
  }
  // City × service routes like /baghpat/website-development
  const segments = normalized.split("/").filter(Boolean);
  if (segments.length === 2) {
    const maybeService = `/${segments[1]}`;
    if (SERVICE_ROUTE_MAP[maybeService]) {
      return {
        serviceName: SERVICE_ROUTE_MAP[maybeService],
        serviceSlug: segments[1],
      };
    }
  }
  return null;
}

export const PRODUCTION_ALLOWED_HOSTS = new Set([
  "kash-technology.com",
  "www.kash-technology.com",
]);

export function isExcludedAdminOrPreviewPath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/preview" ||
    pathname.startsWith("/preview/") ||
    pathname.startsWith("/api/")
  );
}

/**
 * Returns true ONLY on production KASH Technology hostnames.
 * Excludes localhost, 127.0.0.1, LAN IPs, .local, .sslip.io, staging.* and preview.* hosts.
 */
export function isProductionAnalyticsHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/:\d+$/, "");
  if (!host) return false;
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".sslip.io") ||
    host.endsWith(".nip.io") ||
    host.startsWith("staging.") ||
    host.startsWith("preview.") ||
    host.startsWith("dev.") ||
    host.startsWith("test.") ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(host)
  ) {
    return false;
  }
  return PRODUCTION_ALLOWED_HOSTS.has(host);
}

export const INTERNAL_TRAFFIC_STORAGE_KEY = "kash_internal_traffic";

export function isInternalBrowserTraffic(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("internal_traffic") === "1") {
      localStorage.setItem(INTERNAL_TRAFFIC_STORAGE_KEY, "1");
      return true;
    }
    if (params.get("internal_traffic") === "0") {
      localStorage.removeItem(INTERNAL_TRAFFIC_STORAGE_KEY);
      return false;
    }
    return localStorage.getItem(INTERNAL_TRAFFIC_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markInternalBrowserTraffic(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(INTERNAL_TRAFFIC_STORAGE_KEY, "1");
  } catch {
    // Best-effort
  }
}

export function isTagAssistantPreviewMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return (
      params.has("gtm_debug") ||
      params.has("gtm_preview") ||
      params.get("analytics_debug") === "1"
    );
  } catch {
    return false;
  }
}

export function isStagingEnvironmentServer(): boolean {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").toLowerCase();
  const appEnv = (process.env.APP_ENV || process.env.VERCEL_ENV || "").toLowerCase();
  if (process.env.STAGING_NOINDEX === "true" || process.env.ALLOW_INDEXING === "false") {
    return true;
  }
  if (appEnv === "staging" || appEnv === "preview" || appEnv === "development") {
    return true;
  }
  if (
    siteUrl.includes("sslip.io") ||
    siteUrl.includes("staging.") ||
    siteUrl.includes("preview.") ||
    siteUrl.includes("localhost") ||
    siteUrl.includes("127.0.0.1")
  ) {
    return true;
  }
  return false;
}
