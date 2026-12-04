"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BarChart3,
  Briefcase,
  Cable,
  Clock,
  Globe,
  MessageSquare,
  Monitor,
  MousePointerClick,
  RefreshCw,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  AdminPage,
  Button,
  Card,
  PageHeader,
  Skeleton,
  StatusBadge,
} from "@/components/admin/ui";
import type {
  AnalyticsDashboardReport,
  DateRangePreset,
} from "@/lib/server/google-analytics-api";

const RANGE_OPTIONS: Array<{ id: DateRangePreset; label: string }> = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "90d", label: "Last 90 Days" },
  { id: "custom", label: "Custom Range" },
];

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0s";
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
}

export default function AdminAnalyticsDashboardPage() {
  const [preset, setPreset] = useState<DateRangePreset>("30d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [report, setReport] = useState<AnalyticsDashboardReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = useCallback(
    async (opts?: { skipCache?: boolean }) => {
      const params = new URLSearchParams({ range: preset });
      if (preset === "custom" && customStart && customEnd) {
        params.set("start", customStart);
        params.set("end", customEnd);
      }
      if (opts?.skipCache) params.set("refresh", "1");

      const res = await fetch(`/api/admin/analytics/report?${params.toString()}`, {
        credentials: "include",
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.error?.message || `Failed to load analytics (${res.status})`);
      }
      return (json?.data ?? json) as AnalyticsDashboardReport;
    },
    [preset, customStart, customEnd],
  );

  useEffect(() => {
    if (preset === "custom" && (!customStart || !customEnd)) return;
    let alive = true;
    fetchReport()
      .then((data) => {
        if (!alive) return;
        setReport(data);
        setError("");
      })
      .catch((err) => {
        if (!alive) return;
        setError(err instanceof Error ? err.message : "Unable to load analytics report.");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [preset, customStart, customEnd, fetchReport]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    setError("");
    try {
      const data = await fetchReport({ skipCache: true });
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load analytics report.");
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <AdminPage maxWidth="default">
      <PageHeader
        title="Analytics & Search Performance"
        description="Live website traffic, conversions, and Google Search Console visibility — powered by real GA4 Data API, Search Console API, and CRM lead records."
        actions={
          <div className="flex items-center gap-2">
            <Link href="/admin/settings/integrations">
              <Button variant="outline" size="sm">
                <Cable className="w-3.5 h-3.5 mr-1.5" />
                Configure Integrations
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={handleManualRefresh}
              disabled={refreshing || loading}
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        }
      />

      {/* Date Range Controls */}
      <Card className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPreset(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                preset === opt.id
                  ? "bg-[#0B0B0F] text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {preset === "custom" && (
            <>
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs text-stone-900"
              />
              <span className="text-stone-400">to</span>
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs text-stone-900"
              />
            </>
          )}
          {report && (
            <span className="text-[11px] font-mono text-stone-500">
              Range: {report.dateRange.startDate} → {report.dateRange.endDate}
              {report.cached ? " (cached)" : ""}
            </span>
          )}
        </div>
      </Card>

      {error && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading || !report ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Honest Telemetry Connection Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Card className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">GTM Container</span>
                <StatusBadge
                  variant={report.trackingConfig.enabled && report.trackingConfig.gtmContainerId ? "success" : "warning"}
                  size="sm"
                >
                  {report.trackingConfig.enabled && report.trackingConfig.gtmContainerId ? "Configured" : "Inactive"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900">
                {report.trackingConfig.gtmContainerId || "Not Set"}
              </p>
              <p className="text-[11px] text-stone-500">Public production pages</p>
            </Card>

            <Card className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">GA4 Data API</span>
                <StatusBadge variant={report.ga4.connected ? "success" : "warning"} size="sm">
                  {report.ga4.connected ? "Connected" : "Setup Required"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold text-stone-900">
                {report.ga4.connected ? "Live GA4 Data" : "Not Connected Yet"}
              </p>
              <p className="text-[11px] text-stone-500">Zero simulated metrics shown</p>
            </Card>

            <Card className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">Search Console API</span>
                <StatusBadge variant={report.searchConsole.connected ? "success" : "warning"} size="sm">
                  {report.searchConsole.connected ? "Connected" : "Setup Required"}
                </StatusBadge>
              </div>
              <p className="text-sm font-bold font-mono text-stone-900 truncate">
                {report.searchConsole.property || "Not Set"}
              </p>
              <p className="text-[11px] text-stone-500">Impressions, clicks &amp; queries</p>
            </Card>

            <Card className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-stone-500">CRM Enquiries</span>
                <StatusBadge variant="success" size="sm">Live DB</StatusBadge>
              </div>
              <p className="text-xl font-extrabold text-stone-900">
                {report.crmEnquiries.totalInRange}
              </p>
              <p className="text-[11px] text-stone-500">
                Conversion rate:{" "}
                {report.crmEnquiries.leadConversionRate !== null
                  ? `${report.crmEnquiries.leadConversionRate}%`
                  : "Requires GA4 sessions"}
              </p>
            </Card>
          </div>

          {/* SECTION 1: GOOGLE ANALYTICS 4 DATA API */}
          {!report.ga4.connected || !report.ga4.overview ? (
            <Card className="p-6 space-y-4 border-amber-200/80 bg-amber-50/40">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#FF5A00]" />
                    <h2 className="text-base font-bold text-stone-900">
                      Google Analytics 4 Reporting — Setup Required
                    </h2>
                  </div>
                  <p className="text-xs text-stone-600 max-w-2xl leading-relaxed">
                    Google Tag Manager container <code className="font-mono font-bold">{report.trackingConfig.gtmContainerId || "GTM-53MSFJ3X"}</code> is configured in code,
                    but GA4 Data API reporting credentials are not connected yet. No fabricated or sample numbers are displayed.
                  </p>
                </div>
                <Link href="/admin/settings/integrations">
                  <Button size="sm">Connect GA4 Data API</Button>
                </Link>
              </div>

              {report.ga4.error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-mono">
                  {report.ga4.error}
                </div>
              )}

              {report.ga4.setupSteps && report.ga4.setupSteps.length > 0 && (
                <ol className="list-decimal pl-5 space-y-1.5 text-xs text-stone-700">
                  {report.ga4.setupSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                  <li>
                    Inside Google Tag Manager ({report.trackingConfig.gtmContainerId || "GTM-53MSFJ3X"}), add a GA4 Google Tag + Event tags mapped to our <code>dataLayer</code> events, publish the container, and verify Realtime events in GA4.
                  </li>
                </ol>
              )}
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Overview KPI Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: "Total Visitors", value: report.ga4.overview.totalVisitors.toLocaleString(), icon: Users },
                  { label: "Active Users", value: report.ga4.overview.activeUsers.toLocaleString(), icon: Users },
                  { label: "Page Views", value: report.ga4.overview.pageViews.toLocaleString(), icon: BarChart3 },
                  { label: "Sessions", value: report.ga4.overview.sessions.toLocaleString(), icon: TrendingUp },
                  { label: "Engagement Rate", value: `${report.ga4.overview.engagementRate}%`, icon: MousePointerClick },
                  { label: "Avg Engagement", value: formatDuration(report.ga4.overview.averageEngagementTimeSeconds), icon: Clock },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <Card key={kpi.label} className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between text-stone-400">
                        <span className="text-[11px] font-medium text-stone-500">{kpi.label}</span>
                        <Icon className="w-3.5 h-3.5 text-[#FF5A00]" />
                      </div>
                      <p className="text-xl font-extrabold text-stone-900">{kpi.value}</p>
                    </Card>
                  );
                })}
              </div>

              {/* Conversion Events Row */}
              {report.ga4.events && (
                <Card className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#FF5A00]" />
                      Key Conversions &amp; Contact Interactions (GA4 Events)
                    </h3>
                    <span className="text-xs text-stone-500">
                      CRM Enquiries: <strong>{report.crmEnquiries.totalInRange}</strong>
                      {report.crmEnquiries.leadConversionRate !== null &&
                        ` • Lead Conv. Rate: ${report.crmEnquiries.leadConversionRate}%`}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
                    {[
                      { label: "WhatsApp Clicks", val: report.ga4.events.whatsappClicks },
                      { label: "Enquiries (generate_lead)", val: report.ga4.events.generateLeads },
                      { label: "Phone Clicks", val: report.ga4.events.phoneClicks },
                      { label: "Email Clicks", val: report.ga4.events.emailClicks },
                      { label: "Consultation Clicks", val: report.ga4.events.consultationClicks },
                      { label: "Start Project Clicks", val: report.ga4.events.startProjectClicks },
                      { label: "Review Opens", val: report.ga4.events.clientReviewOpens },
                      { label: "Tech Stack Completed", val: report.ga4.events.technologyStackCompletions },
                      { label: "Live Project Clicks", val: report.ga4.events.externalProjectClicks },
                      { label: "Brochure Downloads", val: report.ga4.events.brochureDownloads },
                    ].map((ev) => (
                      <div key={ev.label} className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                        <p className="text-[11px] text-stone-500">{ev.label}</p>
                        <p className="text-lg font-bold text-stone-900 mt-0.5">{ev.val.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Traffic Sources, Geography & Devices */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#FF5A00]" />
                    Traffic Sources
                  </h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.trafficSources.length === 0 ? (
                      <p className="text-stone-400 py-4">No traffic source data in selected range.</p>
                    ) : (
                      report.ga4.trafficSources.map((s, idx) => (
                        <div key={`${s.channel}-${s.source}-${idx}`} className="py-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 truncate">{s.channel}</p>
                            <p className="text-[11px] text-stone-500 truncate">{s.source}</p>
                          </div>
                          <span className="font-mono font-semibold text-stone-900 shrink-0">
                            {s.sessions.toLocaleString()} sessions
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#FF5A00]" />
                    Visitor Countries &amp; Cities
                  </h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.locations.length === 0 ? (
                      <p className="text-stone-400 py-4">No geographic data in selected range.</p>
                    ) : (
                      report.ga4.locations.map((loc, idx) => (
                        <div key={`${loc.country}-${loc.city}-${idx}`} className="py-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 truncate">{loc.city}</p>
                            <p className="text-[11px] text-stone-500 truncate">{loc.country}</p>
                          </div>
                          <span className="font-mono font-semibold text-stone-900 shrink-0">
                            {loc.users.toLocaleString()} users
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-[#FF5A00]" />
                    Device Categories
                  </h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.devices.length === 0 ? (
                      <p className="text-stone-400 py-4">No device data in selected range.</p>
                    ) : (
                      report.ga4.devices.map((d) => (
                        <div key={d.category} className="py-2.5 flex items-center justify-between gap-2">
                          <span className="font-semibold text-stone-900 capitalize">{d.category}</span>
                          <span className="font-mono text-stone-700">
                            {d.users.toLocaleString()} users • {d.sessions.toLocaleString()} sessions
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </div>

              {/* Top Pages, Services & Portfolio Projects */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900">Most Visited Pages</h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.topPages.map((p) => (
                      <div key={p.path} className="py-2 flex items-center justify-between gap-2">
                        <code className="text-[11px] text-stone-800 truncate">{p.path}</code>
                        <span className="font-mono font-semibold text-stone-900 shrink-0">
                          {p.pageViews.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900">Most Viewed Services</h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.topServices.length === 0 ? (
                      <p className="text-stone-400 py-4">No service page views recorded in range.</p>
                    ) : (
                      report.ga4.topServices.map((s) => (
                        <div key={s.path} className="py-2 flex items-center justify-between gap-2">
                          <span className="font-medium text-stone-800 truncate">{s.serviceName}</span>
                          <span className="font-mono font-semibold text-stone-900 shrink-0">
                            {s.pageViews.toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#FF5A00]" />
                    Most Viewed Portfolio Projects
                  </h3>
                  <div className="divide-y divide-stone-100 text-xs">
                    {report.ga4.topProjects.length === 0 ? (
                      <p className="text-stone-400 py-4">No portfolio project views recorded in range.</p>
                    ) : (
                      report.ga4.topProjects.map((p) => (
                        <div key={p.path} className="py-2 flex items-center justify-between gap-2">
                          <code className="text-[11px] text-stone-800 truncate">{p.slug}</code>
                          <span className="font-mono font-semibold text-stone-900 shrink-0">
                            {p.pageViews.toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* SECTION 2: GOOGLE SEARCH CONSOLE API */}
          {!report.searchConsole.connected || !report.searchConsole.summary ? (
            <Card className="p-6 space-y-4 border-stone-200 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-[#FF5A00]" />
                    <h2 className="text-base font-bold text-stone-900">
                      Google Search Console — Setup Required
                    </h2>
                  </div>
                  <p className="text-xs text-stone-600 max-w-2xl leading-relaxed">
                    Connect your verified Search Console property (<code className="font-mono">{report.searchConsole.property || "sc-domain:kash-technology.com"}</code>)
                    to view live Google Search impressions, clicks, average position, and top search keywords here.
                  </p>
                </div>
                <Link href="/admin/settings/integrations">
                  <Button variant="outline" size="sm">Connect Search Console</Button>
                </Link>
              </div>

              {report.searchConsole.error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-mono">
                  {report.searchConsole.error}
                </div>
              )}

              <ol className="list-decimal pl-5 space-y-1.5 text-xs text-stone-700">
                <li>Verify domain ownership in Google Search Console using a DNS TXT record on <code>kash-technology.com</code> (preserves all subdomains and protocols).</li>
                <li>Submit the production sitemap: <code className="font-mono">https://kash-technology.com/sitemap.xml</code>.</li>
                <li>Use Search Console URL Inspection on <code className="font-mono">https://kash-technology.com/website-development</code> and click Request Indexing.</li>
                {report.searchConsole.setupSteps?.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Card>
          ) : (
            <Card className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#FF5A00]" />
                  Google Search Console Performance
                </h2>
                <span className="text-xs font-mono text-stone-500">{report.searchConsole.property}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Search Clicks", value: report.searchConsole.summary.clicks.toLocaleString() },
                  { label: "Search Impressions", value: report.searchConsole.summary.impressions.toLocaleString() },
                  { label: "Average CTR", value: `${report.searchConsole.summary.ctr}%` },
                  { label: "Average Position", value: report.searchConsole.summary.averagePosition.toFixed(1) },
                ].map((m) => (
                  <div key={m.label} className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                    <p className="text-[11px] text-stone-500">{m.label}</p>
                    <p className="text-xl font-extrabold text-stone-900 mt-1">{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-500 font-mono uppercase text-[11px]">
                      <th className="py-2 pr-4">Search Keyword</th>
                      <th className="py-2 px-3 text-right">Clicks</th>
                      <th className="py-2 px-3 text-right">Impressions</th>
                      <th className="py-2 px-3 text-right">CTR</th>
                      <th className="py-2 pl-3 text-right">Avg Position</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {report.searchConsole.keywords.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-stone-400">
                          No keyword rows returned for this date range.
                        </td>
                      </tr>
                    ) : (
                      report.searchConsole.keywords.map((kw) => (
                        <tr key={kw.query} className="hover:bg-stone-50/80">
                          <td className="py-2.5 pr-4 font-semibold text-stone-900">{kw.query}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{kw.clicks.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{kw.impressions.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{kw.ctr}%</td>
                          <td className="py-2.5 pl-3 text-right font-mono">{kw.position.toFixed(1)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      )}
    </AdminPage>
  );
}
