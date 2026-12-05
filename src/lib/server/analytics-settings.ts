import { cache } from "react";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { encrypt, decrypt } from "@/lib/auth/crypto";
import { cmsCached } from "@/lib/cms/cache";
import { refreshPublicSite } from "@/lib/server/api";

const hasDatabase = () => Boolean(process.env.DATABASE_URL?.trim());
import { auditTx } from "@/lib/server/audit-tx";
import { assertCan, type Actor } from "@/lib/rbac/actor";
import {
  CONVERSION_EVENT_KEYS,
  DEFAULT_CONVERSION_EVENTS,
  DEFAULT_GTM_CONTAINER_ID,
  GA4_MEASUREMENT_ID_REGEX,
  GA4_PROPERTY_ID_REGEX,
  GTM_ID_REGEX,
  type ConversionTrackingConfig,
  type PublicAnalyticsConfig,
} from "@/lib/analytics/config";

export const ANALYTICS_SETTING_KEY = "analytics_integrations";

export interface StoredServiceAccountSecret {
  encryptedJson: string;
  clientEmail: string;
  projectId?: string;
  updatedAt: string;
}

export interface StoredAnalyticsSettings {
  enabled?: boolean;
  gtmContainerId?: string;
  ga4MeasurementId?: string;
  ga4ManagedViaGtm?: boolean;
  ga4PropertyId?: string;
  gscProperty?: string;
  gscVerificationToken?: string;
  conversionEvents?: Partial<ConversionTrackingConfig>;
  serviceAccount?: StoredServiceAccountSecret | null;
}

export interface GoogleServiceAccountCredentials {
  client_email: string;
  private_key: string;
  project_id?: string;
  token_uri?: string;
}

export interface AdminAnalyticsSettingsView {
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

const conversionEventsShape = Object.fromEntries(
  CONVERSION_EVENT_KEYS.map((k) => [k, z.boolean().optional()]),
) as Record<(typeof CONVERSION_EVENT_KEYS)[number], z.ZodOptional<z.ZodBoolean>>;

export const analyticsSettingsInputSchema = z
  .object({
    enabled: z.boolean().optional(),
    gtmContainerId: z
      .string()
      .trim()
      .refine((v) => v === "" || GTM_ID_REGEX.test(v), "Enter a valid GTM Container ID (e.g., GTM-53MSFJ3X)")
      .optional(),
    ga4MeasurementId: z
      .string()
      .trim()
      .refine((v) => v === "" || GA4_MEASUREMENT_ID_REGEX.test(v), "Enter a valid GA4 Measurement ID (e.g., G-XXXXXXXXXX)")
      .optional(),
    ga4ManagedViaGtm: z.boolean().optional(),
    ga4PropertyId: z
      .string()
      .trim()
      .refine((v) => v === "" || GA4_PROPERTY_ID_REGEX.test(v), "Enter a numeric GA4 Property ID (e.g., 123456789)")
      .optional(),
    gscProperty: z
      .string()
      .trim()
      .max(200)
      .refine(
        (v) => v === "" || v.startsWith("sc-domain:") || v.startsWith("https://") || v.startsWith("http://"),
        "Enter a Search Console property like sc-domain:kash-technology.com or https://kash-technology.com/",
      )
      .optional(),
    gscVerificationToken: z
      .string()
      .trim()
      .max(200)
      .regex(/^[A-Za-z0-9_-]*$/, "Verification token should only contain letters, numbers, hyphens, or underscores")
      .optional(),
    conversionEvents: z.object(conversionEventsShape).optional(),
  })
  .strict();

export const serviceAccountInputSchema = z
  .object({
    serviceAccountJson: z.string().trim().min(50, "Paste the full Google Service Account JSON key file"),
  })
  .strict();

export function parseServiceAccountJson(raw: string): GoogleServiceAccountCredentials {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Invalid JSON format. Paste the complete Google Service Account JSON key.");
  }
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Service account JSON must be an object.");
  }
  const obj = parsed as Record<string, unknown>;
  const clientEmail = typeof obj.client_email === "string" ? obj.client_email.trim() : "";
  const privateKey = typeof obj.private_key === "string" ? obj.private_key.replace(/\\n/g, "\n").trim() : "";
  const projectId = typeof obj.project_id === "string" ? obj.project_id.trim() : undefined;
  const tokenUri = typeof obj.token_uri === "string" ? obj.token_uri.trim() : "https://oauth2.googleapis.com/token";

  if (!clientEmail || !clientEmail.includes("@")) {
    throw new Error("Service account JSON is missing a valid client_email.");
  }
  if (!privateKey || !privateKey.includes("BEGIN PRIVATE KEY")) {
    throw new Error("Service account JSON is missing a valid PEM private_key.");
  }
  return {
    client_email: clientEmail,
    private_key: privateKey,
    project_id: projectId,
    token_uri: tokenUri,
  };
}

async function readStoredRow(): Promise<StoredAnalyticsSettings | null> {
  if (!hasDatabase()) return null;
  try {
    const row = await prisma.globalSetting.findUnique({ where: { key: ANALYTICS_SETTING_KEY } });
    if (!row || !row.value || typeof row.value !== "object") return null;
    return row.value as StoredAnalyticsSettings;
  } catch {
    return null;
  }
}

function getEnvServiceAccountRaw(): string | null {
  return (
    process.env.GOOGLE_ANALYTICS_SERVICE_ACCOUNT_JSON?.trim() ||
    process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON?.trim() ||
    null
  );
}

/**
 * Resolves full server-side analytics config (including decrypted Google API credentials when available).
 * NEVER return this object directly to a client component or browser API response.
 */
export async function resolveServerAnalyticsConfig() {
  const stored = await readStoredRow();

  const envGtm = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";
  const envGa4 = process.env.NEXT_PUBLIC_GA_ID?.trim() || process.env.GA_MEASUREMENT_ID?.trim() || "";
  const envPropId = process.env.GA4_PROPERTY_ID?.trim() || "";
  const envGscProp = process.env.GSC_SITE_URL?.trim() || "";
  const envGscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "";

  const enabled = stored?.enabled ?? true;

  const gtmContainerId =
    stored?.gtmContainerId !== undefined
      ? stored.gtmContainerId
      : envGtm || DEFAULT_GTM_CONTAINER_ID;
  const gtmSource: "database" | "environment" | "default" =
    stored?.gtmContainerId !== undefined
      ? "database"
      : envGtm
        ? "environment"
        : "default";

  const ga4MeasurementId =
    stored?.ga4MeasurementId !== undefined ? stored.ga4MeasurementId : envGa4;
  const ga4Source: "database" | "environment" | "none" =
    stored?.ga4MeasurementId !== undefined && stored.ga4MeasurementId
      ? "database"
      : envGa4
        ? "environment"
        : "none";

  const ga4ManagedViaGtm = stored?.ga4ManagedViaGtm ?? true;

  const ga4PropertyId =
    stored?.ga4PropertyId !== undefined ? stored.ga4PropertyId : envPropId;
  const ga4PropertySource: "database" | "environment" | "none" =
    stored?.ga4PropertyId !== undefined && stored.ga4PropertyId
      ? "database"
      : envPropId
        ? "environment"
        : "none";

  const gscProperty =
    stored?.gscProperty !== undefined
      ? stored.gscProperty
      : envGscProp || "sc-domain:kash-technology.com";
  const gscPropertySource: "database" | "environment" | "default" =
    stored?.gscProperty !== undefined && stored.gscProperty
      ? "database"
      : envGscProp
        ? "environment"
        : "default";

  const gscVerificationToken =
    stored?.gscVerificationToken !== undefined ? stored.gscVerificationToken : envGscToken;
  const gscVerificationSource: "database" | "environment" | "none" =
    stored?.gscVerificationToken !== undefined && stored.gscVerificationToken
      ? "database"
      : envGscToken
        ? "environment"
        : "none";

  const conversionEvents: ConversionTrackingConfig = {
    ...DEFAULT_CONVERSION_EVENTS,
    ...(stored?.conversionEvents ?? {}),
  };

  let credentials: GoogleServiceAccountCredentials | null = null;
  let saSource: "database" | "environment" | "none" = "none";
  let saUpdatedAt: string | null = null;

  if (stored?.serviceAccount?.encryptedJson) {
    try {
      const plain = decrypt(stored.serviceAccount.encryptedJson);
      credentials = parseServiceAccountJson(plain);
      saSource = "database";
      saUpdatedAt = stored.serviceAccount.updatedAt ?? null;
    } catch {
      credentials = null;
    }
  }

  if (!credentials) {
    const envRaw = getEnvServiceAccountRaw();
    if (envRaw) {
      try {
        credentials = parseServiceAccountJson(envRaw);
        saSource = "environment";
      } catch {
        credentials = null;
      }
    }
  }

  return {
    enabled,
    gtmContainerId,
    gtmSource,
    ga4MeasurementId,
    ga4Source,
    ga4ManagedViaGtm,
    ga4PropertyId,
    ga4PropertySource,
    gscProperty,
    gscPropertySource,
    gscVerificationToken,
    gscVerificationSource,
    conversionEvents,
    credentials,
    saSource,
    saUpdatedAt,
    stored,
  };
}

const loadPublicAnalyticsCached = cmsCached(
  ["public-analytics-config-v1"],
  async (): Promise<PublicAnalyticsConfig> => {
    const cfg = await resolveServerAnalyticsConfig();
    return {
      enabled: cfg.enabled,
      gtmContainerId: cfg.gtmContainerId,
      ga4MeasurementId: cfg.ga4MeasurementId,
      ga4ManagedViaGtm: cfg.ga4ManagedViaGtm,
      gscVerificationToken: cfg.gscVerificationToken,
      conversionEvents: cfg.conversionEvents,
    };
  },
  60,
);

/** Public-safe subset passed to PublicSiteChrome / AnalyticsProvider (contains ZERO secrets). */
export const getPublicAnalyticsConfig = cache(async (): Promise<PublicAnalyticsConfig> => {
  return loadPublicAnalyticsCached();
});

export async function viewAdminAnalyticsSettings(actor: Actor): Promise<AdminAnalyticsSettingsView> {
  assertCan(actor, "settings.view");
  const cfg = await resolveServerAnalyticsConfig();

  return {
    enabled: cfg.enabled,
    gtmContainerId: cfg.gtmContainerId,
    gtmSource: cfg.gtmSource,
    ga4MeasurementId: cfg.ga4MeasurementId,
    ga4Source: cfg.ga4Source,
    ga4ManagedViaGtm: cfg.ga4ManagedViaGtm,
    ga4PropertyId: cfg.ga4PropertyId,
    ga4PropertySource: cfg.ga4PropertySource,
    gscProperty: cfg.gscProperty,
    gscPropertySource: cfg.gscPropertySource,
    gscVerificationToken: cfg.gscVerificationToken,
    gscVerificationSource: cfg.gscVerificationSource,
    conversionEvents: cfg.conversionEvents,
    serviceAccount: {
      configured: Boolean(cfg.credentials),
      source: cfg.saSource,
      clientEmail: cfg.credentials?.client_email ?? null,
      projectId: cfg.credentials?.project_id ?? null,
      updatedAt: cfg.saUpdatedAt,
    },
    statuses: {
      gtm: !cfg.enabled ? "disabled" : cfg.gtmContainerId ? "configured" : "not_configured",
      ga4: !cfg.enabled
        ? "disabled"
        : cfg.gtmContainerId && cfg.ga4ManagedViaGtm
          ? "managed_via_gtm"
          : cfg.ga4MeasurementId
            ? "direct_configured"
            : "not_configured",
      ga4DataApi: !cfg.credentials
        ? "missing_credentials"
        : !cfg.ga4PropertyId
          ? "missing_property_id"
          : "ready",
      searchConsoleApi: !cfg.credentials
        ? "missing_credentials"
        : !cfg.gscProperty
          ? "missing_property"
          : "ready",
    },
  };
}

export async function saveAdminAnalyticsSettings(
  actor: Actor,
  input: z.infer<typeof analyticsSettingsInputSchema>,
): Promise<AdminAnalyticsSettingsView> {
  assertCan(actor, "settings.manage");
  const current = (await readStoredRow()) ?? {};

  const next: StoredAnalyticsSettings = {
    ...current,
    ...(input.enabled !== undefined ? { enabled: input.enabled } : {}),
    ...(input.gtmContainerId !== undefined ? { gtmContainerId: input.gtmContainerId } : {}),
    ...(input.ga4MeasurementId !== undefined ? { ga4MeasurementId: input.ga4MeasurementId } : {}),
    ...(input.ga4ManagedViaGtm !== undefined ? { ga4ManagedViaGtm: input.ga4ManagedViaGtm } : {}),
    ...(input.ga4PropertyId !== undefined ? { ga4PropertyId: input.ga4PropertyId } : {}),
    ...(input.gscProperty !== undefined ? { gscProperty: input.gscProperty } : {}),
    ...(input.gscVerificationToken !== undefined ? { gscVerificationToken: input.gscVerificationToken } : {}),
    ...(input.conversionEvents !== undefined
      ? {
          conversionEvents: {
            ...DEFAULT_CONVERSION_EVENTS,
            ...(current.conversionEvents ?? {}),
            ...input.conversionEvents,
          },
        }
      : {}),
  };

  await prisma.$transaction(async (tx) => {
    await tx.globalSetting.upsert({
      where: { key: ANALYTICS_SETTING_KEY },
      update: { value: next as never },
      create: { key: ANALYTICS_SETTING_KEY, value: next as never },
    });
    await auditTx(tx, {
      actorId: actor.id,
      action: "analytics.settings_updated",
      entity: "GlobalSetting",
      entityId: ANALYTICS_SETTING_KEY,
      metadata: {
        fields: Object.keys(input),
        enabled: next.enabled,
        gtmContainerId: next.gtmContainerId || null,
        ga4ManagedViaGtm: next.ga4ManagedViaGtm,
      } as never,
    });
  });

  refreshPublicSite();
  return viewAdminAnalyticsSettings(actor);
}

export async function saveGoogleServiceAccount(
  actor: Actor,
  rawJson: string,
): Promise<AdminAnalyticsSettingsView> {
  assertCan(actor, "settings.manage");
  const parsed = parseServiceAccountJson(rawJson);
  const encryptedJson = encrypt(JSON.stringify(parsed));
  const current = (await readStoredRow()) ?? {};

  const next: StoredAnalyticsSettings = {
    ...current,
    serviceAccount: {
      encryptedJson,
      clientEmail: parsed.client_email,
      projectId: parsed.project_id,
      updatedAt: new Date().toISOString(),
    },
  };

  await prisma.$transaction(async (tx) => {
    await tx.globalSetting.upsert({
      where: { key: ANALYTICS_SETTING_KEY },
      update: { value: next as never },
      create: { key: ANALYTICS_SETTING_KEY, value: next as never },
    });
    await auditTx(tx, {
      actorId: actor.id,
      action: "analytics.service_account_updated",
      entity: "GlobalSetting",
      entityId: ANALYTICS_SETTING_KEY,
      metadata: {
        clientEmail: parsed.client_email,
        projectId: parsed.project_id ?? null,
      } as never,
    });
  });

  return viewAdminAnalyticsSettings(actor);
}

export async function removeGoogleServiceAccount(actor: Actor): Promise<AdminAnalyticsSettingsView> {
  assertCan(actor, "settings.manage");
  const current = (await readStoredRow()) ?? {};
  const next: StoredAnalyticsSettings = { ...current, serviceAccount: null };

  await prisma.$transaction(async (tx) => {
    await tx.globalSetting.upsert({
      where: { key: ANALYTICS_SETTING_KEY },
      update: { value: next as never },
      create: { key: ANALYTICS_SETTING_KEY, value: next as never },
    });
    await auditTx(tx, {
      actorId: actor.id,
      action: "analytics.service_account_removed",
      entity: "GlobalSetting",
      entityId: ANALYTICS_SETTING_KEY,
      metadata: { message: "Removed stored Google API service account credentials" } as never,
    });
  });

  return viewAdminAnalyticsSettings(actor);
}
