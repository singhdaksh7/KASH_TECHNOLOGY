import type { Metadata } from "next";
import { createCmsRoute } from "@/components/cms/createCmsRoute";
import { ServicesPage } from "@/components/pages/ServicesPage";

const baseMetadata: Metadata = {
  title: "Custom Technology Services for Businesses | KASH Technology",
  description: "Web development, mobile apps, custom software, AI automation, ERP & CRM, e-commerce, API integrations and cloud deployment for growing businesses.",
  alternates: { canonical: "/services" },
};

// CMS progressive migration: a published CMS page for this path wins; otherwise the approved redesigned page renders.
const cmsRoute = createCmsRoute({ path: "/services", pageType: "page", Fallback: ServicesPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
