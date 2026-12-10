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
  title: "Custom ERP Development Company in Delhi NCR & Western UP | KASH Technology",
  description: "Custom ERP software development for manufacturing, distribution, schools, and enterprises across Delhi NCR, Noida, Meerut, and Western UP.",
  alternates: {
    canonical: "/erp-development",
  },
  openGraph: {
    title: "Custom ERP Development Company in Delhi NCR & Western UP | KASH Technology",
    description: "Custom ERP software development for manufacturing, distribution, schools, and enterprises across Delhi NCR, Noida, Meerut, and Western UP.",
    url: "https://kash-technology.com/erp-development",
  },
};

const FEATURES = [
  {
    "title": "Custom Manufacturing & Job Workflows",
    "desc": "Track bills of materials (BOM), shop-floor stage inspections, raw material consumption, and outsourced vendor job cards."
  },
  {
    "title": "Multi-Branch Inventory & Godown Tracking",
    "desc": "Real-time stock visibility across distributed warehouses with automated low-stock reorder thresholds and batch tracking."
  },
  {
    "title": "Automated GST Invoicing & Reconciliation",
    "desc": "One-click GST tax invoice generation, e-way bill generation, credit notes, and automated customer ledger balancing."
  },
  {
    "title": "Role-Based Access & Audit Logging",
    "desc": "Granular user permissions ensuring factory operators, sales reps, and financial directors see only their permitted records."
  },
  {
    "title": "Executive Analytics & Cash Flow Dashboards",
    "desc": "Instant visualization of daily collections, receivables, gross margins, and operational burn from any mobile or desktop device."
  },
  {
    "title": "Database Schema Isolation",
    "desc": "Dedicated relational PostgreSQL database schemas with automated daily snapshots and high fault tolerance."
  }
];

const FAQS = [
  {
    "question": "Why build a custom ERP instead of using ready-made software?",
    "answer": "Ready-made software forces your team to adapt to rigid workflows and charges expensive recurring user fees. A custom ERP is designed around your exact operational steps and remains your proprietary asset."
  },
  {
    "question": "Can your ERP connect with barcode scanners and biometric attendance machines?",
    "answer": "Yes. We build hardware integration APIs for industrial thermal printers, handheld barcode scanners, and biometric machines."
  },
  {
    "question": "Can you migrate our existing spreadsheet data into the new ERP?",
    "answer": "Yes. We build automated data migration scripts that clean, validate, and import historical customer, vendor, and product records."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="ENTERPRISE RESOURCE PLANNING"
        titlePrimary="Custom ERP Software Built Around Your"
        titleAccent="Exact Business Workflows"
        description="Replace rigid, bloated commercial software with a custom enterprise resource planning suite engineered specifically for your manufacturing, multi-godown stock, GST billing, and team permissions."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Exact Business Workflows" },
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
      <ServiceCrossLinks current="/erp-development" />

      {/* Relevant ERP & POS Billing Projects */}
      <ServiceProjectsShowcase
        slugs={["restroclik", "fuelops", "schoolsync", "contractor-erp"]}
        badge="ERP, POS & BILLING SYSTEMS"
        title="Billing, POS & Operational ERP Software"
        description="Multi-tenant restaurant POS & GST billing software (RestroClik) alongside operational ERP systems for fuel stations, schools and contractors."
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
const cmsRoute = createCmsRoute({ path: "/erp-development", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
