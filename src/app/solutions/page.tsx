import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { WhyChooseUs, SOLUTIONS_PILLARS } from "@/components/sections/WhyChooseUs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Rocket, Cog, Building2, ShoppingCart, BrainCircuit, Wrench } from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Business Software & Industry Solutions | KASH Technology",
  description: "Practical software solutions including Startup MVPs, Business Automation, ERP and CRM systems, E-commerce stores, AI workflows and internal tools.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Business Software & Industry Solutions | KASH Technology",
    description: "Practical software solutions including Startup MVPs, Business Automation, ERP and CRM systems, E-commerce stores, AI workflows and internal tools.",
    url: "https://kash-technology.com/solutions",
  },
};

const SOLUTION_CATEGORIES = [
  {
    title: "Startup MVPs",
    description: "Launch and validate faster.",
    icon: Rocket,
  },
  {
    title: "Business Automation",
    description: "Reduce manual work.",
    icon: Cog,
  },
  {
    title: "ERP / CRM",
    description: "Manage your business in one place.",
    icon: Building2,
  },
  {
    title: "E-commerce",
    description: "Sell online at scale.",
    icon: ShoppingCart,
  },
  {
    title: "AI Solutions",
    description: "Automate smarter workflows.",
    icon: BrainCircuit,
  },
  {
    title: "Internal Tools",
    description: "Software built for your team.",
    icon: Wrench,
  },
];

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Understand",
    description: "Know the challenge.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Choose the approach.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop the solution.",
  },
  {
    number: "04",
    title: "Test",
    description: "Validate quality.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploy and support.",
  },
];

function SolutionsPage() {
  return (
    <>
      {/* 1. Hero matching media_1790146913721.jpg */}
      <HeroDiagonal
        titlePrimary="Solutions That Solve."
        titleSecondary="Technology That Scales."
        titleAccent="Built Around Your Business."
        description="Custom solutions for real business challenges."
        primaryCtaText="Explore Solutions"
        primaryCtaHref="#solution-categories"
        secondaryCtaText="Talk to an Expert"
        secondaryCtaHref="/contact"
      />

      {/* 2. Solution Categories (6 cards on Ivory) */}
      <section id="solution-categories"><ServiceFeatures title="Solution Categories" layout="split" items={SOLUTION_CATEGORIES.map((c) => ({ title: c.title, text: c.description }))} /></section>

      {/* 3. Industry Expertise on Dark */}
      <IndustryGrid />

      {/* 4. Our Approach (5 steps on Ivory) */}
      <ProcessSteps title="From Problem to Solution" steps={APPROACH_STEPS} />

      {/* 5. Why Choose KASH Technology on Dark */}
      <WhyChooseUs
        badge="WHY CHOOSE KASH TECHNOLOGY"
        title="Solutions That Deliver Real Impact"
        pillars={SOLUTIONS_PILLARS}
      />

      {/* 6. Bottom CTA Banner */}
      <CtaBanner
        variant="ivory"
        title="Ready to Build the Right Solution?"
        subtitle="Let's create something powerful together."
        buttonText="Book a Consultation"
        buttonHref="/contact"
        emblemPosition="left"
      />
    </>
  );
}

const cmsRoute = createCmsRoute({ path: "/solutions", pageType: "page", Fallback: SolutionsPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
