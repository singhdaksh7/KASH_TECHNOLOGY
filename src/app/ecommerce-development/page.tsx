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
  title: "E-Commerce Website & App Development | Delhi NCR | KASH Technology",
  description: "Custom e-commerce websites and mobile shopping apps built for fast browsing, smooth checkout and reliable order management.",
  alternates: {
    canonical: "/ecommerce-development",
  },
  openGraph: {
    title: "E-Commerce Website & App Development | Delhi NCR | KASH Technology",
    description: "Custom e-commerce websites and mobile shopping apps built for fast browsing and smooth checkout.",
    url: "https://kash-technology.com/ecommerce-development",
  },
};

const FEATURES = [
  {
    "title": "Fast Next.js Storefronts",
    "desc": "Server-side rendering and edge caching delivering instant product browsing and zero layout shift on mobile devices."
  },
  {
    "title": "Frictionless Indian Payment Gateway Flow",
    "desc": "Native integration with Razorpay, Cashfree, and Stripe supporting UPI, cards, net banking, and Cash on Delivery (COD)."
  },
  {
    "title": "Real-Time Inventory & Multi-Warehouse Sync",
    "desc": "Automatic stock reservation, low-stock warnings, and multi-location dispatch routing to eliminate overselling."
  },
  {
    "title": "Mobile-First One-Click Checkout",
    "desc": "Streamlined checkout forms with OTP address verification and saved payment methods designed to maximize purchase completion."
  },
  {
    "title": "Automated Order Tracking & WhatsApp Updates",
    "desc": "Instant shipment tracking links sent via WhatsApp and SMS using Shiprocket, Delhivery, or custom courier APIs."
  },
  {
    "title": "High-Concurrency Flash Sale Architecture",
    "desc": "Serverless edge infrastructure engineered to withstand viral social campaigns and sudden traffic spikes without crashing."
  }
];

const FAQS = [
  {
    "question": "Why build a custom e-commerce platform instead of Shopify or WooCommerce?",
    "answer": "Shopify and WooCommerce become sluggish with plugins, charge transaction percentages, and limit custom checkout flows. A custom Next.js storefront loads in under 1 second, provides 100% design freedom, and incurs zero monthly platform fees."
  },
  {
    "question": "Can your platform handle thousands of simultaneous shoppers?",
    "answer": "Yes. Our edge-deployed architecture and horizontally scalable database backends easily handle traffic surges during promotions."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="E-COMMERCE ENGINEERING"
        titlePrimary="Custom E-Commerce Storefronts Engineered for"
        titleAccent="Maximum Conversion"
        description="We build fast custom e-commerce websites and mobile shopping apps with clear product catalogs, smooth checkout and Razorpay or Stripe payment integration."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Maximum Conversion" },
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
      <ServiceCrossLinks current="/ecommerce-development" />

      {/* Relevant E-commerce Projects */}
      <ServiceProjectsShowcase
        slugs={["greenkart-plants", "aadya-vocational", "mapango-pizza"]}
        badge="E-COMMERCE WORK"
        title="E-commerce Platforms We've Built"
        description="Verified online stores and ordering platforms built for retail, lifestyle and food brands."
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
const cmsRoute = createCmsRoute({ path: "/ecommerce-development", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
