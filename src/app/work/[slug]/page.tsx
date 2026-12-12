import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/fit";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cms, getSettings, getPortfolioProjects } from "@/lib/cms";
import { STATUS_LABEL } from "@/components/home/v6/status";
import { isValidSlugSegment } from "@/lib/cms/reserved-slugs";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/cms/JsonLd";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { CASE_STUDIES } from "@/data/case-studies";
import { normalizeRichText } from "@/lib/cms/richtext";
import type { ProjectDocument } from "@/lib/cms/types";

/** Unified CMS + verified static case-study route for /work/[slug]. */
export const revalidate = 60;
export const dynamicParams = true;

interface Props {
  params: Promise<{ slug: string }>;
}

function fromStaticStudy(slug: string): {
  project: ProjectDocument;
  statusNote?: string;
  isPromotionalCover?: boolean;
  relatedServices?: Array<{ label: string; href: string }>;
} | null {
  const s = CASE_STUDIES[slug];
  if (!s) return null;
  return {
    project: {
      id: `static-${s.slug}`,
      title: s.title,
      slug: s.slug,
      status: "published",
      projectStatus: s.status,
      category: s.subtitle || s.category,
      industry: s.industry,
      thumbnail: s.coverImage,
      coverAlt: s.coverAlt,
      hero: s.coverImage,
      heroAlt: s.coverAlt,
      desktopScreenshots: s.desktopScreenshots,
      mobileScreenshots: s.mobileScreenshots,
      description: s.description,
      technologies: s.technologies,
      problem: normalizeRichText(s.problem),
      solution: normalizeRichText(s.solution),
      features: s.features.map((f) => `${f.title}: ${f.description}`),
      architecture: normalizeRichText(s.architecture.map((a) => `${a.label}: ${a.description}`)),
      externalUrl: s.externalUrl,
      isOwnProduct: s.isOwnProduct,
      ownershipLabel: s.ownershipLabel,
      targetCustomers: s.targetCustomers,
      pricingLabel: s.pricingLabel,
      annualPriceInr: s.annualPriceInr,
      freeTrialLabel: s.freeTrialLabel,
      trialUrl: s.trialUrl,
      seo: s.seoTitle || s.seoDescription ? {
        title: s.seoTitle,
        description: s.seoDescription,
        ogImage: s.coverImage,
      } : undefined,
    },
    statusNote: s.statusNote,
    isPromotionalCover: s.isPromotionalCover,
    relatedServices: s.relatedServices,
  };
}

async function load(slug: string) {
  if (!isValidSlugSegment(slug)) return null;
  const cmsProj = await cms.getPortfolioProject(slug);
  const staticEntry = fromStaticStudy(slug);

  if (cmsProj && cmsProj.status === "published") {
    const merged: ProjectDocument = {
      ...cmsProj,
      industry: cmsProj.industry || staticEntry?.project.industry,
      desktopScreenshots: cmsProj.desktopScreenshots?.length ? cmsProj.desktopScreenshots : staticEntry?.project.desktopScreenshots,
      mobileScreenshots: cmsProj.mobileScreenshots?.length ? cmsProj.mobileScreenshots : staticEntry?.project.mobileScreenshots,
      problem: cmsProj.problem?.length ? cmsProj.problem : staticEntry?.project.problem,
      solution: cmsProj.solution?.length ? cmsProj.solution : staticEntry?.project.solution,
      features: cmsProj.features?.length ? cmsProj.features : staticEntry?.project.features,
      architecture: cmsProj.architecture?.length ? cmsProj.architecture : staticEntry?.project.architecture,
      technologies: cmsProj.technologies?.length ? cmsProj.technologies : staticEntry?.project.technologies,
      externalUrl: cmsProj.externalUrl || staticEntry?.project.externalUrl,
      isOwnProduct: cmsProj.isOwnProduct ?? staticEntry?.project.isOwnProduct,
      ownershipLabel: cmsProj.ownershipLabel || staticEntry?.project.ownershipLabel,
      targetCustomers: cmsProj.targetCustomers || staticEntry?.project.targetCustomers,
      pricingLabel: cmsProj.pricingLabel || staticEntry?.project.pricingLabel,
      annualPriceInr: cmsProj.annualPriceInr ?? staticEntry?.project.annualPriceInr,
      freeTrialLabel: cmsProj.freeTrialLabel || staticEntry?.project.freeTrialLabel,
      trialUrl: cmsProj.trialUrl || staticEntry?.project.trialUrl,
      seo: {
        ...staticEntry?.project.seo,
        ...cmsProj.seo,
      },
    };
    return {
      project: merged,
      statusNote: staticEntry?.statusNote,
      isPromotionalCover: staticEntry?.isPromotionalCover,
      relatedServices: staticEntry?.relatedServices,
    };
  }
  // When connected to Postgres, do not override deliberately unpublished CMS projects with static fallback
  if (process.env.DATABASE_URL) return null;
  return staticEntry;
}

export async function generateStaticParams() {
  const projects = await cms.getPortfolio();
  const slugs = new Set<string>([
    ...Object.keys(CASE_STUDIES),
    ...projects.map((p) => p.slug),
  ]);
  return [...slugs].filter(isValidSlugSegment).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await load(slug);
  if (!loaded) return { robots: { index: false, follow: false } };
  const { project } = loaded;
  const settings = await getSettings();
  // Fit title/description to search-result lengths whether they come from the CMS record or the static fallback.
  const stripBrand = (t: string) => t.replace(/\s*\|\s*KASH Technology\s*$/i, "");
  const fittedTitle = fitMetaTitle(stripBrand(project.seo?.title || project.title), settings.siteName);
  const fittedDescription = fitMetaDescription(project.seo?.description || project.description);
  return buildMetadata({
    path: `/work/${slug}`,
    seo: {
      ogImage: project.hero ?? project.thumbnail,
      ...project.seo,
      title: fittedTitle,
      ogTitle: fittedTitle,
      description: fittedDescription,
      ogDescription: fittedDescription,
    },
    settings,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const loaded = await load(slug);
  if (!loaded) notFound();
  const { project } = loaded;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kash-technology.com").replace(/\/+$/, "");
  const pageUrl = `${siteUrl}/work/${slug}`;
  const coverUrl = project.hero || project.thumbnail
    ? `${siteUrl}${(project.hero || project.thumbnail)!.startsWith("/") ? "" : "/"}${project.hero || project.thumbnail}`
    : undefined;

  const crumbs = breadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: project.title, href: `/work/${slug}` },
  ]);

  const productSchemas: Record<string, unknown>[] = [];
  if (project.isOwnProduct || slug === "restroclik") {
    const availability =
      project.projectStatus === "REAL PROJECT"
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder";
    const offer =
      typeof project.annualPriceInr === "number"
        ? {
            "@type": "Offer",
            price: String(project.annualPriceInr),
            priceCurrency: "INR",
            availability,
            url: pageUrl,
            ...(project.pricingLabel || project.freeTrialLabel
              ? {
                  description: [project.pricingLabel, project.freeTrialLabel].filter(Boolean).join(" • "),
                }
              : {}),
          }
        : undefined;

    productSchemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: project.title,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Mobile Browser (PWA)",
      description: project.seo?.description || project.description,
      url: pageUrl,
      ...(coverUrl ? { image: coverUrl } : {}),
      creator: {
        "@type": "Organization",
        name: "KASH Technology",
        url: siteUrl,
      },
      ...(offer ? { offers: offer } : {}),
      ...(project.features?.length ? { featureList: project.features } : {}),
    });

    productSchemas.push({
      "@context": "https://schema.org",
      "@type": "Product",
      name: project.title,
      category: project.category,
      description: project.seo?.description || project.description,
      url: pageUrl,
      ...(coverUrl ? { image: coverUrl } : {}),
      brand: {
        "@type": "Brand",
        name: "KASH Technology",
      },
      ...(offer ? { offers: offer } : {}),
    });
  }

  const portfolio = await getPortfolioProjects();
  const related = portfolio
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category) || (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.category,
      image: p.thumbnail || p.hero || "/images/projects/fuelops-cover.webp",
      href: p.internalHref || `/work/${p.slug}`,
      statusLabel: STATUS_LABEL[p.projectStatus],
    }));

  return (
    <>
      {crumbs && <JsonLd data={crumbs} />}
      {productSchemas.length > 0 && <JsonLd data={productSchemas} />}
      <ProjectDetail
        project={project}
        statusNote={loaded.statusNote}
        isPromotionalCover={loaded.isPromotionalCover}
        relatedServices={loaded.relatedServices}
        related={related}
      />
    </>
  );
}
