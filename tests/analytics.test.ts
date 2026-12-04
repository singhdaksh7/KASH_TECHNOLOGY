import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_GTM_CONTAINER_ID,
  isExcludedAdminOrPreviewPath,
  isProductionAnalyticsHost,
  resolveServiceForPath,
} from "../src/lib/analytics/config";
import {
  getDefaultGoogleConsentState,
  toGoogleConsentPayload,
} from "../src/lib/analytics/consent";
import { sanitizeEventParams, sanitizePageLocation } from "../src/lib/analytics";
import { analyticsSettingsInputSchema } from "../src/lib/server/analytics-settings";
import { resolveDateRange } from "../src/lib/server/google-analytics-api";

test("GTM default container ID matches official KASH container", () => {
  assert.equal(DEFAULT_GTM_CONTAINER_ID, "GTM-53MSFJ3X");
});

test("Production analytics host filter strictly excludes localhost, staging, and IP hosts", () => {
  assert.equal(isProductionAnalyticsHost("kash-technology.com"), true);
  assert.equal(isProductionAnalyticsHost("www.kash-technology.com"), true);

  assert.equal(isProductionAnalyticsHost("localhost"), false);
  assert.equal(isProductionAnalyticsHost("127.0.0.1"), false);
  assert.equal(isProductionAnalyticsHost("192.168.1.10"), false);
  assert.equal(isProductionAnalyticsHost("staging.kash-technology.com"), false);
  assert.equal(isProductionAnalyticsHost("preview.kash-technology.com"), false);
  assert.equal(isProductionAnalyticsHost("kash.147.93.96.224.sslip.io"), false);
});

test("Admin, preview, and API routes are excluded from public analytics", () => {
  assert.equal(isExcludedAdminOrPreviewPath("/admin"), true);
  assert.equal(isExcludedAdminOrPreviewPath("/admin/analytics"), true);
  assert.equal(isExcludedAdminOrPreviewPath("/admin/settings/integrations"), true);
  assert.equal(isExcludedAdminOrPreviewPath("/preview"), true);
  assert.equal(isExcludedAdminOrPreviewPath("/api/contact"), true);

  assert.equal(isExcludedAdminOrPreviewPath("/"), false);
  assert.equal(isExcludedAdminOrPreviewPath("/website-development"), false);
  assert.equal(isExcludedAdminOrPreviewPath("/portfolio"), false);
  assert.equal(isExcludedAdminOrPreviewPath("/work/icds-learning-platform"), false);
});

test("PII sanitizer strips personal fields, email strings, and phone numbers while keeping safe metadata", () => {
  const clean = sanitizeEventParams({
    page_path: "/contact",
    service_name: "Website Development",
    project_name: "ICDS Learning Platform",
    form_name: "contact_page_form",
    button_location: "hero_cta",
    // Blocked PII keys
    email: "client@example.com",
    fullName: "Aarav Sharma",
    phone: "+91 98765 43210",
    message: "Please build our ERP",
    name: "Private Customer",
    // Blocked PII values under innocuous keys
    custom_note: "Reach me at founder@example.org",
    alt_ref: "+91-99999-88888",
  });

  assert.deepEqual(clean, {
    page_path: "/contact",
    service_name: "Website Development",
    project_name: "ICDS Learning Platform",
    form_name: "contact_page_form",
    button_location: "hero_cta",
  });
});

test("Page location sanitizer keeps UTM/service params and strips sensitive query strings", () => {
  const sanitized = sanitizePageLocation(
    "https://kash-technology.com/contact?utm_source=google&utm_medium=cpc&email=leak@test.com&token=secret123",
  );
  assert.equal(sanitized, "https://kash-technology.com/contact?utm_source=google&utm_medium=cpc");
});

test("Google Consent Mode v2 denies analytics and ad personalization by default", () => {
  const defaults = getDefaultGoogleConsentState();
  assert.equal(defaults.analytics_storage, "denied");
  assert.equal(defaults.ad_storage, "denied");
  assert.equal(defaults.ad_user_data, "denied");
  assert.equal(defaults.ad_personalization, "denied");
  assert.equal(defaults.functionality_storage, "granted");
  assert.equal(defaults.security_storage, "granted");

  // Accepting analytics does NOT turn on ad personalization
  const analyticsOnly = toGoogleConsentPayload({
    version: 1,
    necessary: true,
    analytics: true,
    marketing: false,
    adPersonalization: false,
    updatedAt: "2026-12-04T00:00:00Z",
  });
  assert.equal(analyticsOnly.analytics_storage, "granted");
  assert.equal(analyticsOnly.ad_storage, "denied");
  assert.equal(analyticsOnly.ad_personalization, "denied");
});

test("Service route resolver identifies core and regional service pages", () => {
  assert.deepEqual(resolveServiceForPath("/website-development"), {
    serviceName: "Website Development",
    serviceSlug: "website-development",
  });
  assert.deepEqual(resolveServiceForPath("/baghpat/website-development"), {
    serviceName: "Website Development",
    serviceSlug: "website-development",
  });
  assert.equal(resolveServiceForPath("/portfolio"), null);
});

test("Analytics settings validation schema accepts valid Google IDs and rejects malformed ones", () => {
  const ok = analyticsSettingsInputSchema.safeParse({
    enabled: true,
    gtmContainerId: "GTM-53MSFJ3X",
    ga4MeasurementId: "G-12345678AB",
    ga4ManagedViaGtm: true,
    ga4PropertyId: "456789012",
    gscProperty: "sc-domain:kash-technology.com",
  });
  assert.equal(ok.success, true);

  const badGtm = analyticsSettingsInputSchema.safeParse({ gtmContainerId: "INVALID-123" });
  assert.equal(badGtm.success, false);

  const badGa4 = analyticsSettingsInputSchema.safeParse({ ga4MeasurementId: "UA-12345-1" });
  assert.equal(badGa4.success, false);
});

test("Date range resolver computes presets and validates custom ranges", () => {
  const rToday = resolveDateRange("today");
  assert.equal(rToday.startDate, rToday.endDate);

  const rCustom = resolveDateRange("custom", "2026-11-01", "2026-11-30");
  assert.equal(rCustom.preset, "custom");
  assert.equal(rCustom.startDate, "2026-11-01");
  assert.equal(rCustom.endDate, "2026-11-30");

  // Invalid custom range (start > end) falls back safely to 30d
  const rInvalid = resolveDateRange("custom", "2026-12-10", "2026-12-01");
  assert.equal(rInvalid.preset, "30d");
});
