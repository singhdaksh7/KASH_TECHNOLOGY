import crypto from "crypto";
import { prisma } from "@/lib/db/prisma";
import { SERVICE_ROUTE_MAP } from "@/lib/analytics/config";

const hasDatabase = () => Boolean(process.env.DATABASE_URL?.trim());
import {
  resolveServerAnalyticsConfig,
  type GoogleServiceAccountCredentials,
} from "@/lib/server/analytics-settings";

const GOOGLE_ANALYTICS_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const GOOGLE_WEBMASTERS_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

interface CachedReport<T> {
  data: T;
  expiresAt: number;
}

const tokenCache = new Map<string, CachedToken>();
const reportCache = new Map<string, CachedReport<AnalyticsDashboardReport>>();
const REPORT_TTL_MS = 5 * 60_000;

export type DateRangePreset = "today" | "7d" | "30d" | "90d" | "custom";

export interface AnalyticsDateRange {
  preset: DateRangePreset;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}

export interface Ga4MetricsPayload {
  connected: boolean;
  error?: string;
  setupSteps?: string[];
  overview: {
    totalVisitors: number;
    activeUsers: number;
    pageViews: number;
    sessions: number;
    engagementRate: number; // 0..100 percentage
    averageEngagementTimeSeconds: number;
  } | null;
  trafficSources: Array<{ source: string; channel: string; sessions: number; users: number }>;
  locations: Array<{ country: string; city: string; users: number; sessions: number }>;
  devices: Array<{ category: string; users: number; sessions: number }>;
  topPages: Array<{ path: string; pageViews: number; users: number }>;
  topServices: Array<{ path: string; serviceName: string; pageViews: number; users: number }>;
  topProjects: Array<{ path: string; slug: string; pageViews: number; users: number }>;
  events: {
    whatsappClicks: number;
    phoneClicks: number;
    emailClicks: number;
    startProjectClicks: number;
    consultationClicks: number;
    generateLeads: number;
    clientReviewOpens: number;
    technologyStackCompletions: number;
    externalProjectClicks: number;
    brochureDownloads: number;
  } | null;
}

export interface SearchConsolePayload {
  connected: boolean;
  property: string;
  error?: string;
  setupSteps?: string[];
  summary: {
    impressions: number;
    clicks: number;
    ctr: number; // percentage 0..100
    averagePosition: number;
  } | null;
  keywords: Array<{
    query: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
}

export interface AnalyticsDashboardReport {
  dateRange: AnalyticsDateRange;
  generatedAt: string;
  cached: boolean;
  trackingConfig: {
    enabled: boolean;
    gtmContainerId: string;
    ga4MeasurementId: string;
    ga4ManagedViaGtm: boolean;
    ga4PropertyIdConfigured: boolean;
    gscProperty: string;
    serviceAccountConfigured: boolean;
    serviceAccountEmail: string | null;
  };
  crmEnquiries: {
    totalInRange: number;
    leadConversionRate: number | null; // null unless GA4 sessions > 0
  };
  ga4: Ga4MetricsPayload;
  searchConsole: SearchConsolePayload;
}

function formatDateIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function resolveDateRange(
  presetInput?: string | null,
  customStart?: string | null,
  customEnd?: string | null,
): AnalyticsDateRange {
  const now = new Date();
  const today = formatDateIso(now);
  const preset = (presetInput || "30d") as DateRangePreset;

  const daysAgo = (days: number) => {
    const d = new Date(now);
    d.setUTCDate(d.getUTCDate() - days);
    return formatDateIso(d);
  };

  if (preset === "today") {
    return { preset: "today", startDate: today, endDate: today };
  }
  if (preset === "7d") {
    return { preset: "7d", startDate: daysAgo(6), endDate: today };
  }
  if (preset === "90d") {
    return { preset: "90d", startDate: daysAgo(89), endDate: today };
  }
  if (
    preset === "custom" &&
    customStart &&
    customEnd &&
    /^\d{4}-\d{2}-\d{2}$/.test(customStart) &&
    /^\d{4}-\d{2}-\d{2}$/.test(customEnd) &&
    customStart <= customEnd
  ) {
    return { preset: "custom", startDate: customStart, endDate: customEnd };
  }
  return { preset: "30d", startDate: daysAgo(29), endDate: today };
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/** Exchanges a Google Service Account private key for an OAuth2 access token using RS256 JWT. */
export async function getGoogleAccessToken(
  creds: GoogleServiceAccountCredentials,
  scopes: string[],
): Promise<string> {
  const scopeStr = scopes.join(" ");
  const cacheKey = `${creds.client_email}:${scopeStr}`;
  const cached = tokenCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now() + 60_000) {
    return cached.accessToken;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: scopeStr,
      aud: creds.token_uri || "https://oauth2.googleapis.com/token",
      exp: nowSec + 3600,
      iat: nowSec,
    }),
  );

  const unsignedJwt = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(creds.private_key));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch(creds.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text().catch(() => "");
    throw new Error(`Google OAuth token exchange failed (${tokenRes.status}): ${errText.slice(0, 180)}`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string; expires_in?: number };
  if (!tokenJson.access_token) {
    throw new Error("Google OAuth response did not include an access_token.");
  }

  tokenCache.set(cacheKey, {
    accessToken: tokenJson.access_token,
    expiresAt: Date.now() + ((tokenJson.expires_in ?? 3600) - 120) * 1000,
  });

  return tokenJson.access_token;
}

interface Ga4RunReportResponse {
  rows?: Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>;
}

async function runGa4Report(
  propertyId: string,
  accessToken: string,
  body: Record<string, unknown>,
): Promise<Ga4RunReportResponse> {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );
  if (res.status === 429) {
    throw new Error("Google Analytics Data API quota limit reached. Please retry in a few minutes.");
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`GA4 Data API error (${res.status}): ${errText.slice(0, 180)}`);
  }
  return (await res.json()) as Ga4RunReportResponse;
}

async function fetchGa4Report(
  propertyId: string,
  creds: GoogleServiceAccountCredentials,
  range: AnalyticsDateRange,
): Promise<Ga4MetricsPayload> {
  const accessToken = await getGoogleAccessToken(creds, [GOOGLE_ANALYTICS_SCOPE]);
  const dateRanges = [{ startDate: range.startDate, endDate: range.endDate }];

  const [overviewRes, sourcesRes, geoRes, devicesRes, pagesRes, eventsRes] = await Promise.all([
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      metrics: [
        { name: "totalUsers" },
        { name: "activeUsers" },
        { name: "screenPageViews" },
        { name: "sessions" },
        { name: "engagementRate" },
        { name: "userEngagementDuration" },
      ],
    }),
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      dimensions: [{ name: "sessionDefaultChannelGroup" }, { name: "sessionSourceMedium" }],
      metrics: [{ name: "sessions" }, { name: "activeUsers" }],
      orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
      limit: 10,
    }),
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      dimensions: [{ name: "country" }, { name: "city" }],
      metrics: [{ name: "activeUsers" }, { name: "sessions" }],
      orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      limit: 12,
    }),
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      dimensions: [{ name: "deviceCategory" }],
      metrics: [{ name: "activeUsers" }, { name: "sessions" }],
      orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
      limit: 5,
    }),
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      dimensions: [{ name: "pagePath" }],
      metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }],
      orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
      limit: 40,
    }),
    runGa4Report(propertyId, accessToken, {
      dateRanges,
      dimensions: [{ name: "eventName" }],
      metrics: [{ name: "eventCount" }],
      limit: 50,
    }),
  ]);

  const ov = overviewRes.rows?.[0]?.metricValues ?? [];
  const totalVisitors = Number(ov[0]?.value ?? 0);
  const activeUsers = Number(ov[1]?.value ?? 0);
  const pageViews = Number(ov[2]?.value ?? 0);
  const sessions = Number(ov[3]?.value ?? 0);
  const engagementRate = Math.round(Number(ov[4]?.value ?? 0) * 1000) / 10;
  const totalEngagementDuration = Number(ov[5]?.value ?? 0);
  const averageEngagementTimeSeconds =
    activeUsers > 0 ? Math.round(totalEngagementDuration / activeUsers) : 0;

  const trafficSources = (sourcesRes.rows ?? []).map((r) => ({
    channel: r.dimensionValues?.[0]?.value || "(other)",
    source: r.dimensionValues?.[1]?.value || "(direct)",
    sessions: Number(r.metricValues?.[0]?.value ?? 0),
    users: Number(r.metricValues?.[1]?.value ?? 0),
  }));

  const locations = (geoRes.rows ?? []).map((r) => ({
    country: r.dimensionValues?.[0]?.value || "Unknown",
    city: r.dimensionValues?.[1]?.value || "(not set)",
    users: Number(r.metricValues?.[0]?.value ?? 0),
    sessions: Number(r.metricValues?.[1]?.value ?? 0),
  }));

  const devices = (devicesRes.rows ?? []).map((r) => ({
    category: r.dimensionValues?.[0]?.value || "unknown",
    users: Number(r.metricValues?.[0]?.value ?? 0),
    sessions: Number(r.metricValues?.[1]?.value ?? 0),
  }));

  const allPages = (pagesRes.rows ?? []).map((r) => ({
    path: r.dimensionValues?.[0]?.value || "/",
    pageViews: Number(r.metricValues?.[0]?.value ?? 0),
    users: Number(r.metricValues?.[1]?.value ?? 0),
  }));

  const topPages = allPages.slice(0, 10);
  const topServices = allPages
    .filter((p) => p.path in SERVICE_ROUTE_MAP && p.path !== "/services")
    .map((p) => ({
      path: p.path,
      serviceName: SERVICE_ROUTE_MAP[p.path] || p.path,
      pageViews: p.pageViews,
      users: p.users,
    }))
    .slice(0, 8);

  const topProjects = allPages
    .filter((p) => p.path.startsWith("/work/") && p.path.length > 6)
    .map((p) => ({
      path: p.path,
      slug: p.path.replace(/^\/work\//, "").replace(/\/$/, ""),
      pageViews: p.pageViews,
      users: p.users,
    }))
    .slice(0, 8);

  const eventMap = new Map<string, number>();
  for (const row of eventsRes.rows ?? []) {
    const name = row.dimensionValues?.[0]?.value;
    if (name) eventMap.set(name, Number(row.metricValues?.[0]?.value ?? 0));
  }

  return {
    connected: true,
    overview: {
      totalVisitors,
      activeUsers,
      pageViews,
      sessions,
      engagementRate,
      averageEngagementTimeSeconds,
    },
    trafficSources,
    locations,
    devices,
    topPages,
    topServices,
    topProjects,
    events: {
      whatsappClicks: eventMap.get("whatsapp_click") ?? 0,
      phoneClicks: eventMap.get("phone_click") ?? 0,
      emailClicks: eventMap.get("email_click") ?? 0,
      startProjectClicks: eventMap.get("start_project_click") ?? 0,
      consultationClicks: eventMap.get("consultation_click") ?? 0,
      generateLeads: eventMap.get("generate_lead") ?? 0,
      clientReviewOpens: eventMap.get("client_review_open") ?? 0,
      technologyStackCompletions: eventMap.get("technology_stack_complete") ?? 0,
      externalProjectClicks: eventMap.get("external_project_link_click") ?? 0,
      brochureDownloads: eventMap.get("brochure_download") ?? 0,
    },
  };
}

async function fetchSearchConsoleReport(
  property: string,
  creds: GoogleServiceAccountCredentials,
  range: AnalyticsDateRange,
): Promise<SearchConsolePayload> {
  const accessToken = await getGoogleAccessToken(creds, [GOOGLE_WEBMASTERS_SCOPE]);
  const encodedSite = encodeURIComponent(property);
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const [summaryRes, queryRes] = await Promise.all([
    fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate: range.startDate,
        endDate: range.endDate,
      }),
    }),
    fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate: range.startDate,
        endDate: range.endDate,
        dimensions: ["query"],
        rowLimit: 15,
      }),
    }),
  ]);

  if (summaryRes.status === 429 || queryRes.status === 429) {
    throw new Error("Search Console API rate limit reached. Please retry shortly.");
  }
  if (!summaryRes.ok) {
    const errText = await summaryRes.text().catch(() => "");
    throw new Error(`Search Console API error (${summaryRes.status}): ${errText.slice(0, 180)}`);
  }

  const summaryJson = (await summaryRes.json()) as {
    rows?: Array<{ clicks?: number; impressions?: number; ctr?: number; position?: number }>;
  };
  const queryJson = queryRes.ok
    ? ((await queryRes.json()) as {
        rows?: Array<{ keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number }>;
      })
    : { rows: [] };

  const totals = summaryJson.rows?.[0];
  const keywords = (queryJson.rows ?? []).map((r) => ({
    query: r.keys?.[0] || "",
    clicks: Math.round(r.clicks ?? 0),
    impressions: Math.round(r.impressions ?? 0),
    ctr: Math.round((r.ctr ?? 0) * 1000) / 10,
    position: Math.round((r.position ?? 0) * 10) / 10,
  }));

  const impressions = totals
    ? Math.round(totals.impressions ?? 0)
    : keywords.reduce((sum, k) => sum + k.impressions, 0);
  const clicks = totals
    ? Math.round(totals.clicks ?? 0)
    : keywords.reduce((sum, k) => sum + k.clicks, 0);
  const ctr = totals
    ? Math.round((totals.ctr ?? 0) * 1000) / 10
    : impressions > 0
      ? Math.round((clicks / impressions) * 1000) / 10
      : 0;
  const averagePosition = totals
    ? Math.round((totals.position ?? 0) * 10) / 10
    : keywords.length > 0
      ? Math.round((keywords.reduce((s, k) => s + k.position, 0) / keywords.length) * 10) / 10
      : 0;

  return {
    connected: true,
    property,
    summary: { impressions, clicks, ctr, averagePosition },
    keywords,
  };
}

export async function countCrmEnquiriesInRange(range: AnalyticsDateRange): Promise<number> {
  if (!hasDatabase()) return 0;
  try {
    const start = new Date(`${range.startDate}T00:00:00.000Z`);
    const end = new Date(`${range.endDate}T23:59:59.999Z`);
    return await prisma.lead.count({
      where: {
        createdAt: { gte: start, lte: end },
        // Test and spam enquiries are not business results.
        classification: "GENUINE",
      },
    });
  } catch {
    return 0;
  }
}

export async function getAnalyticsDashboardReport(
  range: AnalyticsDateRange,
  opts: { skipCache?: boolean } = {},
): Promise<AnalyticsDashboardReport> {
  const cfg = await resolveServerAnalyticsConfig();
  const cacheKey = `${range.startDate}:${range.endDate}:${cfg.ga4PropertyId}:${cfg.gscProperty}:${cfg.credentials?.client_email ?? "none"}`;

  if (!opts.skipCache) {
    const cached = reportCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return { ...cached.data, cached: true };
    }
  }

  const crmTotal = await countCrmEnquiriesInRange(range);

  // GA4 Data API
  let ga4: Ga4MetricsPayload;
  if (!cfg.credentials || !cfg.ga4PropertyId) {
    const missing: string[] = [];
    if (!cfg.ga4PropertyId) missing.push("Add your numeric GA4 Property ID in Admin → Settings → Integrations.");
    if (!cfg.credentials) {
      missing.push(
        "Upload a read-only Google Cloud Service Account JSON key (with Google Analytics Data API enabled) and grant its email Viewer access to your GA4 property.",
      );
    }
    ga4 = {
      connected: false,
      setupSteps: missing,
      overview: null,
      trafficSources: [],
      locations: [],
      devices: [],
      topPages: [],
      topServices: [],
      topProjects: [],
      events: null,
    };
  } else {
    try {
      ga4 = await fetchGa4Report(cfg.ga4PropertyId, cfg.credentials, range);
    } catch (err) {
      ga4 = {
        connected: false,
        error: err instanceof Error ? err.message : "Failed to fetch Google Analytics Data API report.",
        overview: null,
        trafficSources: [],
        locations: [],
        devices: [],
        topPages: [],
        topServices: [],
        topProjects: [],
        events: null,
      };
    }
  }

  // Search Console API
  let searchConsole: SearchConsolePayload;
  if (!cfg.credentials || !cfg.gscProperty) {
    const missing: string[] = [];
    if (!cfg.gscProperty) {
      missing.push("Set your verified Search Console property (e.g., sc-domain:kash-technology.com).");
    }
    if (!cfg.credentials) {
      missing.push(
        "Enable the Google Search Console API in Google Cloud and add the Service Account email as a Restricted user in Search Console.",
      );
    }
    searchConsole = {
      connected: false,
      property: cfg.gscProperty,
      setupSteps: missing,
      summary: null,
      keywords: [],
    };
  } else {
    try {
      searchConsole = await fetchSearchConsoleReport(cfg.gscProperty, cfg.credentials, range);
    } catch (err) {
      searchConsole = {
        connected: false,
        property: cfg.gscProperty,
        error: err instanceof Error ? err.message : "Failed to fetch Google Search Console report.",
        summary: null,
        keywords: [],
      };
    }
  }

  const sessions = ga4.overview?.sessions ?? 0;
  const leadConversionRate =
    ga4.connected && sessions > 0
      ? Math.round((crmTotal / sessions) * 10000) / 100
      : null;

  const report: AnalyticsDashboardReport = {
    dateRange: range,
    generatedAt: new Date().toISOString(),
    cached: false,
    trackingConfig: {
      enabled: cfg.enabled,
      gtmContainerId: cfg.gtmContainerId,
      ga4MeasurementId: cfg.ga4MeasurementId,
      ga4ManagedViaGtm: cfg.ga4ManagedViaGtm,
      ga4PropertyIdConfigured: Boolean(cfg.ga4PropertyId),
      gscProperty: cfg.gscProperty,
      serviceAccountConfigured: Boolean(cfg.credentials),
      serviceAccountEmail: cfg.credentials?.client_email ?? null,
    },
    crmEnquiries: {
      totalInRange: crmTotal,
      leadConversionRate,
    },
    ga4,
    searchConsole,
  };

  reportCache.set(cacheKey, {
    data: report,
    expiresAt: Date.now() + REPORT_TTL_MS,
  });

  return report;
}

export async function testGoogleAnalyticsConnections() {
  const cfg = await resolveServerAnalyticsConfig();
  const range = resolveDateRange("7d");

  const result = {
    testedAt: new Date().toISOString(),
    gtm: {
      ok: cfg.enabled && Boolean(cfg.gtmContainerId),
      containerId: cfg.gtmContainerId || null,
      message: !cfg.enabled
        ? "Analytics tracking is currently disabled."
        : cfg.gtmContainerId
          ? `Container ${cfg.gtmContainerId} is configured for public production pages.`
          : "No GTM Container ID configured.",
    },
    ga4Tag: {
      ok: cfg.enabled && (Boolean(cfg.gtmContainerId && cfg.ga4ManagedViaGtm) || Boolean(cfg.ga4MeasurementId)),
      mode: cfg.gtmContainerId && cfg.ga4ManagedViaGtm ? "via_gtm" : cfg.ga4MeasurementId ? "direct_gtag" : "unconfigured",
      measurementId: cfg.ga4MeasurementId || null,
      message: !cfg.enabled
        ? "Analytics tracking is disabled."
        : cfg.gtmContainerId && cfg.ga4ManagedViaGtm
          ? "GA4 is configured to fire through GTM (direct gtag.js suppressed to prevent duplicate hits). Verify GA4 tag inside GTM and confirm Realtime events."
          : cfg.ga4MeasurementId
            ? `Direct GA4 tag ${cfg.ga4MeasurementId} is configured.`
            : "Add a GA4 Measurement ID or configure the GA4 Google Tag inside GTM.",
    },
    ga4DataApi: {
      ok: false,
      message: "",
    },
    searchConsoleApi: {
      ok: false,
      message: "",
    },
  };

  if (!cfg.credentials) {
    result.ga4DataApi.message = "Google Service Account JSON credentials are not configured yet.";
    result.searchConsoleApi.message = "Google Service Account JSON credentials are not configured yet.";
    return result;
  }

  if (!cfg.ga4PropertyId) {
    result.ga4DataApi.message = "GA4 Property ID is required to test the Google Analytics Data API.";
  } else {
    try {
      const accessToken = await getGoogleAccessToken(cfg.credentials, [GOOGLE_ANALYTICS_SCOPE]);
      await runGa4Report(cfg.ga4PropertyId, accessToken, {
        dateRanges: [{ startDate: range.startDate, endDate: range.endDate }],
        metrics: [{ name: "activeUsers" }],
      });
      result.ga4DataApi.ok = true;
      result.ga4DataApi.message = `Connected to GA4 Property ${cfg.ga4PropertyId}.`;
    } catch (err) {
      result.ga4DataApi.message = err instanceof Error ? err.message : "GA4 Data API connection failed.";
    }
  }

  if (!cfg.gscProperty) {
    result.searchConsoleApi.message = "Search Console property URL or sc-domain is required.";
  } else {
    try {
      const accessToken = await getGoogleAccessToken(cfg.credentials, [GOOGLE_WEBMASTERS_SCOPE]);
      const res = await fetch(
        `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(cfg.gscProperty)}/searchAnalytics/query`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ startDate: range.startDate, endDate: range.endDate, rowLimit: 1 }),
        },
      );
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Search Console API error (${res.status}): ${txt.slice(0, 140)}`);
      }
      result.searchConsoleApi.ok = true;
      result.searchConsoleApi.message = `Connected to Search Console property ${cfg.gscProperty}.`;
    } catch (err) {
      result.searchConsoleApi.message =
        err instanceof Error ? err.message : "Search Console API connection failed.";
    }
  }

  return result;
}
