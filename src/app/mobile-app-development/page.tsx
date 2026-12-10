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
  title: "Mobile App Development Company in Delhi NCR | iOS & Android | KASH Technology",
  description: "Custom mobile application development for iOS and Android. High-performance React Native and Flutter apps engineered for businesses in Delhi NCR and Western UP.",
  alternates: {
    canonical: "/mobile-app-development",
  },
  openGraph: {
    title: "Mobile App Development Company in Delhi NCR | iOS & Android | KASH Technology",
    description: "Custom mobile application development for iOS and Android. High-performance React Native and Flutter apps engineered for businesses in Delhi NCR and Western UP.",
    url: "https://kash-technology.com/mobile-app-development",
  },
};

const FEATURES = [
  {
    "title": "Cross-Platform React Native & Flutter",
    "desc": "Single type-safe codebase providing 100% native performance across iOS and Android without doubling maintenance budgets."
  },
  {
    "title": "Offline-First Local Data Sync",
    "desc": "Local SQLite and WatermelonDB caching allowing seamless field operations even during low connectivity, auto-syncing when online."
  },
  {
    "title": "Biometric & End-to-End Security",
    "desc": "FaceID, fingerprint authentication, encrypted local storage, and SSL certificate pinning for maximum enterprise security."
  },
  {
    "title": "Real-Time Push Notifications",
    "desc": "Segmented Firebase and Apple Push Notification integration for instant order updates, reminders, and transaction alerts."
  },
  {
    "title": "Payment & Hardware Integrations",
    "desc": "Frictionless UPI, Razorpay, Stripe, Bluetooth thermal printer connectivity, barcode scanners, and GPS geo-fencing."
  },
  {
    "title": "App Store & Play Store Deployment",
    "desc": "End-to-end help with app signing, store listing review guidelines and smooth app updates."
  }
];

const FAQS = [
  {
    "question": "Do you develop for both iOS and Android?",
    "answer": "Yes. We specialize in cross-platform engineering with React Native and Flutter, ensuring your application runs flawlessly on iPhones, iPads, and Android devices."
  },
  {
    "question": "How long does a custom mobile app take to build?",
    "answer": "A production-ready MVP typically takes 4 to 8 weeks depending on backend integrations and complexity."
  },
  {
    "question": "Do you help publish the app to the Google Play Store and Apple App Store?",
    "answer": "Yes, we manage the complete submission process including store listing assets, compliance audits, and final store approval."
  }
];

function ServicePage() {
  return (
    <>
      {/* 1. Hero with Breadcrumbs */}
      <HeroDiagonal
        badge="MOBILE APP ENGINEERING"
        titlePrimary="High-Performance Mobile Apps for"
        titleAccent="iOS & Android"
        description="We engineer intuitive, high-speed mobile applications with offline-first synchronization, secure biometric authentication, and smooth 60fps micro-interactions. Direct collaboration with senior engineers from wireframe to App Store and Google Play deployment."
        primaryCtaText="Consult an Architect"
        primaryCtaHref="/contact"
        secondaryCtaText="View Portfolio"
        secondaryCtaHref="/portfolio"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "iOS & Android" },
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
      <ServiceCrossLinks current="/mobile-app-development" />

      {/* Relevant Mobile App Projects */}
      <ServiceProjectsShowcase
        slugs={["mapango-pizza", "taxisegrator", "fuelops"]}
        badge="MOBILE APPS"
        title="Mobile Applications & Companion Platforms"
        description="Android and cross-platform apps built for food delivery, B2B taxi operations and field management."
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
const cmsRoute = createCmsRoute({ path: "/mobile-app-development", pageType: "service", Fallback: ServicePage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
