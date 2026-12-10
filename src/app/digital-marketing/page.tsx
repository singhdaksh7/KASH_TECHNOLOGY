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
  TrendingUp, 
  Target, 
  Search, 
  Share2, 
  BarChart3, 
  CheckCircle2, 
  Zap 
} from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Full-Funnel Digital Marketing Services | KASH Technology",
  description: "Digital marketing built around growth. Multi-channel campaign strategy, performance ads, lead funnels, SEO, content marketing, and conversion optimization.",
  alternates: {
    canonical: "/digital-marketing",
  },
  openGraph: {
    title: "Full-Funnel Digital Marketing Services | KASH Technology",
    description: "Integrated digital marketing combining campaign strategy, performance advertising, SEO, and lead automation for sustainable growth.",
    url: "https://kash-technology.com/digital-marketing",
  },
};

const MARKETING_PILLARS = [
  {
    title: "Comprehensive Campaign Strategy",
    description: "Full-funnel blueprints aligning your audience personas, competitive advantages, messaging pillars, and commercial objectives before spending a dollar.",
    icon: Target,
  },
  {
    title: "Performance Marketing & Paid Ads",
    description: "Targeted customer acquisition on Meta (Facebook & Instagram) and Google Ads engineered with disciplined budget allocation and audience segmentation.",
    icon: Zap,
  },
  {
    title: "Lead Generation & Funnel Architecture",
    description: "High-speed landing pages paired with automated CRM routing and instant WhatsApp alerts that turn anonymous clicks into qualified inquiries.",
    icon: TrendingUp,
  },
  {
    title: "Search Engine Optimization (SEO)",
    description: "Technical audit foundation, high-intent keyword mapping, on-page optimization, and internal link structures that build enduring organic visibility.",
    icon: Search,
  },
  {
    title: "Social Media & Content Marketing",
    description: "Active multi-platform presence, authority-building articles, and branded visual creatives that nurture prospects across the buyer journey.",
    icon: Share2,
  },
  {
    title: "Conversion Optimization & Analytics",
    description: "Continuous landing page A/B testing, heatmaps, form abandonment audits, and server-side conversion tracking for maximum return on spend.",
    icon: BarChart3,
  },
];

const MARKETING_PROCESS = [
  {
    number: "01",
    title: "Growth Audit & Opportunity Map",
    description: "We analyze your existing traffic channels, conversion bottlenecks, competitive positioning, and customer acquisition costs.",
  },
  {
    number: "02",
    title: "Full-Funnel Infrastructure",
    description: "We configure tracking pixels, build tailored high-converting landing pages, and establish automated CRM lead routing.",
  },
  {
    number: "03",
    title: "Campaign Launch & Controlled Scaling",
    description: "We launch paid and organic campaigns with rigorous budget controls, testing audiences and creative hooks methodically.",
  },
  {
    number: "04",
    title: "Optimization & Attribution",
    description: "We review real business leads, optimize ad delivery towards high-value prospects, and refine funnels based on verified revenue data.",
  },
];

const MARKETING_FAQS = [
  {
    question: "How does KASH Technology approach digital marketing differently?",
    answer: "Most marketing agencies lack technical capability; most web developers lack marketing sense. KASH Technology bridges both. We build the fast landing pages, set up the tracking infrastructure, write the ad copy, and automate the CRM handoff in one seamless ecosystem.",
  },
  {
    question: "Do you guarantee specific ROAS or revenue numbers?",
    answer: "No, we strictly avoid unsubstantiated marketing hype or false guarantees. Success depends on product-market fit, pricing, and market conditions. What we commit to is transparent reporting, disciplined testing, and high-performance technical execution.",
  },
  {
    question: "What platforms do you advertise on?",
    answer: "We primarily run campaigns on Meta Ads (Instagram and Facebook) and Google Search & Display, supplemented by LinkedIn Ads for select B2B and enterprise software clients.",
  },
  {
    question: "How do we receive updates on campaign performance?",
    answer: "You receive clean, transparent weekly or monthly dashboards focusing on metrics that matter: cost per lead, qualified inquiries, click-through rates, and conversion volumes.",
  },
];

function DigitalMarketingPage() {
  return (
    <>
      <HeroDiagonal
        badge="INTEGRATED DIGITAL MARKETING"
        titlePrimary="Digital Marketing Built"
        titleAccent="Around Growth"
        description="Campaign strategy, performance advertising, lead generation funnels, SEO, and conversion optimization — integrated seamlessly with your technology."
        primaryCtaText="Plan Your Growth Strategy"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Performance Marketing"
        secondaryCtaHref="/performance-marketing"
        breadcrumbs={[
          { label: "Marketing", href: "/digital-marketing" },
          { label: "Digital Marketing" },
        ]}
      />

      {/* Offerings Grid on Ivory */}
      <ServiceFeatures title="Cohesive Marketing from Awareness to Conversion" intro="Connecting ads, organic search, creative assets, and conversion engineering into an integrated commercial engine." layout="split" items={MARKETING_PILLARS.map((x) => ({ title: x.title, text: x.description }))} />

      {/* Process on Dark */}
      <ProcessSteps
        badge="THE ROADMAP"
        title="Our Growth Execution Framework"
        steps={MARKETING_PROCESS}
        variant="dark"
      />

      {/* Technology + Marketing Differentiator on Ivory */}
      <section className="py-20 lg:py-28 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container className="relative z-10">
          <div className="max-w-4xl border-t-2 border-[#FF5A00] pt-8">
            <span className="block text-sm text-[#4B5563] mb-3">Why it works better</span>
            <h3 className="v6-display text-3xl sm:text-4xl mb-5">
              Marketing Backed by Clean Web Development
            </h3>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              Good marketing works best when backed by a clear, fast website and reliable inquiry tracking. We build clean landing pages, set up proper analytics and connect forms directly to your CRM.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-medium text-[#111827]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Fast, mobile-friendly Next.js landing pages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Direct CRM & WhatsApp business integration</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Server-side Meta Conversions API (CAPI) setup</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Transparent metrics with zero vanity jargon</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <ServiceProjectsShowcase slugs={["digitalclik"]} />
      <FaqAccordion
        badge="QUESTIONS"
        title="Frequently Asked Questions"
        faqs={MARKETING_FAQS}
        variant="dark"
      />

      {/* CTA Banner */}
      <ServiceCrossLinks current="/digital-marketing" />
      <CtaBanner
        variant="ivory"
        title="Ready to Build a Predictable Growth Engine?"
        subtitle="Let's align your marketing strategy, creative assets, and lead infrastructure to drive measurable business growth."
        buttonText="Plan Your Growth Strategy"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/digital-marketing", pageType: "service", Fallback: DigitalMarketingPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
