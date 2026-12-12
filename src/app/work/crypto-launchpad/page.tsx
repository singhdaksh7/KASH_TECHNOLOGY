import { Metadata } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { normalizeRichText } from "@/lib/cms/richtext";
import { JsonLd } from "@/components/cms/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";

const cs = CASE_STUDIES["crypto-launchpad"];
const pageTitle = `${cs.title} — Token Creation Prototype | KASH Technology`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: cs.description,
  openGraph: {
    title: pageTitle,
    description: cs.description,
    url: "https://kash-technology.com/work/crypto-launchpad",
    images: [{ url: cs.coverImage, width: 1600, height: 900, alt: cs.coverAlt }],
  },
  alternates: { canonical: "/work/crypto-launchpad" },
};

export default function LaunchpadCaseStudyPage() {
  const crumbs = breadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: cs.title, href: "/work/crypto-launchpad" },
  ]);
  return (
    <>
      {crumbs && <JsonLd data={crumbs} />}
      <ProjectDetail
      project={{
        id: "static-crypto-launchpad",
        title: cs.title,
        slug: cs.slug,
        status: "published",
        projectStatus: cs.status,
        category: cs.subtitle,
        thumbnail: cs.coverImage,
        coverAlt: cs.coverAlt,
        hero: cs.coverImage,
        heroAlt: cs.coverAlt,
        description: cs.description,
        technologies: cs.technologies,
        problem: normalizeRichText(cs.problem),
        solution: normalizeRichText(cs.solution),
        features: cs.features.map((f) => `${f.title}: ${f.description}`),
        architecture: normalizeRichText(cs.architecture.map((a) => `${a.label}: ${a.description}`)),
      }}
      statusNote={cs.statusNote}
      isPromotionalCover={cs.isPromotionalCover}
    />
    </>
  );
}
