import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import { 
  Palette, 
  Sparkles, 
  Type, 
  FileText, 
  CheckCircle2, 
  Compass, 
  Share2 
} from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

const baseMetadata: Metadata = {
  title: "Brand Strategy & Visual Identity Systems | KASH Technology",
  description: "Bespoke brand identity engineering. Logo systems, typography, curated color palettes, social media identity, and comprehensive brand guidelines built for modern companies.",
  alternates: {
    canonical: "/branding",
  },
  openGraph: {
    title: "Brand Strategy & Visual Identity Systems | KASH Technology",
    description: "Design systems and brand identity that communicate authority, coherence, and distinction across digital and physical touchpoints.",
    url: "https://kash-technology.com/branding",
  },
};

const BRANDING_CAPABILITIES = [
  {
    title: "Brand Strategy & Market Positioning",
    description: "Defining your core value proposition, audience personas, tone of voice, and competitive differentiation to establish a clear market stance.",
    icon: Compass,
  },
  {
    title: "Comprehensive Logo Systems",
    description: "Precision vector logo marks, primary emblems, secondary wordmarks, and sub-brand variants designed to scale cleanly from favicons to billboards.",
    icon: Sparkles,
  },
  {
    title: "Color Systems & Design Tokens",
    description: "Harmonious, high-contrast color palettes with defined primary, surface, accent, and utility tones engineered for WCAG accessible digital interfaces.",
    icon: Palette,
  },
  {
    title: "Typography Pairings & Hierarchy",
    description: "Curated font pairings (display serif and clean sans-serif body styles) with strict proportional scale rules for digital and print media.",
    icon: Type,
  },
  {
    title: "Social Media Visual Identity",
    description: "Branded post templates, reel cover styles, highlight icons, and carousel layout systems that give your channels an unmistakable visual signature.",
    icon: Share2,
  },
  {
    title: "Comprehensive Brand Guidelines",
    description: "A centralized, accessible brand bible detailing clear dos and don'ts, spacing geometry, logo clearances, and real-world asset usage rules.",
    icon: FileText,
  },
];

const BRANDING_PROCESS = [
  {
    number: "01",
    title: "Discovery & Brand Workshop",
    description: "We deep-dive into your company's heritage, target demographics, competitive landscape, and long-term vision to define creative guardrails.",
  },
  {
    number: "02",
    title: "Identity Exploration & Concepts",
    description: "Our design team develops distinct visual directions featuring logo concepts, typography pairings, and curated color palettes.",
  },
  {
    number: "03",
    title: "Refinement & Digital Testing",
    description: "We test the chosen visual direction across real-world digital contexts: website headers, mobile app icons, social feeds, and stationery.",
  },
  {
    number: "04",
    title: "Master Asset Delivery & Guidelines",
    description: "We export the complete vector asset kit (SVG, EPS, PNG, PDF) along with comprehensive brand guideline documentation.",
  },
];

const BRANDING_FAQS = [
  {
    question: "What files do I receive once the branding is complete?",
    answer: "You receive the full master asset package in all industry-standard formats: scalable vector files (AI, EPS, SVG) and high-resolution raster files (PNG with transparent backgrounds, JPG), along with your complete Brand Guidelines PDF.",
  },
  {
    question: "Can you rebrand an existing company without losing our heritage?",
    answer: "Yes, we frequently perform brand refreshes where we modernize existing logos, refine awkward typography, and create coherent color systems while preserving brand equity.",
  },
  {
    question: "How does your branding work with website development?",
    answer: "Because we are both designers and software engineers, our branding is built with code in mind. We provide CSS variables, design tokens, and web-safe typography ready for immediate implementation on your website and app.",
  },
  {
    question: "Do you design collateral like business cards and stationery?",
    answer: "Yes, we include core corporate collateral templates—such as letterheads, business cards, email signatures, and presentation decks—as part of our branding packages.",
  },
];

function BrandingPage() {
  return (
    <>
      <HeroDiagonal
        badge="BRAND IDENTITY & DESIGN SYSTEMS"
        titlePrimary="Brand Systems Built for"
        titleAccent="Distinction & Authority"
        description="Logo systems, typography, curated color palettes, social media identity, and comprehensive brand guidelines that make your business unforgettable."
        primaryCtaText="Build Your Brand Identity"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Creative Services"
        secondaryCtaHref="/content-creation"
        breadcrumbs={[
          { label: "Creative", href: "/content-creation" },
          { label: "Branding" },
        ]}
      />

      {/* Offerings Grid on Ivory */}
      <ServiceFeatures title="Identity Systems Engineered to Scale" intro="We create cohesive brand languages that look authoritative across software interfaces, social feeds, and print media." layout="ruled" items={BRANDING_CAPABILITIES.map((x) => ({ title: x.title, text: x.description }))} />

      {/* Brand Process on Dark */}
      <ProcessSteps
        badge="CREATIVE METHODOLOGY"
        title="From Discovery to Brand Master Kit"
        steps={BRANDING_PROCESS}
        variant="dark"
      />

      {/* Philosophy Section on Ivory */}
      <section className="py-20 lg:py-28 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container className="relative z-10">
          <div className="max-w-4xl border-t-2 border-[#FF5A00] pt-8">
            <span className="block text-sm text-[#4B5563] mb-3">Real design standards</span>
            <h3 className="v6-display text-3xl sm:text-4xl mb-5">
              More Than Just a Logo
            </h3>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              A logo without a system fails the moment you build a website or launch a campaign. We build complete visual identities—colors, typography rules, component tokens, and spacing geometry—that empower your team to communicate with absolute consistency.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-medium text-[#111827]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>100% original vector geometry with full IP ownership</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Accessible color systems with AAA contrast ratios</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Direct translation into web and mobile design tokens</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Complete digital Brand Guidelines manual</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <FaqAccordion
        badge="FAQS"
        title="Frequently Asked Questions"
        faqs={BRANDING_FAQS}
        variant="dark"
      />

      {/* Conversion Banner */}
      <ServiceCrossLinks current="/branding" />
      <CtaBanner
        variant="ivory"
        title="Ready to Build an Unmistakable Brand?"
        subtitle="Let's craft an identity system that commands respect and sets your business apart in the market."
        buttonText="Build Your Brand Identity"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/branding", pageType: "service", Fallback: BrandingPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
