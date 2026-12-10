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
  title: "Business Process Automation & Software Engineering | KASH Technology",
  description: "Business process automation services for companies across Delhi NCR. Eliminate manual spreadsheet entries, paper approvals, and repetitive tasks.",
  alternates: {
    canonical: "/business-automation",
  },
  openGraph: {
    title: "Business Process Automation & Software Engineering | KASH Technology",
    description: "Business process automation services for companies across Delhi NCR. Eliminate manual spreadsheet entries, paper approvals, and repetitive tasks.",
    url: "https://kash-technology.com/business-automation",
  },
};

const FEATURES = [
  {
    "title": "Spreadsheet-to-Cloud Database Migration",
    "desc": "Transform fragile Excel files into secure, multi-user web databases with relational integrity and automatic backups."
  },
  {
    "title": "Automated PDF Report & Invoice Generation",
    "desc": "Background microservices that automatically generate branded PDF statements, certificates, and challans on schedule."
  },
  {
    "title": "Webhook & Event-Driven Pipelines",
    "desc": "Instant data transmission between forms, payment gateways, messaging tools, and backend databases."
  },
  {
    "title": "Approval Workflows & Email Alerts",
    "desc": "Multi-tier manager approval chains with one-click email/WhatsApp authorization buttons for purchase orders and leaves."
  },
  {
    "title": "Automated Bank Reconciliation",
    "desc": "Parse bank statement CSVs and auto-reconcile customer payments against open invoices with fuzzy matching algorithms."
  },
  {
    "title": "Operational Health & Telemetry Alerts",
    "desc": "Automated notifications sent to leadership if critical business KPIs, shipments, or server metrics fall below thresholds."
  }
];

const FAQS = [
  {
    "question": "What business processes are best suited for automation?",
    "answer": "Any task where staff manually copy data from one system to another, retype invoices, send routine follow-up emails, or balance spreadsheets is an ideal candidate for automation."
  },
  {
    "question": "How quickly do we see return on investment from automation?",
    "answer": "Most businesses recoup their investment within 2 to 4 months through reduced administrative hours, eliminated data-entry errors, and faster billing cycles."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="WORKFLOW DIGITIZATION"
        titlePrimary="End-to-End Business Automation for"
        titleAccent="High-Efficiency Operations"
        description="We engineer custom software pipelines that connect your disconnected tools, eliminate repetitive spreadsheet copying, automate invoice dispatch, and give your team hours of productive time back every week."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "High-Efficiency Operations" },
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
      <ServiceCrossLinks current="/business-automation" />

      {/* 7. FAQs */}
      <ServiceProjectsShowcase slugs={["schoolsync", "fuelops"]} />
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
const cmsRoute = createCmsRoute({ path: "/business-automation", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
