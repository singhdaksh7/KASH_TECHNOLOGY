import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TechStackStrip } from "@/components/sections/TechStackStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "AI & Business Automation Solutions Company | Delhi NCR | KASH Technology",
  description: "Custom AI integration, LLM agent development, document OCR parsing, and business process automation for enterprises in Delhi NCR and Western UP.",
  alternates: {
    canonical: "/ai-automation",
  },
  openGraph: {
    title: "AI & Business Automation Solutions Company | Delhi NCR | KASH Technology",
    description: "Custom AI integration, LLM agent development, document OCR parsing, and business process automation for enterprises in Delhi NCR and Western UP.",
    url: "https://kash-technology.com/ai-automation",
  },
};

const FEATURES = [
  {
    "title": "Custom LLM Agents & Semantic Search",
    "desc": "Secure Retrieval-Augmented Generation (RAG) agents trained on your proprietary product docs, SOPs, and company data."
  },
  {
    "title": "Automated Document & Invoice OCR",
    "desc": "Extract structured data from scanned invoices, purchase orders, identity proofs, and contracts directly into your database."
  },
  {
    "title": "Automated WhatsApp & Web Assistants",
    "desc": "Conversational agents that qualify inbound prospects, answer technical questions, and book consultation calls automatically."
  },
  {
    "title": "Predictive Analytics & Demand Forecasting",
    "desc": "Machine-learning models analyzing historical sales to predict seasonal demand, inventory replenishment, and customer churn."
  },
  {
    "title": "Strict Data Privacy & Local Models",
    "desc": "Enterprise guardrails ensuring customer data is never shared with public AI training pools, with support for self-hosted models."
  },
  {
    "title": "Automated Workflow Queues",
    "desc": "Background worker pipelines that automatically categorize incoming emails, tag tickets, and generate executive summaries."
  }
];

const FAQS = [
  {
    "question": "How can AI practically help our business today?",
    "answer": "AI helps most in three practical areas: reducing repetitive data entry (such as reading invoices), answering routine customer questions quickly and summarizing operational reports."
  },
  {
    "question": "Is our proprietary business data safe when using your AI systems?",
    "answer": "Yes. We use private enterprise API endpoints with zero-data-retention agreements or deploy self-hosted open-source models inside your private cloud."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="INTELLIGENT AI AUTOMATION"
        titlePrimary="Intelligent AI Automation Systems for"
        titleAccent="Modern Enterprises"
        description="We integrate production AI capabilities into your business: automated invoice extraction, intelligent customer support agents, document parsing, and background decision bots that save hundreds of staff hours."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Modern Enterprises" },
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
      <ServiceFeatures title="Engineered for Production Resilience" layout="ruled" items={FEATURES.map((x) => ({ title: x.title, text: x.desc }))} />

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
      <ServiceCrossLinks current="/ai-automation" />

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
const cmsRoute = createCmsRoute({ path: "/ai-automation", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
