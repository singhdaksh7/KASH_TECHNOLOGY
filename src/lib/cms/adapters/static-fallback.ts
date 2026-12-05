import { SITE_CONFIG } from "@/lib/constants";
import { INSIGHT_ARTICLES } from "@/lib/insights-data";
import { APPROVED_PROJECTS } from "@/data/approved-projects";
import { CASE_STUDIES } from "@/data/case-studies";
import { DEFAULT_THEME } from "@/lib/theme/theme";
import type { CmsRepository } from "../repository";
import { FALLBACK_FOOTER, FALLBACK_HEADER } from "../fallback-content";
import { normalizeRichText } from "../richtext";
import type { ArticleDocument, GlobalSettings, ProjectDocument } from "../types";

/**
 * Adapter over the content that is hardcoded in the repo today. It makes the
 * public site fully functional with an empty CMS database: page-level
 * methods return null (the existing route implementation IS the fallback),
 * while config/list methods return the current static data.
 */

const PROJECTS: ProjectDocument[] = APPROVED_PROJECTS.map((p, idx): ProjectDocument => {
  const slug = p.slug || (p.href.startsWith("/work/") ? p.href.slice(6) : p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  const cs = Object.values(CASE_STUDIES).find((c) => c.slug === slug);
  return {
    id: `static-${slug}`,
    title: p.title,
    slug,
    status: "published",
    projectStatus: p.statusType,
    category: p.category,
    industry: p.industry ?? cs?.industry,
    thumbnail: p.image,
    coverAlt: p.coverAlt,
    featuredImage: p.image,
    hero: p.image,
    heroAlt: p.coverAlt,
    desktopScreenshots: cs?.desktopScreenshots,
    mobileScreenshots: cs?.mobileScreenshots,
    displayOrder: idx + 1,
    featuredOnHomepage: Boolean(p.featuredOnHomepage),
    featuredOrder: p.featuredOrder,
    isOwnProduct: Boolean(p.isOwnProduct ?? cs?.isOwnProduct),
    ownershipLabel: p.ownershipLabel ?? cs?.ownershipLabel,
    targetCustomers: cs?.targetCustomers,
    pricingLabel: p.pricingLabel ?? cs?.pricingLabel,
    annualPriceInr: cs?.annualPriceInr,
    freeTrialLabel: p.freeTrialLabel ?? cs?.freeTrialLabel,
    trialUrl: cs?.trialUrl,
    description: p.description,
    technologies: cs?.technologies,
    features: cs?.features.map((f) => `${f.title}: ${f.description}`),
    problem: cs ? normalizeRichText(cs.problem) : undefined,
    solution: cs ? normalizeRichText(cs.solution) : undefined,
    architecture: cs ? normalizeRichText(cs.architecture.map((a) => `${a.label}: ${a.description}`)) : undefined,
    externalUrl: cs?.externalUrl,
    internalHref: p.href,
  };
});

const ARTICLES: ArticleDocument[] = INSIGHT_ARTICLES.map((a) => ({
  id: a.slug,
  title: a.title,
  slug: a.slug,
  status: "published",
  excerpt: a.excerpt,
  category: a.category,
  author: a.author,
  publishedAt: a.publishedAt,
  readTime: a.readTime,
  content: normalizeRichText(a.contentHtml),
}));

const SETTINGS: GlobalSettings = {
  siteName: SITE_CONFIG.companyName,
  siteUrl: SITE_CONFIG.websiteUrl,
  tagline: SITE_CONFIG.tagline,
  defaultSeo: {
    title: "KASH Technology | Websites, Mobile Apps, Custom Software & Digital Marketing",
    description:
      "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing.",
    ogImage: "/images/logo/kash-logo-emblem.jpg",
    index: true,
    follow: true,
  },
  contactEmail: SITE_CONFIG.contactEmail,
  contactPhone: SITE_CONFIG.contactPhonePrimary,
  social: FALLBACK_FOOTER.social,
  organization: {
    name: SITE_CONFIG.companyName,
    logo: "/images/logo/kash-logo-transparent.png",
    description:
      "Technology and creative agency building websites, mobile apps, custom business software, branding, video content and digital marketing.",
  },
};

export class StaticFallbackRepository implements CmsRepository {
  async getPageBySlug() {
    return null;
  }
  async getHomePage() {
    return null;
  }
  async listPublishedPages() {
    return [];
  }
  async getNavigation() {
    return FALLBACK_HEADER;
  }
  async getFooter() {
    return FALLBACK_FOOTER;
  }
  async getTheme() {
    return DEFAULT_THEME;
  }
  async getGlobalSettings() {
    return SETTINGS;
  }
  async getPortfolio() {
    return PROJECTS;
  }
  async getPortfolioProject(slug: string) {
    return PROJECTS.find((p) => p.slug === slug) ?? null;
  }
  async getArticles() {
    return ARTICLES;
  }
  async getArticle(slug: string) {
    return ARTICLES.find((a) => a.slug === slug) ?? null;
  }
  async getForm() {
    return null;
  }
  async getPreviewPage() {
    return null;
  }
}
