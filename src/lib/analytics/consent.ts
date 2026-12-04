export const CONSENT_STORAGE_KEY = "kash_cookie_consent_v1";
export const OPEN_CONSENT_EVENT = "kash:open-cookie-preferences";

export interface CookieConsentPreferences {
  version: 1;
  necessary: true;
  analytics: boolean;
  /** Marketing/conversion measurement — always OFF by default (no ad personalization by default). */
  marketing: boolean;
  /** Ad personalization — always OFF by default; only enabled if user explicitly opts in via Manage Preferences. */
  adPersonalization: boolean;
  updatedAt: string;
}

export interface GoogleConsentModePayload {
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  analytics_storage: "granted" | "denied";
  functionality_storage: "granted";
  security_storage: "granted";
}

export function getDefaultGoogleConsentState(): GoogleConsentModePayload & { wait_for_update: number } {
  return {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500,
  };
}

export function toGoogleConsentPayload(prefs: CookieConsentPreferences): GoogleConsentModePayload {
  return {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing && prefs.adPersonalization ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };
}

export function loadConsentPreferences(): CookieConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (parsed.version !== 1 || typeof parsed.analytics !== "boolean") return null;
    return {
      version: 1,
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      adPersonalization: Boolean(parsed.marketing && parsed.adPersonalization),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function applyGoogleConsentUpdate(prefs: CookieConsentPreferences): void {
  if (typeof window === "undefined") return;
  const payload = toGoogleConsentPayload(prefs);

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", payload);
  } else {
    // Official Google Consent Mode v2 command queued onto dataLayer before gtag/GTM loads
    window.dataLayer.push(["consent", "update", payload]);
  }

  window.dataLayer.push({
    event: "kash_consent_update",
    analytics_storage: payload.analytics_storage,
    ad_storage: payload.ad_storage,
    ad_user_data: payload.ad_user_data,
    ad_personalization: payload.ad_personalization,
  });
}

export function saveConsentPreferences(
  input: Pick<CookieConsentPreferences, "analytics" | "marketing" | "adPersonalization">,
): CookieConsentPreferences {
  const prefs: CookieConsentPreferences = {
    version: 1,
    necessary: true,
    analytics: Boolean(input.analytics),
    marketing: Boolean(input.marketing),
    adPersonalization: Boolean(input.marketing && input.adPersonalization),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Best-effort storage
    }
    applyGoogleConsentUpdate(prefs);
  }
  return prefs;
}

export function openCookiePreferencesModal(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}
