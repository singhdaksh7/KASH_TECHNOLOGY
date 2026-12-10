import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import { ServiceProjectsShowcase } from "@/components/portfolio/ServiceProjectsShowcase";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import { 
  Zap, 
  Target, 
  Layers, 
  Search, 
  CheckCircle2, 
  Sliders, 
  FileText 
} from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Performance Marketing Services | Meta & Google Ads | KASH Technology",
  description: "Disciplined performance marketing on Meta Ads and Google Ads. Campaign strategy, audience targeting, conversion landing pages, and transparent reporting.",
  alternates: {
    canonical: "/performance-marketing",
  },
  openGraph: {
    title: "Performance Marketing Services | Meta & Google Ads | KASH Technology",
    description: "Data-driven paid advertising on Meta and Google Ads paired with high-conversion landing page engineering.",
    url: "https://kash-technology.com/performance-marketing",
  },
};

const PERFORMANCE_PILLARS = [
  {
    title: "Meta Ads (Facebook & Instagram)",
    description: "Multi-layered prospecting, lookalike modeling, and dynamic retargeting campaigns built around high-retention video creatives and carousels.",
    icon: Target,
  },
  {
    title: "Google Search & Intent Ads",
    description: "Capturing high-intent prospective buyers actively searching for your services with structured keyword bidding, negative keyword filtering, and ad copy testing.",
    icon: Search,
  },
  {
    title: "Campaign Strategy & Funnel Planning",
    description: "Mapping the complete customer journey from initial impression to consideration and final purchase, aligning budget weights across each funnel stage.",
    icon: Layers,
  },
  {
    title: "Custom High-Speed Landing Pages",
    description: "Bespoke Next.js landing pages built specifically for ad campaigns that load in milliseconds, eliminate distractions, and maximize form completion.",
    icon: Zap,
  },
  {
    title: "Audience Segmentation & Targeting",
    description: "Granular audience exclusions, custom CRM list uploads, and demographic filters that prevent budget waste on unqualified clicks.",
    icon: Sliders,
  },
  {
    title: "Transparent Attribution & Reporting",
    description: "Clear weekly reporting focused on genuine inquiries and customer acquisition metrics, backed by server-side Meta Conversions API (CAPI).",
    icon: FileText,
  },
];

const PERFORMANCE_STEPS = [
  {
    number: "01",
    title: "Tracking Infrastructure Audit",
    description: "We configure server-side tracking, Google Tag Manager, and Meta Conversions API to ensure 100% data integrity before running ads.",
  },
  {
    number: "02",
    title: "Creative & Copy Development",
    description: "We design ad creatives, test multiple hook variations, and write clear, persuasive copy aligned with your value proposition.",
  },
  {
    number: "03",
    title: "Controlled Budget Launch",
    description: "We launch campaigns with disciplined initial testing budgets, isolating audience segments to identify winning combinations.",
  },
  {
    number: "04",
    title: "Optimization & Strategic Scaling",
    description: "We reallocate budget toward top-performing ad sets, pause underperforming assets, and optimize post-click landing page conversion.",
  },
];

const PERFORMANCE_FAQS = [
  {
    question: "Do you take a percentage of ad spend or a flat fee?",
    answer: "We offer transparent flat monthly management retainers based on campaign scope and channels managed. You pay the ad networks (Meta and Google) directly through your own ad account, ensuring complete ownership and billing transparency.",
  },
  {
    question: "Why do you emphasize landing page engineering alongside ads?",
    answer: "Because over 50% of ad budgets are wasted sending traffic to slow, confusing websites. By building lightweight, dedicated landing pages that load instantly, we give your ad spend the highest possible chance of conversion.",
  },
  {
    question: "What is the recommended minimum ad budget?",
    answer: "We recommend a testing budget that allows for statistically significant data in your market segment, typically starting at ₹30,000 to ₹50,000 monthly for local/regional campaigns, scaling as performance validates.",
  },
  {
    question: "Do I own my ad account and data?",
    answer: "Always. All campaigns are built inside your company's own Meta Business Manager and Google Ads accounts. You retain full ownership of all data, pixels, and creative assets at all times.",
  },
];

function PerformanceMarketingPage() {
  return (
    <>
      <HeroDiagonal
        badge="DISCIPLINED PAID ACQUISITION"
        titlePrimary="Performance Marketing"
        titleAccent="Built for Efficiency"
        description="Data-driven paid campaigns across Meta and Google Ads, paired with high-converting custom landing pages and transparent performance tracking."
        primaryCtaText="Launch Your Ad Strategy"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Lead Generation"
        secondaryCtaHref="/lead-generation"
        breadcrumbs={[
          { label: "Marketing", href: "/digital-marketing" },
          { label: "Performance Marketing" },
        ]}
      />

      {/* Services Grid on Ivory */}
      <ServiceFeatures title="Disciplined Paid Traffic Management" intro="We eliminate ad waste through tight targeting, server-side tracking, and dedicated conversion landing pages." layout="ruled" items={PERFORMANCE_PILLARS.map((x) => ({ title: x.title, text: x.description }))} />

      {/* Execution Steps on Dark */}
      <ProcessSteps
        badge="THE WORKFLOW"
        title="Our Campaign Lifecycle"
        steps={PERFORMANCE_STEPS}
        variant="dark"
      />

      {/* Ethics & Standards on Ivory */}
      <section className="py-20 lg:py-28 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container className="relative z-10">
          <div className="max-w-4xl border-t-2 border-[#FF5A00] pt-8">
            <span className="block text-sm text-[#4B5563] mb-3">Integrity first</span>
            <h3 className="v6-display text-3xl sm:text-4xl mb-5">
              Real Reporting. Zero Fabricated Claims.
            </h3>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              We never fabricate screenshots, ROAS guarantees, or imaginary ad spend numbers. Paid marketing is an iterative process governed by data, message-market resonance, and technical rigor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-medium text-[#111827]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Client owns 100% of ad accounts and audience data</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Server-side Meta Conversions API (CAPI) compliance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Dedicated custom landing page for each campaign</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Regular review calls with lead campaign strategists</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <ServiceProjectsShowcase slugs={["digitalclik"]} />
      <FaqAccordion
        badge="FAQS"
        title="Frequently Asked Questions"
        faqs={PERFORMANCE_FAQS}
        variant="dark"
      />

      {/* CTA */}
      <ServiceCrossLinks current="/performance-marketing" />
      <CtaBanner
        variant="ivory"
        title="Ready to Build High-Yield Paid Campaigns?"
        subtitle="Let's build a disciplined paid acquisition framework that attracts qualified customers without wasting ad spend."
        buttonText="Launch Your Ad Strategy"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/performance-marketing", pageType: "service", Fallback: PerformanceMarketingPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
