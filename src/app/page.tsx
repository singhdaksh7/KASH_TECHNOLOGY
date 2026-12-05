import type { Metadata } from "next";
import { createCmsRoute } from "@/components/cms/createCmsRoute";
import { HomePage } from "@/components/home/HomePage";
import { getFeaturedHomepageProjects } from "@/lib/cms";
import { getPublicShowcaseData } from "@/lib/cms/showcase";
import { toPortfolioCard } from "@/lib/cms/portfolio-cards";

const baseMetadata: Metadata = {
  title: {
    absolute: "KASH Technology | Websites, Mobile Apps, Custom Software & Digital Marketing",
  },
  description:
    "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing. Serving Baghpat, Western UP, Delhi NCR and clients worldwide.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KASH Technology | Websites, Mobile Apps, Custom Software & Digital Marketing",
    description:
      "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing.",
    url: "https://kash-technology.com/",
    images: [
      {
        url: "/images/logo/kash-logo-emblem.jpg",
        width: 1200,
        height: 630,
        alt: "KASH Technology — Tailored, Affordable, Scalable",
      },
    ],
  },
};

async function HomePageWithCmsPortfolio() {
  const [featured, initialShowcase] = await Promise.all([
    getFeaturedHomepageProjects(6),
    getPublicShowcaseData(),
  ]);
  return (
    <HomePage
      featuredProjects={featured.map((p) => toPortfolioCard(p, true))}
      initialShowcase={initialShowcase}
    />
  );
}

// CMS progressive migration: a published CMS home page wins; otherwise the approved redesigned homepage
// backed by single-source-of-truth CMS portfolio records renders.
const cmsRoute = createCmsRoute({ path: "/", pageType: "home", Fallback: HomePageWithCmsPortfolio, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
