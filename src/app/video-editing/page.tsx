import { ServiceFeatures } from "@/components/service/ServiceFeatures";
import { ServiceCrossLinks } from "@/components/service/ServiceCrossLinks";
import type { Metadata } from "next";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import { 
  Film, 
  Scissors, 
  Sparkles, 
  Volume2, 
  Subtitles, 
  CheckCircle2 
} from "lucide-react";
import { createCmsRoute } from "@/components/cms/createCmsRoute";

function YoutubeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const baseMetadata: Metadata = {
  title: "Professional Video Editing Services | KASH Technology",
  description: "High-retention video editing built for attention. Short-form reels, YouTube production, ad creatives, motion graphics, and sound design. Engineered for brands that care about quality.",
  alternates: {
    canonical: "/video-editing",
  },
  openGraph: {
    title: "Professional Video Editing Services | KASH Technology",
    description: "Studio-grade video editing for reels, YouTube, commercials, and paid ad campaigns. Retain viewers and elevate your brand perception.",
    url: "https://kash-technology.com/video-editing",
  },
};

const VIDEO_CAPABILITIES = [
  {
    title: "High-Retention Reels & Short-Form Edits",
    description: "Fast-paced, hook-driven edits for Instagram Reels, YouTube Shorts, and TikTok with tight pacing, zoom transitions, and visual retention resets.",
    icon: Film,
  },
  {
    title: "YouTube Long-Form Production",
    description: "Documentary-style and educational long-form editing with comprehensive B-roll sequencing, timeline pacing, storytelling arcs, and chapter design.",
    icon: YoutubeIcon,
  },
  {
    title: "Dynamic Subtitles & Typography",
    description: "Word-by-word synced animated captions, custom brand typography, and styled highlight callouts that ensure silent-view engagement.",
    icon: Subtitles,
  },
  {
    title: "Motion Graphics & Kinetic Titles",
    description: "Sophisticated 2D animations, custom lower thirds, screen mockups, and sleek infographics integrated seamlessly into live-action footage.",
    icon: Sparkles,
  },
  {
    title: "Immersive Sound Design & Mixing",
    description: "Layered Foley effects, risers, whooshes, ambient backgrounds, and balanced voice-over leveling that make edits feel cinematic and polished.",
    icon: Volume2,
  },
  {
    title: "Long-Form Repurposing Engine",
    description: "Extracting multiple high-impact short-form clips from podcasts, webinars, keynotes, or interviews with custom aspect ratio reframing.",
    icon: Scissors,
  },
];

const VIDEO_STEPS = [
  {
    number: "01",
    title: "Footage Ingestion & Script Review",
    description: "You share your raw video files, talking head clips, or podcast recordings via secure cloud transfer alongside your narrative goals.",
  },
  {
    number: "02",
    title: "The Assembly & A-Roll Pacing",
    description: "We cut pauses, dead air, and filler words, establishing a razor-sharp A-roll narrative with high-energy viewer hooks.",
  },
  {
    number: "03",
    title: "B-Roll, Sound & Motion Graphics",
    description: "We weave in contextual B-roll, custom motion graphics, sound design layers, and dynamic subtitles styled to your brand guide.",
  },
  {
    number: "04",
    title: "Color Grading & Master Delivery",
    description: "Final audio mastering, color balancing, and multi-resolution rendering delivered in pro formats ready for immediate distribution.",
  },
];

const VIDEO_FAQS = [
  {
    question: "How is KASH Technology different from standard freelance video editors?",
    answer: "We treat video as an engineering discipline. Every cut, sound hit, and caption is designed around viewer retention and brand credibility. You work with a dedicated production team using professional NLE suites, calibrated color pipelines, and reliable turnaround schedules.",
  },
  {
    question: "How do we send our large raw footage files?",
    answer: "We provide high-speed cloud upload folders (Google Drive, Dropbox, or frame.io) where you can securely upload raw multi-camera files, 4K footage, and audio stems.",
  },
  {
    question: "What is your standard turnaround time?",
    answer: "Short-form reels typically take 24 to 48 hours per batch, while complex YouTube long-form projects or commercial videos average 3 to 5 business days, including your revision rounds.",
  },
  {
    question: "Can you create paid ad variations for testing?",
    answer: "Yes. For marketing campaigns, we frequently deliver multiple hook variations (the first 3–5 seconds) for a single core creative, allowing you to test which intro delivers the lowest cost per acquisition.",
  },
];

function VideoEditingPage() {
  return (
    <>
      <HeroDiagonal
        badge="STUDIO-GRADE VIDEO EDITING"
        titlePrimary="Video Editing Built"
        titleAccent="For Attention"
        description="High-retention reels, YouTube productions, commercial ad creatives, motion graphics, and sound design engineered for brands that refuse to look generic."
        primaryCtaText="Start Your Video Project"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Content Creation"
        secondaryCtaHref="/content-creation"
        breadcrumbs={[
          { label: "Creative", href: "/content-creation" },
          { label: "Video Editing" },
        ]}
      />

      {/* Capabilities Grid on Ivory */}
      <ServiceFeatures title="Every Cut Intentional. Every Frame Polished." intro="We move far beyond basic cuts to produce cinematic, high-retention video that commands respect and drives conversions." layout="ruled" items={VIDEO_CAPABILITIES.map((x) => ({ title: x.title, text: x.description }))} />

      {/* Production Pipeline on Dark */}
      <ProcessSteps
        badge="PRODUCTION PIPELINE"
        title="Our Precision Editing Workflow"
        steps={VIDEO_STEPS}
        variant="dark"
      />

      {/* Quality Standards on Ivory */}
      <section className="py-20 lg:py-28 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container className="relative z-10">
          <div className="max-w-4xl border-t-2 border-[#FF5A00] pt-8">
            <span className="block text-sm text-[#4B5563] mb-3">Premium positioning</span>
            <h3 className="v6-display text-3xl sm:text-4xl mb-5">
              Engineered for Serious Brands
            </h3>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              In a landscape flooded with generic automated cap-cuts, true craft stands out. We work with founders, educators, agencies, and businesses that understand that video quality directly defines brand credibility.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-medium text-[#111827]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Custom subtitle animations & typography styling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Multi-channel retention optimization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Broadcast audio loudness normalization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#f36b21]" />
                <span>Multi-hook variations for paid ad campaigns</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <FaqAccordion
        badge="QUESTIONS & ANSWERS"
        title="Frequently Asked Questions"
        faqs={VIDEO_FAQS}
        variant="dark"
      />

      {/* CTA */}
      <ServiceCrossLinks current="/video-editing" />
      <CtaBanner
        variant="ivory"
        title="Ready to Elevate Your Video Content?"
        subtitle="Let's transform your raw footage into high-retention video assets that command attention and grow your brand."
        buttonText="Start Your Video Project"
        buttonHref="/contact"
      />
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({ path: "/video-editing", pageType: "service", Fallback: VideoEditingPage, metadata: baseMetadata });
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
