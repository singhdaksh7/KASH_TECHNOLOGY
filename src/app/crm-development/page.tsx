import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import { ServiceProjectsShowcase } from "@/components/portfolio/ServiceProjectsShowcase";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TechStackStrip } from "@/components/sections/TechStackStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Custom CRM Software Development Company | Delhi NCR | KASH Technology",
  description: "Custom CRM development for businesses across Delhi NCR. Build sales pipelines, lead attribution, automated follow-ups, and customer databases.",
  alternates: {
    canonical: "/crm-development",
  },
  openGraph: {
    title: "Custom CRM Software Development Company | Delhi NCR | KASH Technology",
    description: "Custom CRM development for businesses across Delhi NCR. Build sales pipelines, lead attribution, automated follow-ups, and customer databases.",
    url: "https://kash-technology.com/crm-development",
  },
};

const FEATURES = [
  {
    "title": "Visual Sales Pipeline & Lead Stages",
    "desc": "Drag-and-drop deal pipelines tailored to your sales cycle, with stage duration metrics and probability forecasting."
  },
  {
    "title": "Automated WhatsApp & Email Follow-Ups",
    "desc": "Instant automated acknowledgements and sequence follow-ups triggered when prospects reach specific stages."
  },
  {
    "title": "Full Lead Attribution Tracking",
    "desc": "Capture UTM sources, campaign names, referring URLs, and specific landing pages for every lead submission."
  },
  {
    "title": "Omnichannel Interaction History",
    "desc": "Unified customer timelines logging calls, meeting notes, sent quotations, email threads, and payment status."
  },
  {
    "title": "Quotation & Proposal Generator",
    "desc": "Generate professional PDF quotations and contracts in seconds with custom pricing rules and digital signatures."
  },
  {
    "title": "Sales Performance & Rep Analytics",
    "desc": "Real-time metrics on conversion rates, rep response times, active opportunities, and projected monthly revenue."
  }
];

const FAQS = [
  {
    "question": "How does a custom CRM outperform commercial platforms like Salesforce or HubSpot?",
    "answer": "Commercial platforms are overly complex, charge high monthly seat fees, and bury you in unnecessary features. A custom CRM gives your team only what you need: fast speed, zero subscription bloat, and custom workflow automation."
  },
  {
    "question": "Can the CRM route leads automatically to regional sales representatives?",
    "answer": "Yes. We can configure round-robin routing, geographical location assignment, or product-type routing."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="CUSTOMER RELATIONSHIP MANAGEMENT"
        titlePrimary="Custom CRM Platforms Engineered to"
        titleAccent="Accelerate Sales Velocity"
        description="We engineer tailored CRM systems that unify your sales pipeline, track lead attribution, trigger automated WhatsApp/email follow-ups, and eliminate missed customer inquiries."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Accelerate Sales Velocity" },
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
      <ServiceCrossLinks current="/crm-development" />

      {/* 7. FAQs */}
      <ServiceProjectsShowcase slugs={["digitalclik", "digitalclik-cms"]} />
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
const cmsRoute = createCmsRoute({ path: "/crm-development", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
