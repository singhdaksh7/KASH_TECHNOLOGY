import { prisma } from "@/lib/db/prisma";
import { admin } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { getEmailConfig } from "@/lib/email/provider";
import { resolveServerAnalyticsConfig } from "@/lib/server/analytics-settings";

export interface IntegrationStatus {
  id: string;
  name: string;
  category: "Email & Messaging" | "Analytics & Search" | "Storage & CDN" | "Security & Anti-Spam";
  description: string;
  configured: boolean;
  status: "HEALTHY" | "WARNING" | "NOT_CONFIGURED" | "COMING_SOON";
  nonSecretConfig: Record<string, string | number | boolean>;
  lastActivityAt?: string | null;
  lastFailure?: string | null;
  docsUrl?: string;
}

export const GET = admin("settings.view", async () => {
  // 1. Resend (Reads real production DB-backed EmailSettings + env fallback)
  const emailCfg = await getEmailConfig().catch(() => null);
  const [lastEmailSuccess, lastEmailFailure] = await Promise.all([
    prisma.emailDelivery.findFirst({
      where: { status: { in: ["SENT", "DELIVERED"] } },
      orderBy: { sentAt: "desc" },
      select: { sentAt: true },
    }),
    prisma.emailDelivery.findFirst({
      where: { status: "FAILED" },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true, errorMessage: true },
    }),
  ]);

  const resendConfigured = !!emailCfg?.configured;
  const resendHealthy = resendConfigured && emailCfg.enabled && !lastEmailFailure;

  const resendStatus: IntegrationStatus = {
    id: "resend",
    name: "Resend",
    category: "Email & Messaging",
    description: "Transactional email delivery for customer enquiries, notifications, and auto-replies.",
    configured: resendConfigured,
    status: !resendConfigured ? "NOT_CONFIGURED" : resendHealthy ? "HEALTHY" : "WARNING",
    nonSecretConfig: {
      status: !resendConfigured ? "Not configured" : emailCfg.enabled ? "Active" : "Disabled in Settings",
      keySource: emailCfg?.apiKeySource ?? "none",
      keyLast4: emailCfg?.apiKeyLast4 ? `••••${emailCfg.apiKeyLast4}` : "none",
      from: emailCfg?.fromEmail ?? "not configured",
      fromName: emailCfg?.fromName ?? "KASH Technology",
      internalRecipient: emailCfg?.internalRecipient ?? "not configured",
    },
    lastActivityAt: lastEmailSuccess?.sentAt?.toISOString() ?? null,
    lastFailure: lastEmailFailure?.errorMessage ?? null,
    docsUrl: "https://resend.com/docs",
  };

  // 2. Google Tag Manager, Google Analytics 4, and Google Search Console (DB + env resolved)
  const analyticsCfg = await resolveServerAnalyticsConfig();

  const gtmStatus: IntegrationStatus = {
    id: "google_tag_manager",
    name: "Google Tag Manager",
    category: "Analytics & Search",
    description: "Central tag container managing GA4, conversion triggers, and Consent Mode v2 across public pages.",
    configured: Boolean(analyticsCfg.gtmContainerId),
    status: !analyticsCfg.gtmContainerId
      ? "NOT_CONFIGURED"
      : analyticsCfg.enabled
        ? "HEALTHY"
        : "WARNING",
    nonSecretConfig: {
      containerId: analyticsCfg.gtmContainerId || "not set",
      source: analyticsCfg.gtmSource,
      trackingEnabled: analyticsCfg.enabled ? "Active on production" : "Disabled in Settings",
      ga4ViaGtm: analyticsCfg.ga4ManagedViaGtm ? "Yes (no duplicate direct GA4)" : "No",
    },
    docsUrl: "https://tagmanager.google.com/",
  };

  const gaStatus: IntegrationStatus = {
    id: "google_analytics",
    name: "Google Analytics 4",
    category: "Analytics & Search",
    description: "Web traffic measurement, key events, and GA4 Data API reporting inside Admin → Analytics.",
    configured: Boolean(
      analyticsCfg.ga4MeasurementId ||
      (analyticsCfg.gtmContainerId && analyticsCfg.ga4ManagedViaGtm) ||
      analyticsCfg.ga4PropertyId,
    ),
    status:
      analyticsCfg.credentials && analyticsCfg.ga4PropertyId
        ? "HEALTHY"
        : analyticsCfg.gtmContainerId || analyticsCfg.ga4MeasurementId
          ? "WARNING"
          : "NOT_CONFIGURED",
    nonSecretConfig: {
      deliveryMode:
        analyticsCfg.gtmContainerId && analyticsCfg.ga4ManagedViaGtm
          ? `Managed via GTM (${analyticsCfg.gtmContainerId})`
          : analyticsCfg.ga4MeasurementId
            ? "Direct gtag.js"
            : "Not configured",
      measurementId: analyticsCfg.ga4MeasurementId || "configured in GTM",
      propertyId: analyticsCfg.ga4PropertyId || "not set (required for Admin dashboard)",
      dataApiCredentials: analyticsCfg.credentials ? analyticsCfg.credentials.client_email : "not configured",
    },
    docsUrl: "https://developers.google.com/analytics",
  };

  const gscStatus: IntegrationStatus = {
    id: "google_search_console",
    name: "Google Search Console",
    category: "Analytics & Search",
    description: "Search impressions, clicks, keyword rankings, sitemap submission, and domain verification.",
    configured: Boolean(analyticsCfg.gscProperty || analyticsCfg.gscVerificationToken),
    status:
      analyticsCfg.credentials && analyticsCfg.gscProperty
        ? "HEALTHY"
        : analyticsCfg.gscVerificationToken || analyticsCfg.gscProperty
          ? "WARNING"
          : "NOT_CONFIGURED",
    nonSecretConfig: {
      property: analyticsCfg.gscProperty || "not set",
      sitemapUrl: "https://kash-technology.com/sitemap.xml",
      htmlVerificationMeta: analyticsCfg.gscVerificationToken ? "Configured" : "Prefer DNS TXT",
      apiCredentials: analyticsCfg.credentials ? analyticsCfg.credentials.client_email : "not configured",
    },
    docsUrl: "https://search.google.com/search-console",
  };

  // 4. Cloudflare R2 / Object Storage
  const r2Bucket = process.env.R2_BUCKET || process.env.STORAGE_BUCKET;
  const storageStatus: IntegrationStatus = {
    id: "storage_provider",
    name: "Media Storage",
    category: "Storage & CDN",
    description: "Asset storage engine for uploaded images, case study assets, and media.",
    configured: true,
    status: "HEALTHY",
    nonSecretConfig: {
      provider: r2Bucket ? "Cloudflare R2" : "Local File System",
      publicPrefix: "/uploads",
      bucket: r2Bucket ? `${r2Bucket}` : "local-disk",
    },
  };

  // 5. Cloudflare Turnstile
  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileStatus: IntegrationStatus = {
    id: "turnstile",
    name: "Cloudflare Turnstile",
    category: "Security & Anti-Spam",
    description: "Privacy-preserving CAPTCHA replacement for high-converting contact forms.",
    configured: !!turnstileKey,
    status: turnstileKey ? "HEALTHY" : "NOT_CONFIGURED",
    nonSecretConfig: {
      siteKey: turnstileKey ? `${turnstileKey.slice(0, 6)}••••` : "not configured",
      botProtection: turnstileKey ? "Active" : "Standard Rate Limiting",
    },
    docsUrl: "https://developers.cloudflare.com/turnstile/",
  };

  // 6. Meta Pixel & Google Ads (Planned / Optional)
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const metaStatus: IntegrationStatus = {
    id: "meta_pixel",
    name: "Meta Pixel",
    category: "Analytics & Search",
    description: "Conversion tracking for Meta ad campaigns and audience building.",
    configured: !!metaPixelId,
    status: metaPixelId ? "HEALTHY" : "COMING_SOON",
    nonSecretConfig: {
      pixelId: metaPixelId ? `${metaPixelId.slice(0, 4)}••••` : "not configured",
    },
  };

  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const googleAdsStatus: IntegrationStatus = {
    id: "google_ads",
    name: "Google Ads Tag",
    category: "Analytics & Search",
    description: "Tag for Google conversion tracking and remarketing lists.",
    configured: !!googleAdsId,
    status: googleAdsId ? "HEALTHY" : "COMING_SOON",
    nonSecretConfig: {
      tagId: googleAdsId ? `${googleAdsId.slice(0, 4)}••••` : "not configured",
    },
  };

  return ok({
    items: [
      gtmStatus,
      gaStatus,
      gscStatus,
      resendStatus,
      storageStatus,
      turnstileStatus,
      metaStatus,
      googleAdsStatus,
    ],
  });
});
