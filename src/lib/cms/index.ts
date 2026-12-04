import { cache } from "react";
import { ApiCmsRepository } from "./adapters/api";
import { PrismaCmsRepository } from "./adapters/prisma";
import { StaticFallbackRepository } from "./adapters/static-fallback";
import type { CmsRepository } from "./repository";
import { cmsEnv } from "./env";
import { resolveTheme } from "@/lib/theme/theme";
import type { ArticleDocument, FooterConfig, GlobalSettings, HeaderConfig, ProjectDocument, ThemeConfig } from "./types";

export * from "./types";
export type { CmsRepository, PageSummary } from "./repository";

const fallback = new StaticFallbackRepository();
// Source of truth: the in-app database when DATABASE_URL is set (same deployment as the admin),
// otherwise the HTTP adapter (CMS_API_URL), otherwise static fallback only.
const api = process.env.DATABASE_URL ? new PrismaCmsRepository() : new ApiCmsRepository();
const hasSource = () => !!process.env.DATABASE_URL || !!cmsEnv.apiUrl;

/** First non-null/non-empty wins; the CMS is always consulted first, static content is the safety net. */
async function firstOf<T>(primary: () => Promise<T | null>, secondary: () => Promise<T | null>): Promise<T | null> {
  try {
    const p = await primary();
    if (p) return p;
  } catch {
    /* adapters should not throw; guard anyway */
  }
  return secondary();
}

async function listOf<T>(primary: () => Promise<T[]>, secondary: () => Promise<T[]>): Promise<T[]> {
  try {
    const p = await primary();
    if (p.length) return p;
  } catch {
    /* ignore */
  }
  return secondary();
}

/** Composed repository: API first (when configured), static fallback always available. */
export const cms: CmsRepository = {
  // Pages: only the CMS can produce them; null means "render the existing route implementation".
  getPageBySlug: (slug) => (hasSource() ? api.getPageBySlug(slug) : fallback.getPageBySlug()),
  getHomePage: () => (hasSource() ? api.getHomePage() : fallback.getHomePage()),
  listPublishedPages: () => (hasSource() ? api.listPublishedPages() : fallback.listPublishedPages()),
  getPreviewPage: (id, credential) => api.getPreviewPage(id, credential),
  getForm: (slug) => api.getForm(slug),
  getNavigation: () => firstOf(() => api.getNavigation(), () => fallback.getNavigation()),
  getFooter: () => firstOf(() => api.getFooter(), () => fallback.getFooter()),
  getTheme: () => firstOf(() => api.getTheme(), () => fallback.getTheme()),
  getGlobalSettings: () => firstOf(() => api.getGlobalSettings(), () => fallback.getGlobalSettings()),
  getPortfolio: async () => {
    if (process.env.DATABASE_URL) {
      // Database is authoritative when connected: deliberately unpublished projects never get overridden by static fallback.
      return api.getPortfolio();
    }
    return listOf(() => api.getPortfolio(), () => fallback.getPortfolio());
  },
  getPortfolioProject: async (slug) => {
    if (process.env.DATABASE_URL) {
      return api.getPortfolioProject(slug);
    }
    return firstOf(() => api.getPortfolioProject(slug), () => fallback.getPortfolioProject(slug));
  },
  getArticles: () => listOf(() => api.getArticles(), () => fallback.getArticles()),
  getArticle: (slug) => firstOf(() => api.getArticle(slug), () => fallback.getArticle(slug)),
};

/* ───────── per-request memoised, non-null helpers for server components ───────── */
export const getHeaderConfig = cache(async (): Promise<HeaderConfig> => (await cms.getNavigation()) ?? (await fallback.getNavigation())!);
export const getFooterConfig = cache(async (): Promise<FooterConfig> => (await cms.getFooter()) ?? (await fallback.getFooter())!);
export const getThemeConfig = cache(async (): Promise<ThemeConfig> => resolveTheme(await cms.getTheme()));
export const getSettings = cache(async (): Promise<GlobalSettings> => (await cms.getGlobalSettings()) ?? (await fallback.getGlobalSettings())!);
export const getPortfolioProjects = cache(async (): Promise<ProjectDocument[]> => cms.getPortfolio());
export const getFeaturedHomepageProjects = cache(async (limit = 6): Promise<ProjectDocument[]> => {
  const all = await getPortfolioProjects();
  const explicit = all
    .filter((p) => p.featuredOnHomepage)
    .sort((a, b) => (a.featuredOrder ?? a.displayOrder ?? 999) - (b.featuredOrder ?? b.displayOrder ?? 999));
  if (explicit.length > 0) return explicit.slice(0, limit);
  // If admin hasn't explicitly flagged featured items yet, prioritize REAL PROJECT -> STAGING -> IN DEVELOPMENT -> PROTOTYPE (exclude CONCEPT)
  const rank: Record<string, number> = { "REAL PROJECT": 0, STAGING: 1, "IN DEVELOPMENT": 2, PROTOTYPE: 3, CONCEPT: 4 };
  return all
    .filter((p) => p.projectStatus !== "CONCEPT")
    .sort((a, b) => (rank[a.projectStatus] ?? 9) - (rank[b.projectStatus] ?? 9) || (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
    .slice(0, limit);
});
export const getPublishedArticles = cache(async (): Promise<ArticleDocument[]> => cms.getArticles());
