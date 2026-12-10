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
  title: "Custom API Development & Systems Integration Company | KASH Technology",
  description: "Custom API development and third-party systems integration. Connect ERPs, CRMs, payment gateways, messaging services, and backend databases.",
  alternates: {
    canonical: "/api-integration",
  },
  openGraph: {
    title: "Custom API Development & Systems Integration Company | KASH Technology",
    description: "Custom API development and third-party systems integration. Connect ERPs, CRMs, payment gateways, messaging services, and backend databases.",
    url: "https://kash-technology.com/api-integration",
  },
};

const FEATURES = [
  {
    "title": "High-Throughput REST & GraphQL APIs",
    "desc": "Type-safe backend services engineered with TypeScript, Node.js, and Python designed for low latency under high concurrency."
  },
  {
    "title": "Third-Party Payment & Banking Connectors",
    "desc": "Direct API integration with Razorpay, Cashfree, Stripe, PayU, and banking webhooks with idempotency and retry queues."
  },
  {
    "title": "WhatsApp, SMS & Email Messaging Gateways",
    "desc": "High-volume transactional notification pipelines using Twilio, Meta WhatsApp Cloud API, and Resend."
  },
  {
    "title": "Legacy ERP & Accounting Connectors",
    "desc": "Bridge the gap between modern cloud apps and legacy on-premise accounting software through custom API sync daemons."
  },
  {
    "title": "API Authentication & Rate Limiting",
    "desc": "OAuth2, JWT authentication, API key generation, Redis token-bucket rate limiting, and DDoS protection."
  },
  {
    "title": "Interactive OpenAPI / Swagger Documentation",
    "desc": "Comprehensive, interactive API documentation enabling external developers and internal teams to integrate in hours."
  }
];

const FAQS = [
  {
    "question": "Can you build APIs to connect our legacy database with a modern mobile app?",
    "answer": "Yes. We frequently build secure API layers over older SQL databases, exposing clean endpoints that modern React Native and Next.js applications can interact with safely."
  },
  {
    "question": "How do you ensure APIs do not lose data during network timeouts?",
    "answer": "We implement idempotency keys, dead-letter message queues (Redis/RabbitMQ), and automated retry backoffs to guarantee transaction delivery."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="API & BACKEND ENGINEERING"
        titlePrimary="Custom API Engineering & Seamless"
        titleAccent="Systems Integration"
        description="We design, build, and document secure REST and GraphQL APIs that connect your software systems, synchronize legacy databases, and integrate third-party payment, logistics, and communication services."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Systems Integration" },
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
      <ServiceCrossLinks current="/api-integration" />

      {/* 7. FAQs */}
      <ServiceProjectsShowcase slugs={["exora", "crypto-launchpad"]} />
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
const cmsRoute = createCmsRoute({ path: "/api-integration", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
