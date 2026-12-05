/**
 * Idempotent, non-destructive KASH Technology V5.0 production CMS synchronization script.
 *
 * What it synchronizes:
 *  1. All 10 verified V5.0 PortfolioProject records (upgraded 16:9 WebP covers, alt texts,
 *     accurate development/deployment statuses, truthful case-study details, display order, SEO).
 *     Legacy unused concept `kasba-express` is non-destructively moved to DRAFT (never deleted).
 *  2. All 33 published Page + SeoMetadata records (Homepage, Website Development with approved
 *     Baghpat SEO RTF metadata, all 17 other service pages, all 8 location pages, core pages)
 *     including canonical URLs, OG metadata, focus/secondary keywords, and schemaType settings.
 *  3. GlobalSetting `header` (official logo URL) and `footer` (V5.0 copy + `/sitemap.xml` link).
 *
 * What it NEVER modifies or deletes:
 *  - Users, Roles, Permissions, Sessions, 2FA credentials
 *  - Leads, LeadNotes, LeadActivities, Forms, FormSubmissions
 *  - Clients, ClientReviews (Client Showcase)
 *  - MediaAssets, AuditLogs, EmailSettings, EmailTemplates, user-created draft pages
 */
import { PrismaClient, type Prisma } from "@prisma/client";
import { APPROVED_PROJECTS } from "../src/data/approved-projects";
import { CASE_STUDIES } from "../src/data/case-studies";
import { LOCATIONS_DATA } from "../src/lib/locations-data";

const prisma = new PrismaClient();
const json = (v: unknown) => v as Prisma.InputJsonValue;

interface PageSeoSync {
  slug: string;
  pageTitle?: string;
  seoTitle: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  focusKeyword: string;
  secondaryKeywords: string;
  schemaType: "WebPage" | "Service" | "LocalBusiness" | "Organization";
  targetLocation: string;
  searchIntent: "Informational" | "Commercial" | "Transactional" | "Navigational";
  contentSource?: string;
}

const DEFAULT_OG = "/images/logo/kash-logo-emblem.jpg";

const PAGE_SEO_MAP: PageSeoSync[] = [
  {
    slug: "/",
    pageTitle: "Home",
    seoTitle: "KASH Technology | Websites, Mobile Apps, Custom Software & Digital Marketing",
    description:
      "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing. Serving Baghpat, Western UP, Delhi NCR and clients worldwide.",
    canonicalUrl: "/",
    ogImage: DEFAULT_OG,
    focusKeyword: "KASH Technology",
    secondaryKeywords: "Website Development, Custom Software Development, Mobile Apps, Digital Marketing, Baghpat, Delhi NCR",
    schemaType: "Organization",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Navigational",
  },
  {
    slug: "/website-development",
    pageTitle: "Website Development Company in Baghpat",
    seoTitle: "Website Development Company in Baghpat | KASH Technology",
    description:
      "KASH Technology offers custom website development in Baghpat, including business websites, e-commerce, responsive design and SEO-friendly websites.",
    canonicalUrl: "/website-development",
    ogImage: "/images/projects/icds-cover.webp",
    focusKeyword: "Website Development Company in Baghpat",
    secondaryKeywords:
      "Custom Website Development Company in Baghpat, Custom Website Development Services in Baghpat, Business Website Development, E-commerce Website Development, WordPress Website Development, Responsive Website Development, SEO-Friendly Website Development",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
    contentSource: "Approved SEO RTF",
  },
  {
    slug: "/services",
    seoTitle: "Services — Custom Technology Services for Growing Businesses | KASH Technology",
    description:
      "End-to-end technology services: Web Development, Mobile Apps, Custom Software, AI Automation, ERP / CRM Systems, E-commerce Solutions, API Integrations, and Cloud Deployment.",
    canonicalUrl: "/services",
    ogImage: DEFAULT_OG,
    focusKeyword: "Technology and Digital Services",
    secondaryKeywords: "Website Development, Custom Software, Mobile Apps, Digital Marketing, SEO Services",
    schemaType: "WebPage",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/solutions",
    seoTitle: "Business Software & Industry Solutions | KASH Technology",
    description:
      "Practical software solutions including Startup MVPs, Business Automation, ERP and CRM systems, E-commerce stores, AI workflows and internal tools.",
    canonicalUrl: "/solutions",
    ogImage: DEFAULT_OG,
    focusKeyword: "Business Software Solutions",
    secondaryKeywords: "Startup MVPs, ERP Systems, CRM Platforms, Business Automation, Internal Tools",
    schemaType: "WebPage",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/portfolio",
    seoTitle: "Portfolio — Selected Work & Case Studies | KASH Technology",
    description:
      "Explore our recent web platforms, custom apps, software systems, and creative digital projects engineered for business growth.",
    canonicalUrl: "/portfolio",
    ogImage: "/images/projects/fuelops-cover.webp",
    focusKeyword: "KASH Technology Portfolio",
    secondaryKeywords: "Web Development Portfolio, ERP Case Studies, SchoolSync, FuelOps, Dr. Ratna Saxena IVF",
    schemaType: "WebPage",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/about",
    seoTitle: "About Us — Full-Service Digital Agency | KASH Technology",
    description:
      "Learn about KASH Technology's philosophy. We are a full-service digital agency combining engineering, creative content, marketing, and automation.",
    canonicalUrl: "/about",
    ogImage: DEFAULT_OG,
    focusKeyword: "About KASH Technology",
    secondaryKeywords: "Technology Studio, Software Engineering Team, Baghpat, Western UP, Delhi NCR",
    schemaType: "Organization",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Navigational",
  },
  {
    slug: "/contact",
    seoTitle: "Contact KASH Technology — Start Your Project",
    description:
      "Tell us about your project. KASH Technology builds websites, apps, custom software, content and digital marketing for businesses across Delhi NCR, Western UP and beyond.",
    canonicalUrl: "/contact",
    ogImage: DEFAULT_OG,
    focusKeyword: "Contact KASH Technology",
    secondaryKeywords: "Project Consultation, Website Quote, Software Development Inquiry, Baghpat, Delhi NCR",
    schemaType: "WebPage",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Transactional",
  },
  {
    slug: "/insights",
    seoTitle: "Insights & Engineering Perspectives | KASH Technology",
    description:
      "Practical engineering blueprints, software architecture insights, and technology strategy for growing businesses in Delhi NCR and Western UP.",
    canonicalUrl: "/insights",
    ogImage: DEFAULT_OG,
    focusKeyword: "Software Engineering Insights",
    secondaryKeywords: "Custom ERP Blueprint, Next.js E-commerce Architecture, Custom Software ROI",
    schemaType: "WebPage",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Informational",
  },
  {
    slug: "/custom-software-development",
    seoTitle: "Custom Software Development Company in Delhi NCR & Western UP | KASH Technology",
    description:
      "Bespoke software development, custom business software, ERP systems, CRM platforms, and workflow automation engineered for businesses across Delhi NCR, Noida, Meerut, Ghaziabad, and Western UP.",
    canonicalUrl: "/custom-software-development",
    ogImage: "/images/projects/fuelops-cover.webp",
    focusKeyword: "Custom Software Development Company",
    secondaryKeywords: "Bespoke Business Software, Custom ERP, Custom CRM, Workflow Automation, Delhi NCR, Western UP",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/mobile-app-development",
    seoTitle: "Mobile App Development Company in Delhi NCR | iOS & Android | KASH Technology",
    description:
      "Custom mobile application development for iOS and Android. High-performance React Native and Flutter apps engineered for businesses in Delhi NCR and Western UP.",
    canonicalUrl: "/mobile-app-development",
    ogImage: "/images/projects/mapango-cover.webp",
    focusKeyword: "Mobile App Development Company in Delhi NCR",
    secondaryKeywords: "iOS App Development, Android App Development, React Native, Flutter Apps",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/erp-development",
    seoTitle: "Custom ERP Development Company in Delhi NCR & Western UP | KASH Technology",
    description:
      "Custom ERP software development for manufacturing, distribution, schools, and enterprises across Delhi NCR, Noida, Meerut, and Western UP.",
    canonicalUrl: "/erp-development",
    ogImage: "/images/projects/manufacturing-erp-cover.webp",
    focusKeyword: "Custom ERP Development Company",
    secondaryKeywords: "Manufacturing ERP, School ERP, Contractor ERP, Inventory & Billing Software",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh, Meerut, Baghpat",
    searchIntent: "Commercial",
  },
  {
    slug: "/crm-development",
    seoTitle: "Custom CRM Software Development Company | Delhi NCR | KASH Technology",
    description:
      "Custom CRM development for businesses across Delhi NCR. Build sales pipelines, lead attribution, automated follow-ups, and customer databases.",
    canonicalUrl: "/crm-development",
    ogImage: "/images/projects/digitalclik-cover.webp",
    focusKeyword: "Custom CRM Software Development Company",
    secondaryKeywords: "Sales Pipeline CRM, Lead Management Software, Custom CRM Delhi NCR",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/ecommerce-development",
    seoTitle: "E-Commerce Website & App Development | Delhi NCR | KASH Technology",
    description:
      "Custom e-commerce websites and mobile shopping apps built for fast browsing, smooth checkout and reliable order management.",
    canonicalUrl: "/ecommerce-development",
    ogImage: "/images/projects/mapango-cover.webp",
    focusKeyword: "E-Commerce Website Development",
    secondaryKeywords: "Online Store Development, E-commerce App, Payment Gateway Integration, Delhi NCR, Baghpat",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/ai-automation",
    seoTitle: "AI & Business Automation Solutions Company | Delhi NCR | KASH Technology",
    description:
      "Custom AI integration, LLM agent development, document OCR parsing, and business process automation for enterprises in Delhi NCR and Western UP.",
    canonicalUrl: "/ai-automation",
    ogImage: DEFAULT_OG,
    focusKeyword: "AI & Business Automation Solutions",
    secondaryKeywords: "AI Workflows, Document Processing, Business Automation, Delhi NCR",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/business-automation",
    seoTitle: "Business Process Automation & Software Engineering | KASH Technology",
    description:
      "Business process automation services for companies across Delhi NCR. Eliminate manual spreadsheet entries, paper approvals, and repetitive tasks.",
    canonicalUrl: "/business-automation",
    ogImage: DEFAULT_OG,
    focusKeyword: "Business Process Automation",
    secondaryKeywords: "Workflow Automation, Approval Systems, Operational Dashboards, Delhi NCR",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/saas-development",
    seoTitle: "SaaS Application Development Company | Multi-Tenant Cloud Software | KASH Technology",
    description:
      "Multi-tenant SaaS application development. Scalable cloud architectures, subscription billing, tenant data isolation, and API engineering.",
    canonicalUrl: "/saas-development",
    ogImage: "/images/projects/digitalclik-cover.webp",
    focusKeyword: "SaaS Application Development Company",
    secondaryKeywords: "Multi-Tenant SaaS, Cloud Software Engineering, Subscription Platforms",
    schemaType: "Service",
    targetLocation: "Delhi NCR, India",
    searchIntent: "Commercial",
  },
  {
    slug: "/api-integration",
    seoTitle: "Custom API Development & Systems Integration Company | KASH Technology",
    description:
      "Custom API development and third-party systems integration. Connect ERPs, CRMs, payment gateways, messaging services, and backend databases.",
    canonicalUrl: "/api-integration",
    ogImage: DEFAULT_OG,
    focusKeyword: "Custom API Development & Systems Integration",
    secondaryKeywords: "Payment Gateway Integration, ERP API Integration, WhatsApp API, Webhook Automation",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/social-media-management",
    seoTitle: "Social Media Management Services | KASH Technology",
    description:
      "End-to-end social media management for Instagram, LinkedIn, and Facebook. Consistent posting, custom content calendars, community engagement, and growth analytics.",
    canonicalUrl: "/social-media-management",
    ogImage: DEFAULT_OG,
    focusKeyword: "Social Media Management Services",
    secondaryKeywords: "Instagram Management, LinkedIn Marketing, Content Calendar, Brand Engagement",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/content-creation",
    seoTitle: "Content Creation Services | KASH Technology",
    description:
      "High-retention reels, short-form videos, branded social graphics, and product creatives. We design content that captures attention and elevates your brand.",
    canonicalUrl: "/content-creation",
    ogImage: DEFAULT_OG,
    focusKeyword: "Content Creation Services",
    secondaryKeywords: "Short-Form Video, Brand Graphics, Product Creatives, Social Content",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/video-editing",
    seoTitle: "Professional Video Editing Services | KASH Technology",
    description:
      "High-retention video editing built for attention. Short-form reels, YouTube production, ad creatives, motion graphics, and sound design. Engineered for brands that care about quality.",
    canonicalUrl: "/video-editing",
    ogImage: DEFAULT_OG,
    focusKeyword: "Professional Video Editing Services",
    secondaryKeywords: "Reels Editing, YouTube Editing, Ad Creative Production, Motion Graphics",
    schemaType: "Service",
    targetLocation: "Delhi NCR, India",
    searchIntent: "Commercial",
  },
  {
    slug: "/digital-marketing",
    seoTitle: "Full-Funnel Digital Marketing Services | KASH Technology",
    description:
      "Digital marketing built around growth. Multi-channel campaign strategy, performance ads, lead funnels, SEO, content marketing, and conversion optimization.",
    canonicalUrl: "/digital-marketing",
    ogImage: DEFAULT_OG,
    focusKeyword: "Digital Marketing Services",
    secondaryKeywords: "Performance Marketing, Local SEO, Lead Generation, Social Media Marketing",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/performance-marketing",
    seoTitle: "Performance Marketing Services | Meta & Google Ads | KASH Technology",
    description:
      "Disciplined performance marketing on Meta Ads and Google Ads. Campaign strategy, audience targeting, conversion landing pages, and transparent reporting.",
    canonicalUrl: "/performance-marketing",
    ogImage: DEFAULT_OG,
    focusKeyword: "Performance Marketing Services",
    secondaryKeywords: "Meta Ads Management, Google Ads Campaigns, Conversion Landing Pages",
    schemaType: "Service",
    targetLocation: "Delhi NCR, Western Uttar Pradesh",
    searchIntent: "Commercial",
  },
  {
    slug: "/lead-generation",
    seoTitle: "Lead Generation & Pipeline Automation Services | KASH Technology",
    description:
      "End-to-end lead generation combining paid campaigns, high-converting landing pages, instant WhatsApp workflows, automated CRM capture, and lead qualification.",
    canonicalUrl: "/lead-generation",
    ogImage: DEFAULT_OG,
    focusKeyword: "Lead Generation Services",
    secondaryKeywords: "Pipeline Automation, WhatsApp Lead Capture, Landing Page Optimization",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/branding",
    seoTitle: "Brand Strategy & Visual Identity Systems | KASH Technology",
    description:
      "Bespoke brand identity engineering. Logo systems, typography, curated color palettes, social media identity, and comprehensive brand guidelines built for modern companies.",
    canonicalUrl: "/branding",
    ogImage: DEFAULT_OG,
    focusKeyword: "Brand Strategy & Visual Identity",
    secondaryKeywords: "Logo Design, Visual Identity, Brand Guidelines, Social Media Branding",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
  {
    slug: "/seo-services",
    seoTitle: "Technical & Local SEO Services | KASH Technology",
    description:
      "Improve search visibility and organic discovery. Technical SEO audits, local Google Business optimization, schema markup, Core Web Vitals, and content planning.",
    canonicalUrl: "/seo-services",
    ogImage: DEFAULT_OG,
    focusKeyword: "Technical & Local SEO Services",
    secondaryKeywords: "Local SEO Baghpat, Technical SEO Audit, Schema Markup, Google Search Visibility",
    schemaType: "Service",
    targetLocation: "Baghpat, Western Uttar Pradesh, Delhi NCR",
    searchIntent: "Commercial",
  },
];

// Add all 8 location pages directly from LOCATIONS_DATA
for (const loc of Object.values(LOCATIONS_DATA)) {
  PAGE_SEO_MAP.push({
    slug: `/${loc.slug}`,
    seoTitle: loc.metaTitle,
    description: loc.metaDescription,
    canonicalUrl: `/${loc.slug}`,
    ogImage: DEFAULT_OG,
    focusKeyword: `Website & Software Development in ${loc.name}`,
    secondaryKeywords: `${loc.name} Website Development, ${loc.name} Custom Software, ${loc.region}, KASH Technology`,
    schemaType: "LocalBusiness",
    targetLocation: `${loc.name}, ${loc.region}`,
    searchIntent: "Commercial",
  });
}

async function syncPortfolio() {
  let created = 0;
  let updated = 0;
  const baseStamp = Date.now();

  for (const [i, p] of APPROVED_PROJECTS.entries()) {
    const slug = p.slug || p.href.replace(/^\/work\//, "");
    const cs = CASE_STUDIES[slug];
    const catSlug = p.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const cat = await prisma.portfolioCategory.upsert({
      where: { slug: catSlug },
      update: { name: p.category },
      create: { name: p.category, slug: catSlug },
    });

    const seoTitle = cs ? `${cs.title} — ${cs.subtitle} | KASH Technology` : `${p.title} | KASH Technology`;
    const contentPayload = {
      projectType: p.statusType,
      category: p.category,
      industry: p.industry ?? cs?.industry ?? cs?.category ?? p.category,
      shortDescription: p.description,
      fullDescription: cs?.description ?? p.description,
      thumbnail: p.image,
      coverAlt: p.coverAlt ?? cs?.coverAlt ?? `${p.title} — ${p.category}`,
      featuredImage: p.image,
      heroImage: p.image,
      heroAlt: p.coverAlt ?? cs?.coverAlt ?? `${p.title} — ${p.category}`,
      desktopScreenshots: cs?.desktopScreenshots ?? [],
      mobileScreenshots: cs?.mobileScreenshots ?? [],
      gallery: [],
      displayOrder: i + 1,
      featured: Boolean(p.featuredOnHomepage),
      featuredOnHomepage: Boolean(p.featuredOnHomepage),
      featuredOrder: p.featuredOrder ?? (p.featuredOnHomepage ? i + 1 : 0),
      isOwnProduct: Boolean(p.isOwnProduct ?? cs?.isOwnProduct),
      ownershipLabel: p.ownershipLabel ?? cs?.ownershipLabel ?? "",
      targetCustomers: cs?.targetCustomers ?? "",
      pricingLabel: p.pricingLabel ?? cs?.pricingLabel ?? "",
      ...(typeof cs?.annualPriceInr === "number" ? { annualPriceInr: cs.annualPriceInr } : {}),
      freeTrialLabel: p.freeTrialLabel ?? cs?.freeTrialLabel ?? "",
      trialUrl: cs?.trialUrl ?? "",
      technologies: cs?.technologies ?? [],
      services: [],
      problem: cs?.problem ?? [],
      solution: cs?.solution ?? [],
      features: (cs?.features ?? []).map((f) => ({
        title: `${f.title}: ${f.description}`,
      })),
      architecture: (cs?.architecture ?? []).map((a) => ({
        label: a.label,
        description: a.description ?? "",
      })),
      externalUrl: p.externalUrl ?? cs?.externalUrl ?? "",
      caseStudyUrl: p.href,
      clickBehaviour: "Open Case Study",
      seo: {
        title: cs?.seoTitle ?? seoTitle,
        metaDescription: cs?.seoDescription ?? p.description,
        slug,
        canonicalUrl: p.href,
        focusKeyword: p.title,
        secondaryKeywords: `${p.category}, ${p.industry ?? ""}, KASH Technology`.replace(/,\s*,/g, ","),
        ogTitle: cs?.seoTitle ?? seoTitle,
        ogDescription: cs?.seoDescription ?? p.description,
        ogImage: p.image,
        index: true,
        follow: true,
      },
    };

    const existing = await prisma.portfolioProject.findUnique({ where: { slug } });
    if (existing) {
      const existingContent = (existing.content ?? {}) as Record<string, unknown>;
      // Preserve any admin-uploaded desktop/mobile screenshots or gallery images if already present
      const preservedDesktop = Array.isArray(existingContent.desktopScreenshots) && existingContent.desktopScreenshots.length > 0
        ? existingContent.desktopScreenshots
        : contentPayload.desktopScreenshots;
      const preservedMobile = Array.isArray(existingContent.mobileScreenshots) && existingContent.mobileScreenshots.length > 0
        ? existingContent.mobileScreenshots
        : contentPayload.mobileScreenshots;
      const preservedGallery = Array.isArray(existingContent.gallery) && existingContent.gallery.length > 0
        ? existingContent.gallery
        : contentPayload.gallery;

      await prisma.portfolioProject.update({
        where: { id: existing.id },
        data: {
          title: p.title,
          status: "PUBLISHED",
          deletedAt: null,
          summary: p.description,
          categoryId: cat.id,
          publishedAt: existing.publishedAt ?? new Date(baseStamp - i * 60_000),
          content: json({
            ...contentPayload,
            desktopScreenshots: preservedDesktop,
            mobileScreenshots: preservedMobile,
            gallery: preservedGallery,
          }),
        },
      });
      updated++;
    } else {
      await prisma.portfolioProject.create({
        data: {
          title: p.title,
          slug,
          status: "PUBLISHED",
          summary: p.description,
          categoryId: cat.id,
          publishedAt: new Date(baseStamp - i * 60_000),
          content: json(contentPayload),
        },
      });
      created++;
    }
  }

  // Non-destructively move retired legacy concept `kasba-express` to DRAFT so it does not appear publicly
  const legacy = await prisma.portfolioProject.findUnique({ where: { slug: "kasba-express" } });
  let legacyDrafted = false;
  if (legacy && legacy.status === "PUBLISHED") {
    await prisma.portfolioProject.update({
      where: { id: legacy.id },
      data: { status: "DRAFT" },
    });
    legacyDrafted = true;
  }

  console.log(`Portfolio sync: ${created} created, ${updated} updated, legacy kasba-express drafted=${legacyDrafted}`);
}

async function syncPagesAndSeo() {
  let synced = 0;
  let missing = 0;

  for (const item of PAGE_SEO_MAP) {
    const page = await prisma.page.findUnique({
      where: { slug: item.slug },
      include: { seo: true },
    });
    if (!page) {
      missing++;
      console.log(`  [skip] Page not found in DB: ${item.slug}`);
      continue;
    }

    if (item.pageTitle && page.title !== item.pageTitle) {
      await prisma.page.update({
        where: { id: page.id },
        data: { title: item.pageTitle },
      });
    }

    const structuredData = {
      schemaType: item.schemaType,
      targetLocation: item.targetLocation,
      searchIntent: item.searchIntent,
      ...(item.contentSource ? { contentSource: item.contentSource } : {}),
    };

    const seoPayload = {
      title: item.seoTitle,
      description: item.description,
      canonicalUrl: item.canonicalUrl,
      robots: "index,follow",
      ogTitle: item.seoTitle,
      ogDescription: item.description,
      ogImage: item.ogImage,
      twitterImage: item.ogImage,
      focusKeyword: item.focusKeyword,
      secondaryKeywords: item.secondaryKeywords,
      structuredData: json(structuredData),
    };

    if (page.seo) {
      await prisma.seoMetadata.update({
        where: { id: page.seo.id },
        data: seoPayload,
      });
    } else {
      await prisma.seoMetadata.create({
        data: {
          pageId: page.id,
          ...seoPayload,
        },
      });
    }
    synced++;
  }

  console.log(`Pages & SEO sync: ${synced} synchronized, ${missing} skipped`);
}

async function syncGlobalSettings() {
  const header = await prisma.globalSetting.findUnique({ where: { key: "header" } });
  if (header && header.value && typeof header.value === "object") {
    const val = { ...(header.value as Record<string, unknown>) };
    val.logoUrl = "/images/logo/kash-logo-transparent.webp";
    await prisma.globalSetting.update({ where: { key: "header" }, data: { value: json(val) } });
  }

  const footer = await prisma.globalSetting.findUnique({ where: { key: "footer" } });
  if (footer && footer.value && typeof footer.value === "object") {
    const val = { ...(footer.value as Record<string, unknown>) };
    val.description =
      "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing.";
    if (Array.isArray(val.legalLinks)) {
      val.legalLinks = val.legalLinks.map((link: unknown) => {
        if (link && typeof link === "object" && (link as { url?: string }).url === "/sitemap") {
          return { ...(link as Record<string, unknown>), url: "/sitemap.xml" };
        }
        return link;
      });
    }
    await prisma.globalSetting.update({ where: { key: "footer" }, data: { value: json(val) } });
  }
  const nav = await prisma.globalSetting.findUnique({ where: { key: "navigation" } });
  if (nav && Array.isArray(nav.value)) {
    const items = (nav.value as Array<Record<string, unknown>>).map((item) => {
      if (item.url === "/services" && Array.isArray(item.children)) {
        const children = item.children as Array<{ url?: string; label?: string; id?: string; visible?: boolean; openNewTab?: boolean }>;
        const hasEcom = children.some((c) => c.url === "/ecommerce-development");
        const hasLead = children.some((c) => c.url === "/lead-generation");
        const nextChildren = [...children];
        if (!hasEcom) {
          nextChildren.splice(1, 0, {
            id: "nav-2-ecom",
            label: "E-commerce Development",
            url: "/ecommerce-development",
            visible: true,
            openNewTab: false,
          });
        }
        if (!hasLead) {
          nextChildren.push({
            id: "nav-2-lead",
            label: "Lead Generation",
            url: "/lead-generation",
            visible: true,
            openNewTab: false,
          });
        }
        return { ...item, children: nextChildren };
      }
      return item;
    });
    await prisma.globalSetting.update({ where: { key: "navigation" }, data: { value: json(items) } });
  }
  console.log("GlobalSettings sync: navigation, header logoUrl and footer description/sitemap.xml updated");
}

async function main() {
  const before = {
    leads: await prisma.lead.count(),
    users: await prisma.user.count(),
    clients: await prisma.client.count(),
    reviews: await prisma.clientReview.count(),
    media: await prisma.mediaAsset.count(),
  };

  await syncPortfolio();
  await syncPagesAndSeo();
  await syncGlobalSettings();

  const after = {
    leads: await prisma.lead.count(),
    users: await prisma.user.count(),
    clients: await prisma.client.count(),
    reviews: await prisma.clientReview.count(),
    media: await prisma.mediaAsset.count(),
    publishedPortfolio: await prisma.portfolioProject.count({ where: { status: "PUBLISHED", deletedAt: null } }),
    seoWithTitle: await prisma.seoMetadata.count({ where: { title: { not: null } } }),
  };

  console.log("Preserved entity counts (before -> after):", JSON.stringify({ before, after }));
}

main()
  .catch((err) => {
    console.error("V5.0 CMS sync failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
