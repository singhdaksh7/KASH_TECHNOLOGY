import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cms, getSettings } from "@/lib/cms";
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
  return buildMetadata({
    path: `/work/${slug}`,
    seo: {
      title: `${project.title} | ${settings.siteName}`,
      description: project.description,
      ogImage: project.hero ?? project.thumbnail,
      ...project.seo,
    },
    settings,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const loaded = await load(slug);
  if (!loaded) notFound();
  const crumbs = breadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: loaded.project.title, href: `/work/${slug}` },
  ]);
  return (
    <>
      {crumbs && <JsonLd data={crumbs} />}
      <ProjectDetail
        project={loaded.project}
        statusNote={loaded.statusNote}
        isPromotionalCover={loaded.isPromotionalCover}
        relatedServices={loaded.relatedServices}
      />
    </>
  );
}
