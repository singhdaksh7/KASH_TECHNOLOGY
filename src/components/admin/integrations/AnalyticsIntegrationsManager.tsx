"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { adminClient, errorMessage } from "@/lib/admin-client";
import {
  AdminPage,
  Button,
  Card,
  Drawer,
  PageHeader,
  Skeleton,
  StatusBadge,
} from "@/components/admin/ui";
import {
  CONVERSION_EVENT_KEYS,
  GA4_KEY_EVENTS,
  type ConversionEventKey,
  type ConversionTrackingConfig,
} from "@/lib/analytics/config";

interface AnalyticsSettingsData {
  enabled: boolean;
  gtmContainerId: string;
  gtmSource: "database" | "environment" | "default";
  ga4MeasurementId: string;
  ga4Source: "database" | "environment" | "none";
  ga4ManagedViaGtm: boolean;
  ga4PropertyId: string;
  ga4PropertySource: "database" | "environment" | "none";
  gscProperty: string;
  gscPropertySource: "database" | "environment" | "default";
  gscVerificationToken: string;
  gscVerificationSource: "database" | "environment" | "none";
  conversionEvents: ConversionTrackingConfig;
  serviceAccount: {
    configured: boolean;
    source: "database" | "environment" | "none";
    clientEmail: string | null;
    projectId: string | null;
    updatedAt: string | null;
  };
  statuses: {
    gtm: "configured" | "disabled" | "not_configured";
    ga4: "managed_via_gtm" | "direct_configured" | "disabled" | "not_configured";
    ga4DataApi: "ready" | "missing_property_id" | "missing_credentials";
    searchConsoleApi: "ready" | "missing_property" | "missing_credentials";
  };
}

interface ConnectionTestResult {
  testedAt: string;
  gtm: { ok: boolean; containerId: string | null; message: string };
  ga4Tag: { ok: boolean; mode: string; measurementId: string | null; message: string };
  ga4DataApi: { ok: boolean; message: string };
  searchConsoleApi: { ok: boolean; message: string };
}

interface IntegrationItem {
  id: string;
  name: string;
  category: string;
  description: string;
  configured: boolean;
  status: "HEALTHY" | "WARNING" | "NOT_CONFIGURED" | "COMING_SOON";
  nonSecretConfig: Record<string, string | number | boolean>;
  lastActivityAt?: string | null;
  lastFailure?: string | null;
  docsUrl?: string;
}

const EVENT_LABELS: Record<ConversionEventKey, string> = {
  page_view: "Page Views (initial & SPA navigation)",
  service_view: "Service Page Views",
  portfolio_view: "Portfolio Index Views",
  project_view: "Individual Project Case Study Views",
  whatsapp_click: "WhatsApp Clicks",
  phone_click: "Phone Number Clicks",
  email_click: "Email Link Clicks",
  start_project_click: "Start Your Project CTA Clicks",
  consultation_click: "Consultation / Free Audit Clicks",
  generate_lead: "Enquiry Form Submissions (post-2xx success only)",
  brochure_download: "Brochure / Capability PDF Downloads",
  client_review_open: "Client Review Modal Opens",
  technology_stack_complete: "Technology Stack 5-Stage Completions",
  external_project_link_click: "External Client Website Clicks",
};

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error?.message || json?.message || `Request failed (${res.status})`);
  }
  return (json?.data ?? json) as T;
}

export function AnalyticsIntegrationsManager() {
  const [settings, setSettings] = useState<AnalyticsSettingsData | null>(null);
  const [services, setServices] = useState<IntegrationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [saSaving, setSaSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [testResult, setTestResult] = useState<ConnectionTestResult | null>(null);
  const [serviceAccountJson, setServiceAccountJson] = useState("");
  const [selectedService, setSelectedService] = useState<IntegrationItem | null>(null);

  // Editable form state
  const [enabled, setEnabled] = useState(true);
  const [gtmContainerId, setGtmContainerId] = useState("");
  const [ga4MeasurementId, setGa4MeasurementId] = useState("");
  const [ga4ManagedViaGtm, setGa4ManagedViaGtm] = useState(true);
  const [ga4PropertyId, setGa4PropertyId] = useState("");
  const [gscProperty, setGscProperty] = useState("");
  const [gscVerificationToken, setGscVerificationToken] = useState("");
  const [conversionEvents, setConversionEvents] = useState<ConversionTrackingConfig | null>(null);

  const hydrateForm = (data: AnalyticsSettingsData) => {
    setSettings(data);
    setEnabled(data.enabled);
    setGtmContainerId(data.gtmContainerId);
    setGa4MeasurementId(data.ga4MeasurementId);
    setGa4ManagedViaGtm(data.ga4ManagedViaGtm);
    setGa4PropertyId(data.ga4PropertyId);
    setGscProperty(data.gscProperty);
    setGscVerificationToken(data.gscVerificationToken);
    setConversionEvents(data.conversionEvents);
  };

  useEffect(() => {
    let alive = true;
    Promise.all([
      apiJson<AnalyticsSettingsData>("/api/admin/integrations/analytics"),
      adminClient.getIntegrations(),
    ])
      .then(([analyticsData, svcList]) => {
        if (!alive) return;
        hydrateForm(analyticsData);
        setServices(svcList as unknown as IntegrationItem[]);
      })
      .catch((e) => {
        if (alive) setError(errorMessage(e));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await apiJson<AnalyticsSettingsData>("/api/admin/integrations/analytics", {
        method: "PUT",
        body: JSON.stringify({
          enabled,
          gtmContainerId: gtmContainerId.trim(),
          ga4MeasurementId: ga4MeasurementId.trim(),
          ga4ManagedViaGtm,
          ga4PropertyId: ga4PropertyId.trim(),
          gscProperty: gscProperty.trim(),
          gscVerificationToken: gscVerificationToken.trim(),
          conversionEvents: conversionEvents ?? undefined,
        }),
      });
      hydrateForm(updated);
      setNotice("Analytics, GTM, and Search Console settings saved and logged to the audit trail.");
      const svcList = await adminClient.getIntegrations();
      setServices(svcList as unknown as IntegrationItem[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save analytics settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setError("");
    try {
      const res = await apiJson<ConnectionTestResult>("/api/admin/integrations/analytics/test", {
        method: "POST",
      });
      setTestResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection test failed.");
    } finally {
      setTesting(false);
    }
  };

  const handleSaveServiceAccount = async () => {
    if (!serviceAccountJson.trim()) return;
    setSaSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await apiJson<AnalyticsSettingsData>(
        "/api/admin/integrations/analytics/credentials",
        {
          method: "POST",
          body: JSON.stringify({ serviceAccountJson }),
        },
      );
      hydrateForm(updated);
      setServiceAccountJson("");
      setNotice("Google Cloud Service Account credentials encrypted and stored server-side.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to store credentials.");
    } finally {
      setSaSaving(false);
    }
  };

  const handleRemoveServiceAccount = async () => {
    setSaSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await apiJson<AnalyticsSettingsData>(
        "/api/admin/integrations/analytics/credentials",
        { method: "DELETE" },
      );
      hydrateForm(updated);
      setNotice("Stored Google Service Account credentials removed.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove credentials.");
    } finally {
      setSaSaving(false);
    }
  };

  return (
    <AdminPage maxWidth="default">
      <PageHeader
        title="Integrations & Analytics"
        description="Configure Google Tag Manager, Google Analytics 4, Search Console, conversion tracking, and connected services."
        breadcrumbs={[{ label: "Settings", href: "/admin/settings" }, { label: "Integrations" }]}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/admin/analytics">
              <Button variant="outline" size="sm">
                <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
                Open Analytics Dashboard
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={handleTestConnection}
              disabled={testing || loading}
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${testing ? "animate-spin" : ""}`} />
              {testing ? "Testing..." : "Test Connection"}
            </Button>
          </div>
        }
      />

      {/* Security Banner */}
      <div className="bg-white border border-stone-200/80 rounded-xl p-4 flex items-start gap-3 shadow-2xs">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <span className="font-semibold text-stone-900">Server-Side Credentials &amp; Privacy Guardrails</span>
          <p className="text-stone-500 leading-relaxed">
            Google API credentials are encrypted at rest with AES-256-GCM and never returned to any browser.
            Public tracking excludes <code>/admin</code>, <code>localhost</code>, staging domains, and internal admin browsers, and strips all customer PII from every event.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs text-red-700 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Test Connection Result */}
      {testResult && (
        <Card className="p-5 space-y-3 border-stone-300 bg-stone-50/70">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-stone-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#FF5A00]" />
              Connection Diagnostic Results
            </h3>
            <span className="text-[11px] font-mono text-stone-500">
              Tested {new Date(testResult.testedAt).toLocaleTimeString()}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {[
              { label: "Google Tag Manager", item: testResult.gtm },
              { label: "Google Analytics 4 Tag", item: testResult.ga4Tag },
              { label: "GA4 Data API (Admin Reports)", item: testResult.ga4DataApi },
              { label: "Search Console API", item: testResult.searchConsoleApi },
            ].map(({ label, item }) => (
              <div
                key={label}
                className="p-3 rounded-lg bg-white border border-stone-200 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-stone-900">{label}</p>
                  <p className="text-stone-600 leading-relaxed">{item.message}</p>
                </div>
                <StatusBadge variant={item.ok ? "success" : "warning"} size="sm">
                  {item.ok ? "OK" : "Action Needed"}
                </StatusBadge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {loading || !settings ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Live Status Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Card className="p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">GTM Container</span>
                <StatusBadge
                  variant={settings.statuses.gtm === "configured" ? "success" : "warning"}
                  size="sm"
                >
                  {settings.statuses.gtm === "configured"
                    ? "Configured"
                    : settings.statuses.gtm === "disabled"
                      ? "Disabled"
                      : "Not Set"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900">
                {settings.gtmContainerId || "—"}
              </p>
              <p className="text-[11px] text-stone-500">Source: {settings.gtmSource}</p>
            </Card>

            <Card className="p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">GA4 Delivery</span>
                <StatusBadge
                  variant={
                    settings.statuses.ga4 === "managed_via_gtm" ||
                    settings.statuses.ga4 === "direct_configured"
                      ? "info"
                      : "neutral"
                  }
                  size="sm"
                >
                  {settings.statuses.ga4 === "managed_via_gtm"
                    ? "Via GTM"
                    : settings.statuses.ga4 === "direct_configured"
                      ? "Direct Tag"
                      : "Pending"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900">
                {settings.ga4MeasurementId || (settings.ga4ManagedViaGtm ? "Inside GTM" : "Not Set")}
              </p>
              <p className="text-[11px] text-stone-500">
                {settings.ga4ManagedViaGtm ? "No duplicate direct gtag.js" : "Direct gtag.js mode"}
              </p>
            </Card>

            <Card className="p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">GA4 Data API</span>
                <StatusBadge
                  variant={settings.statuses.ga4DataApi === "ready" ? "success" : "warning"}
                  size="sm"
                >
                  {settings.statuses.ga4DataApi === "ready" ? "Ready" : "Setup Required"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900">
                {settings.ga4PropertyId || "Property ID needed"}
              </p>
              <p className="text-[11px] text-stone-500 truncate">
                {settings.serviceAccount.clientEmail || "Service account needed"}
              </p>
            </Card>

            <Card className="p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">Search Console</span>
                <StatusBadge
                  variant={settings.statuses.searchConsoleApi === "ready" ? "success" : "warning"}
                  size="sm"
                >
                  {settings.statuses.searchConsoleApi === "ready" ? "Ready" : "Setup Required"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900 truncate">
                {settings.gscProperty || "—"}
              </p>
              <p className="text-[11px] text-stone-500">Sitemap: /sitemap.xml</p>
            </Card>
          </div>

          {/* Primary Configuration Form */}
          <form onSubmit={handleSave} className="space-y-6">
            <Card className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div>
                  <h2 className="text-base font-bold text-stone-900">
                    Google Tag Manager, GA4 &amp; Search Console
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Changes are RBAC-protected and recorded in the Admin Audit Log.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-stone-900 cursor-pointer bg-stone-50 border border-stone-200 px-3.5 py-2 rounded-lg">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#FF5A00] rounded"
                  />
                  <span>Analytics Tracking Enabled</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-800">
                    Google Tag Manager Container ID
                  </label>
                  <input
                    type="text"
                    value={gtmContainerId}
                    onChange={(e) => setGtmContainerId(e.target.value)}
                    placeholder="GTM-53MSFJ3X"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 text-sm font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
                  />
                  <p className="text-[11px] text-stone-500">
                    Official container for kash-technology.com. Loaded asynchronously on public production pages with Consent Mode v2.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-800">
                    GA4 Measurement ID (Optional when managed via GTM)
                  </label>
                  <input
                    type="text"
                    value={ga4MeasurementId}
                    onChange={(e) => setGa4MeasurementId(e.target.value)}
                    placeholder="G-XXXXXXXXXX"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 text-sm font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
                  />
                  <label className="inline-flex items-center gap-2 pt-1 text-[11px] text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ga4ManagedViaGtm}
                      onChange={(e) => setGa4ManagedViaGtm(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#FF5A00] rounded"
                    />
                    <span>GA4 is configured inside GTM (do not inject duplicate direct gtag.js)</span>
                  </label>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-800">
                    GA4 Property ID (for Admin → Analytics Reporting)
                  </label>
                  <input
                    type="text"
                    value={ga4PropertyId}
                    onChange={(e) => setGa4PropertyId(e.target.value)}
                    placeholder="e.g., 456789012"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 text-sm font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
                  />
                  <p className="text-[11px] text-stone-500">
                    Found in GA4 Admin → Property Details (numeric ID used by the Google Analytics Data API).
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-800">
                    Google Search Console Property
                  </label>
                  <input
                    type="text"
                    value={gscProperty}
                    onChange={(e) => setGscProperty(e.target.value)}
                    placeholder="sc-domain:kash-technology.com"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 text-sm font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
                  />
                  <p className="text-[11px] text-stone-500">
                    Prefer Domain Property (<code>sc-domain:kash-technology.com</code>) verified via DNS TXT record.
                  </p>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="block text-xs font-semibold text-stone-800">
                    Google Search Console HTML Verification Token (Optional fallback)
                  </label>
                  <input
                    type="text"
                    value={gscVerificationToken}
                    onChange={(e) => setGscVerificationToken(e.target.value)}
                    placeholder="Leave empty if verified via DNS TXT record (recommended)"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 text-sm font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
                  />
                  <p className="text-[11px] text-stone-500">
                    Existing environment verification tokens are preserved automatically. DNS TXT verification is preferred for full-domain coverage.
                  </p>
                </div>
              </div>

              {/* Conversion Event Toggles */}
              {conversionEvents && (
                <div className="pt-4 border-t border-stone-100 space-y-3">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">Conversion &amp; Custom Event Tracking</h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Control which PII-free events are dispatched to <code>window.dataLayer</code>. Events marked{" "}
                      <span className="font-semibold text-[#FF5A00]">Key Event</span> should be flagged as Key Events in GA4.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {CONVERSION_EVENT_KEYS.map((key) => {
                      const isKeyEvent = GA4_KEY_EVENTS.includes(key);
                      return (
                        <label
                          key={key}
                          className="flex items-start justify-between gap-3 p-3 rounded-lg border border-stone-200/80 bg-stone-50/50 hover:bg-white cursor-pointer transition-colors"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <code className="text-xs font-bold text-stone-900">{key}</code>
                              {isKeyEvent && (
                                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FFF3E9] text-[#FF5A00]">
                                  Key Event
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-stone-500">{EVENT_LABELS[key]}</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={conversionEvents[key] !== false}
                            onChange={(e) =>
                              setConversionEvents((prev) =>
                                prev ? { ...prev, [key]: e.target.checked } : prev,
                              )
                            }
                            className="mt-1 h-4 w-4 accent-[#FF5A00] rounded shrink-0"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-stone-100 flex justify-end">
                <Button type="submit" disabled={saving}>
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  {saving ? "Saving..." : "Save Analytics Settings"}
                </Button>
              </div>
            </Card>
          </form>

          {/* Server-Side Google Service Account Credentials */}
          <Card className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
              <div className="flex items-start gap-2.5">
                <KeyRound className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-stone-900">
                    Google API Read-Only Service Account (GA4 Data API &amp; Search Console API)
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Required to load live reports inside <strong>Admin → Analytics</strong>. Stored strictly server-side with AES-256-GCM encryption.
                  </p>
                </div>
              </div>
              <StatusBadge
                variant={settings.serviceAccount.configured ? "success" : "neutral"}
                size="sm"
              >
                {settings.serviceAccount.configured ? "Credentials Stored" : "Not Connected"}
              </StatusBadge>
            </div>

            {settings.serviceAccount.configured && (
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <p className="font-semibold text-emerald-950">
                    Service Account: <code className="font-mono">{settings.serviceAccount.clientEmail}</code>
                  </p>
                  <p className="text-emerald-800">
                    Source: {settings.serviceAccount.source}
                    {settings.serviceAccount.projectId ? ` • GCP Project: ${settings.serviceAccount.projectId}` : ""}
                  </p>
                </div>
                {settings.serviceAccount.source === "database" && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveServiceAccount}
                    disabled={saSaving}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1.5 text-red-600" />
                    Remove Key
                  </Button>
                )}
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-800">
                {settings.serviceAccount.configured
                  ? "Replace Service Account JSON Key"
                  : "Paste Google Cloud Service Account JSON Key"}
              </label>
              <textarea
                rows={4}
                value={serviceAccountJson}
                onChange={(e) => setServiceAccountJson(e.target.value)}
                placeholder='{"type":"service_account","project_id":"...","private_key":"-----BEGIN PRIVATE KEY-----...","client_email":"...@....iam.gserviceaccount.com"}'
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-200 text-xs font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 focus:border-[#FF5A00]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] text-stone-500">
                  Grant this service account email <strong>Viewer</strong> on your GA4 property and <strong>Restricted user</strong> in Search Console.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleSaveServiceAccount}
                  disabled={saSaving || !serviceAccountJson.trim()}
                >
                  {saSaving ? "Encrypting..." : "Encrypt & Save Credentials"}
                </Button>
              </div>
            </div>
          </Card>

          {/* All Connected Services Overview */}
          <div className="space-y-3 pt-2">
            <h2 className="text-sm font-bold text-stone-900">All Connected Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((item) => {
                const isConnected = item.status === "HEALTHY";
                const isWarning = item.status === "WARNING";
                return (
                  <Card
                    key={item.id}
                    className="p-5 flex flex-col justify-between hover:border-stone-300 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-9 h-9 rounded-lg bg-stone-50 border border-stone-200/60 flex items-center justify-center text-stone-700 font-bold text-xs">
                          {item.name[0]}
                        </div>
                        <StatusBadge
                          variant={isConnected ? "success" : isWarning ? "warning" : "neutral"}
                          size="sm"
                        >
                          {isConnected ? "Connected" : isWarning ? "Setup Incomplete" : "Not Configured"}
                        </StatusBadge>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-stone-900">{item.name}</h3>
                        <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs mt-4">
                      <span className="text-[11px] text-stone-400 font-mono">{item.category}</span>
                      {item.id === "resend" ? (
                        <Link href="/admin/settings/email">
                          <Button variant="outline" size="sm">Manage</Button>
                        </Link>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedService(item)}
                        >
                          Details
                        </Button>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedService && (
        <Drawer
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={selectedService.name}
          subtitle={selectedService.category}
          actions={
            selectedService.docsUrl && (
              <a
                href={selectedService.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-stone-500 hover:text-stone-800 flex items-center gap-1"
              >
                <span>Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )
          }
        >
          <div className="space-y-5 text-xs">
            <div>
              <h4 className="font-semibold text-stone-900 mb-1">Status</h4>
              <StatusBadge
                variant={
                  selectedService.status === "HEALTHY"
                    ? "success"
                    : selectedService.status === "WARNING"
                      ? "warning"
                      : "neutral"
                }
              >
                {selectedService.status === "HEALTHY"
                  ? "Operational"
                  : selectedService.status === "WARNING"
                    ? "Partial / Action Needed"
                    : "Not Configured"}
              </StatusBadge>
            </div>
            <div>
              <h4 className="font-semibold text-stone-900 mb-1">Description</h4>
              <p className="text-stone-600 leading-relaxed">{selectedService.description}</p>
            </div>
            <div>
              <h4 className="font-semibold text-stone-900 mb-2">Non-Secret Configuration</h4>
              <div className="bg-stone-50 rounded-xl border border-stone-200 p-4 space-y-2">
                {Object.entries(selectedService.nonSecretConfig).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-3">
                    <span className="text-stone-500 font-mono">{k}</span>
                    <span className="font-semibold text-stone-900 text-right break-all">{String(v)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Drawer>
      )}
    </AdminPage>
  );
}
