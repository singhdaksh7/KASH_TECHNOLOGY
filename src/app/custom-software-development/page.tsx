import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServiceProjectsShowcase } from "@/components/portfolio/ServiceProjectsShowcase";
import { Cpu, Database, Network, ShieldCheck, Cog, LineChart } from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Custom Software Development Company in Delhi NCR & Western UP | KASH Technology",
  description: "Bespoke software development, custom business software, ERP systems, CRM platforms, and workflow automation engineered for businesses across Delhi NCR, Noida, Meerut, Ghaziabad, and Western UP.",
  alternates: {
    canonical: "/custom-software-development",
  },
  openGraph: {
    title: "Custom Software Development Company in Delhi NCR & Western UP | KASH Technology",
    description: "Enterprise-grade custom software, ERP, CRM, and workflow automation built by lead engineers.",
    url: "https://kash-technology.com/custom-software-development",
  },
};

const SOFTWARE_CAPABILITIES = [
  {
    title: "Multi-Organization Platforms",
    description: "Separate workspaces per branch or client company, with clear role permissions and structured records.",
    icon: Database,
  },
  {
    title: "Clean APIs & Integrations",
    description: "Connect your software with payment gateways, messaging tools, accounting systems and mobile apps.",
    icon: Network,
  },
  {
    title: "Workflow Automation",
    description: "Cut down repetitive manual work with scheduled jobs, approval steps and automatic notifications.",
    icon: Cog,
  },
  {
    title: "Clear Operational Dashboards",
    description: "Give managers an up-to-date view of sales, inventory, tasks and pending approvals without chasing spreadsheets.",
    icon: LineChart,
  },
  {
    title: "Permissions & Activity Logs",
    description: "Role-based access controls, password hashing, session management and clear history of important changes.",
    icon: ShieldCheck,
  },
  {
    title: "Containerized Deployment",
    description: "Organized Docker deployments, database migrations and scheduled backups so your software stays dependable.",
    icon: Cpu,
  },
];

function CustomSoftwareDevelopmentPage() {
  return (
    <>
      <HeroDiagonal
        badge="CUSTOM SOFTWARE"
        titlePrimary="Custom Software Development in"
        titleAccent="Delhi NCR & Western UP"
        description="We build custom business software, ERP systems, CRM platforms and internal tools shaped around the way your team works every day."
        primaryCtaText="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaText="View Our Work"
        secondaryCtaHref="/portfolio"
        quickLinks={[
          { label: "Delhi NCR", href: "/delhi-ncr" },
          { label: "Noida", href: "/noida" },
          { label: "Meerut", href: "/meerut" },
          { label: "Ghaziabad", href: "/ghaziabad" },
          { label: "Baghpat", href: "/baghpat" },
        ]}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Custom Software Development" },
        ]}
      />

      {/* Capabilities on Ivory */}
      <ServiceFeatures title="Built for Everyday Reliability" layout="ruled" items={SOFTWARE_CAPABILITIES.map((x) => ({ title: x.title, text: x.description }))} />

      {/* Industry Expertise */}
      <IndustryGrid />

      {/* Engineering Process */}
      <ProcessSteps
        badge="DEVELOPMENT CYCLE"
        title="Predictable, Transparent Software Delivery"
        subtitle="From initial architecture design docs to automated deployment and SLA monitoring."
      />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Relevant Custom Software Projects */}
      <ServiceProjectsShowcase
        slugs={["restroclik", "digitalclik", "icds-learning-platform", "nims-medical-portal"]}
        badge="CUSTOM SOFTWARE & SAAS"
        title="Custom Software, SaaS & Billing Platforms"
        description="Proprietary multi-tenant SaaS products (RestroClik) alongside custom CRMs, institutional portals and online teaching platforms."
      />

      {/* FAQs */}
      <FaqAccordion />

      {/* Internal Linking & Service Areas */}
      <ServiceCrossLinks current="/custom-software-development" />

      {/* Bottom CTA */}
      <CtaBanner
        variant="dark"
        title="Ready to Build Your Custom Software System?"
        subtitle="Schedule a direct technical consultation with our engineering team today."
        buttonText="Book an Architecture Call"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/custom-software-development", pageType: "service", Fallback: CustomSoftwareDevelopmentPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
