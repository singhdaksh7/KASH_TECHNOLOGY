import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TechStackStrip } from "@/components/sections/TechStackStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServiceProjectsShowcase } from "@/components/portfolio/ServiceProjectsShowcase";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "SaaS Application Development Company | Multi-Tenant Cloud Software | KASH Technology",
  description: "Multi-tenant SaaS application development. Scalable cloud architectures, subscription billing, tenant data isolation, and API engineering.",
  alternates: {
    canonical: "/saas-development",
  },
  openGraph: {
    title: "SaaS Application Development Company | Multi-Tenant Cloud Software | KASH Technology",
    description: "Multi-tenant SaaS application development. Scalable cloud architectures, subscription billing, tenant data isolation, and API engineering.",
    url: "https://kash-technology.com/saas-development",
  },
};

const FEATURES = [
  {
    "title": "Schema-Isolated Multi-Tenancy",
    "desc": "Architectures with isolated PostgreSQL schemas per tenant, ensuring complete data security, compliance, and zero data leakage."
  },
  {
    "title": "Recurring Subscription & Usage Billing",
    "desc": "Seamless Stripe and Razorpay Subscriptions integration with tiered plans, trial periods, prorated upgrades, and usage metering."
  },
  {
    "title": "Automated Tenant Provisioning",
    "desc": "Instant self-serve workspace creation with subdomains, invited team members, and default workflow configurations."
  },
  {
    "title": "Granular RBAC & Permission Policies",
    "desc": "Fine-grained role-based access control allowing tenant admins to define custom team permissions and access boundaries."
  },
  {
    "title": "Comprehensive Tenant Audit Logs",
    "desc": "Immutable security logs recording all user logins, data exports, permission updates, and administrative actions."
  },
  {
    "title": "Public Developer APIs & Webhooks",
    "desc": "RESTful developer APIs, API key management, rate limiting, and webhook event delivery allowing customers to build integrations."
  }
];

const FAQS = [
  {
    "question": "Can you build an MVP that can scale to thousands of paying customers?",
    "answer": "Yes. We engineer SaaS platforms from the ground up using scalable cloud patterns, stateless authentication, and optimized database indexing so your product scales without rewrites."
  },
  {
    "question": "Do you help with pricing tiers and self-service onboarding?",
    "answer": "Yes. We build self-serve signup flows, automated email verifications, interactive product tours, and integrated billing checkouts."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="MULTI-TENANT SAAS ENGINEERING"
        titlePrimary="Scalable Multi-Tenant SaaS Platforms Built for"
        titleAccent="Venture Scale"
        description="We work with founders and growing companies to build multi-organization SaaS web products with separate customer workspaces, subscription billing and role-based access."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Venture Scale" },
        ]}
        quickLinks={[
          { label: "Delhi NCR", href: "/delhi-ncr" },
          { label: "Noida", href: "/noida" },
          { label: "Meerut", href: "/meerut" },
          { label: "Ghaziabad", href: "/ghaziabad" },
          { label: "Baghpat", href: "/baghpat" },
        ]}
      />

      {/* 2. Features on Ivory */}
      <ServiceFeatures title="Engineered for Production Resilience" layout="split" items={FEATURES.map((x) => ({ title: x.title, text: x.desc }))} />

      {/* 3. Tech Stack */}
      <TechStackStrip />

      {/* 4. Engineering Process */}
      <ProcessSteps
        badge="DELIVERY LIFECYCLE"
        title="From Architecture Blueprint to Production"
        subtitle="Transparent weekly sprint demos, staging environments, and direct developer communication."
      />

      {/* 5. Why Choose Us */}
      <WhyChooseUs />

      {/* 6. Regional Coverage & Cross-links */}
      <ServiceCrossLinks current="/saas-development" />

      {/* Relevant SaaS Projects */}
      <ServiceProjectsShowcase
        slugs={["restroclik", "schoolsync", "digitalclik"]}
        badge="SAAS PRODUCTS & PLATFORMS"
        title="Multi-Tenant SaaS Products Built by KASH"
        description="Proprietary SaaS software like RestroClik alongside multi-organization cloud platforms engineered for real businesses."
      />

      {/* 7. FAQs */}
      <FaqAccordion
        variant="ivory"
        faqs={FAQS}
        title="Frequently Asked Questions"
        badge="TECHNICAL QUESTIONS"
      />

      {/* 8. Conversion Banner */}
      <CtaBanner
        variant="dark"
        title="Let's Build Your Production Software"
        subtitle="Schedule a direct technical consultation with our engineering team today."
        buttonText="Consult an Architect"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/saas-development", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
