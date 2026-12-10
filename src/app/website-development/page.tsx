import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Code2,
  FileText,
  Layers,
  Layout,
  MessageSquare,
  Phone,
  Rocket,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps, type ProcessStep } from "@/components/sections/ProcessSteps";
import { FaqAccordion, type FaqItem } from "@/components/sections/FaqAccordion";
import { Container } from "@/components/ui/Container";
import { ServiceProjectsShowcase } from "@/components/portfolio/ServiceProjectsShowcase";
import { JsonLd } from "@/components/cms/JsonLd";
import { createCmsRoute } from "@/components/cms/createCmsRoute";
import { SITE_CONFIG } from "@/lib/constants";
import { getSettings } from "@/lib/cms";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo/schema";

const PAGE_TITLE = "Website Development Company in Baghpat | KASH Technology";
const PAGE_DESCRIPTION =
  "KASH Technology offers custom website development in Baghpat, including business websites, e-commerce, responsive design and SEO-friendly websites.";

const baseMetadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Website Development Company in Baghpat",
    "Custom Website Development Company in Baghpat",
    "Custom Website Development Services in Baghpat",
    "Business Website Development",
    "E-commerce Website Development",
    "WordPress Website Development",
    "Responsive Website Development",
    "SEO-Friendly Website Development",
    "Website Development Western UP",
    "Website Development Delhi NCR",
  ],
  alternates: {
    canonical: "/website-development",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://kash-technology.com/website-development",
    images: [
      {
        url: "/images/projects/icds-cover.webp",
        width: 1600,
        height: 900,
        alt: "Custom website development by KASH Technology in Baghpat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/projects/icds-cover.webp"],
  },
};

const WEBSITE_SERVICES = [
  {
    title: "Business Website Development",
    description:
      "Clear, dependable company websites designed to present your products, services, and business information so visitors can understand what you offer and reach out easily.",
    icon: Building2,
  },
  {
    title: "Custom Website Development",
    description:
      "Tailor-made websites built around your exact business requirements, brand identity, and customer journey rather than forcing your company into a rigid template.",
    icon: Code2,
  },
  {
    title: "E-commerce Website Development",
    description:
      "Online stores with organized product catalogs, shopping carts, order management, and secure payment integration for smooth purchasing on desktop and mobile.",
    icon: ShoppingCart,
  },
  {
    title: "WordPress Website Development",
    description:
      "Flexible, easy-to-manage websites built on WordPress for businesses of all sizes that want straightforward day-to-day updates for pages, services, and articles.",
    icon: FileText,
  },
  {
    title: "Responsive Website Development",
    description:
      "Mobile-friendly websites that adapt cleanly across smartphones, tablets, and desktops so every visitor gets a smooth browsing experience on any screen size.",
    icon: Smartphone,
  },
  {
    title: "SEO-Friendly Website Development",
    description:
      "Websites engineered with clean search-engine-friendly structures, logical heading hierarchy, fast loading speeds, and clear navigation that help customers find you online.",
    icon: Search,
  },
];

const WHY_CHOOSE_POINTS = [
  {
    title: "Customized website designs",
    description: "Layouts shaped around your brand identity, industry, and customer expectations.",
  },
  {
    title: "Mobile-responsive layouts",
    description: "Consistent reading, navigation, and inquiry flows across phones, tablets, and laptops.",
  },
  {
    title: "SEO-friendly website structure",
    description: "Semantic HTML, clean URLs, structured metadata, and server-rendered content built for indexing.",
  },
  {
    title: "Fast-loading and performance-focused pages",
    description: "Optimized images, lightweight code, and responsive interfaces built for everyday connections.",
  },
  {
    title: "User-friendly navigation",
    description: "Simple menus and clear calls to action so visitors find answers and contact you without friction.",
  },
  {
    title: "Secure and scalable development",
    description: "HTTPS setup, validated inquiry forms, and architecture that grows as you add new services.",
  },
  {
    title: "Professional website support and maintenance",
    description: "Ongoing updates, backups, content assistance, and technical support after your site goes live.",
  },
];

const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We discuss your business goals, audience, required pages, and target regions across Baghpat, Western UP, or Delhi NCR.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design & Structure",
    description:
      "We map out clear navigation, mobile-friendly page layouts, and visual direction that reflect your brand identity.",
    icon: Layout,
  },
  {
    number: "03",
    title: "Development & SEO Setup",
    description:
      "We build your website—custom Next.js, WordPress, or e-commerce—with clean code, fast loading, and proper metadata.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Testing, Launch & Support",
    description:
      "We verify mobile usability, forms, speed, and indexing before publishing, then stay available for ongoing maintenance.",
    icon: Rocket,
  },
];

const WEBSITE_FAQS: FaqItem[] = [
  {
    question: "What types of websites does KASH Technology develop in Baghpat?",
    answer:
      "We develop business websites, corporate websites, custom dynamic web applications, e-commerce online stores, WordPress websites, and SEO-friendly responsive websites for startups, local businesses, service providers, and established organizations.",
  },
  {
    question: "Should I choose a custom website or a WordPress website?",
    answer:
      "WordPress is a practical fit if you want a flexible business website or blog that your team can edit frequently. A custom website is ideal when you need tailored layouts, specialized portals, fast performance, or integrations with internal business software. We help you choose based on your goals and budget.",
  },
  {
    question: "Will my website work properly on mobile phones and tablets?",
    answer:
      "Yes. Every website we build uses responsive layouts tested across smartphones, tablets, and desktop screens so menus, text, images, and contact forms remain easy to use on every device.",
  },
  {
    question: "Are your websites built with an SEO-friendly structure?",
    answer:
      "Yes. We build pages with clean headings, descriptive page titles and meta descriptions, fast-loading optimized images, logical internal links, XML sitemaps, and server-rendered HTML so search engines can crawl and index your content reliably.",
  },
  {
    question: "Can you integrate online payments into an e-commerce website?",
    answer:
      "Yes. We build e-commerce websites with organized product listings, shopping carts, and secure payment gateway integration supporting UPI, cards, and net banking.",
  },
  {
    question: "Do you provide website updates and maintenance after launch?",
    answer:
      "Yes. We offer ongoing website support, security updates, content edits, backups, and performance checks so your website stays reliable as your business grows.",
  },
];

const RELEVANT_PROJECT_SLUGS = [
  "dr-tanu-raghav",
  "nims-medical-portal",
  "icds-learning-platform",
  "dr-ratna-saxena-ivf",
] as const;

async function WebsiteDevelopmentPage() {
  const settings = await getSettings();

  const schemas = [
    breadcrumbSchema([
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Website Development", href: "/website-development" },
    ]),
    serviceSchema(
      {
        name: "Website Development Company in Baghpat",
        description: PAGE_DESCRIPTION,
        url: "/website-development",
        areaServed: [
          "Baghpat",
          "Baraut",
          "Western Uttar Pradesh",
          "Meerut",
          "Ghaziabad",
          "Noida",
          "Greater Noida",
          "Delhi NCR",
        ],
      },
      settings
    ),
    faqSchema(WEBSITE_FAQS),
  ].filter((item): item is Record<string, unknown> => Boolean(item));

  return (
    <>
      <JsonLd data={schemas} />

      {/* 1. Website Development Company in Baghpat (Hero) */}
      <HeroDiagonal
        badge="WEBSITE DEVELOPMENT • BAGHPAT, WESTERN UP & DELHI NCR"
        titlePrimary="Website Development Company in"
        titleAccent="Baghpat"
        description="Looking for a reliable website development company in Baghpat to establish a strong online presence? KASH Technology builds responsive, user-friendly, and SEO-friendly websites that reflect your brand identity, attract potential customers, and support steady online growth."
        primaryCtaText="Request a Consultation"
        primaryCtaHref="/contact"
        secondaryCtaText="View Our Portfolio"
        secondaryCtaHref="/portfolio"
        heroImageSrc="/images/projects/icds-cover.webp"
        heroImageAlt="ICDS Learning Platform and custom business website developed by KASH Technology"
        locationChips={[
          { label: "Baghpat", href: "/baghpat" },
          { label: "Baraut", href: "/baraut" },
          { label: "Western UP", href: "/western-up" },
          { label: "Meerut", href: "/meerut" },
          { label: "Ghaziabad", href: "/ghaziabad" },
          { label: "Noida", href: "/noida" },
          { label: "Delhi NCR", href: "/delhi-ncr" },
        ]}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Website Development" },
        ]}
      />

      {/* 2. Custom Website Development Services in Baghpat */}
      <section className="py-16 md:py-24 bg-white text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="block text-sm text-[#4B5563]">
                Tailored web solutions
              </span>
              <h2 className="v6-display text-[clamp(2rem,4vw,3.4rem)]">
                Custom Website Development Services in Baghpat
              </h2>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                Whether you are a startup, small business, service provider, or established company,
                your website should reflect your brand identity and business goals clearly. As a
                custom website development company in Baghpat, KASH Technology focuses on building
                responsive, visually clean, and SEO-friendly websites that deliver a smooth browsing
                experience across desktops, tablets, and mobile devices.
              </p>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                At KASH Technology, we understand that every business has unique requirements. From
                professional business websites and corporate sites to dynamic web platforms and
                e-commerce stores, we build customized digital solutions tailored to your workflow
                and customers across Baghpat, Western Uttar Pradesh, and Delhi NCR.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B0B0F] text-white text-sm font-bold hover:bg-[#FF5A00] transition-colors"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight className="w-4 h-4 text-[#FF5A00]" />
                </Link>
                <Link
                  href="/seo-services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFF9F4] border border-[#E8E5E2] text-[#0B0B0F] text-xs sm:text-sm font-bold hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors"
                >
                  <span>Explore SEO Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border-t-2 border-[#FF5A00] pt-6">
                <h3 className="v6-display text-2xl">Built for real business use</h3>
                <p className="mt-2 text-sm text-[#4B5563]">Startups, local businesses, clinics, schools & enterprises</p>
                <ul className="mt-6 divide-y divide-[#0B0B0F]/12 border-y border-[#0B0B0F]/12 text-base text-[#0B0B0F]">
                  {[
                    "Custom designs aligned with your services and customers",
                    "Responsive layouts tested on smartphones, tablets, and desktops",
                    "Clean page structure for Google indexing and local visibility",
                    "Direct consultation and ongoing support from our in-house team",
                  ].map((item) => (
                    <li key={item} className="py-3.5 leading-snug">{item}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-[#4B5563]">Service coverage: <span className="font-semibold text-[#0B0B0F]">Baghpat • Western UP • Delhi NCR</span></p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Website Development Services */}
      <section className="py-16 md:py-24 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="block text-sm text-[#4B5563]">What we build</span>
              <h2 className="v6-display mt-3 text-[clamp(2rem,4vw,3.4rem)] lg:sticky lg:top-28">
                Our Website Development Services
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#4B5563]">
                Practical website development options designed around your business goals, whether you
                need a focused company website, a WordPress setup, or a custom e-commerce storefront.
              </p>
            </div>
            <ul className="lg:col-span-8 border-t border-[#0B0B0F]/15">
              {WEBSITE_SERVICES.map((service) => (
                <li key={service.title} className="grid gap-x-8 gap-y-2 border-b border-[#0B0B0F]/15 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                  <h3 className="v6-display text-xl sm:text-2xl">{service.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#4B5563]">{service.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. Why Choose KASH Technology? */}
      <section className="py-16 md:py-24 bg-[#0B0B0F] text-white border-b border-white/10">
        <Container>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="block text-sm text-[#FF8A3D]">Why KASH Technology</span>
              <h2 className="v6-display mt-3 text-[clamp(2rem,4vw,3.4rem)] text-white">
                Why Choose KASH Technology for Website Development in Baghpat?
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#FFF9F4]/65">
                We focus on delivering reliable websites with careful attention to design,
                functionality, performance, and user experience.
              </p>
            </div>
            <dl className="lg:col-span-7 border-t border-white/15">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div key={point.title} className="grid gap-x-8 gap-y-1 border-b border-white/15 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <dt className="v6-display text-xl text-white">{point.title}</dt>
                  <dd className="text-[15px] leading-relaxed text-[#FFF9F4]/65">{point.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 5. Website Development Process */}
      <ProcessSteps
        badge="HOW WE WORK"
        title="Website Development Process"
        subtitle="A straightforward four-step workflow from initial planning to launch and ongoing maintenance."
        steps={DEVELOPMENT_PROCESS}
      />

      {/* 6. Relevant Portfolio Projects (CMS Single Source of Truth) */}
      <ServiceProjectsShowcase
        slugs={RELEVANT_PROJECT_SLUGS}
        badge="RELEVANT WORK"
        title="Relevant Portfolio Projects"
        description="Verified healthcare websites, institutional portals and teaching platforms built by KASH Technology."
      />

      {/* 7. Frequently Asked Questions */}
      <FaqAccordion
        badge="COMMON QUESTIONS"
        title="Frequently Asked Questions"
        faqs={WEBSITE_FAQS}
      />

      {/* 8. Contact and Project Consultation + Internal Links */}
      <section className="py-16 md:py-24 bg-[#0B0B0F] text-white">
        <Container>
          <div className="border-y border-white/15 py-12 sm:py-16 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="block text-sm text-[#FF8A3D]">
                  Contact and project consultation
                </span>
                <h2 className="v6-display text-[clamp(2rem,4.4vw,3.8rem)] text-white">
                  Grow Your Business with KASH Technology — Your Website Development Partner in Baghpat
                </h2>
                <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-2xl">
                  A professionally developed website serves as your digital business identity and
                  helps potential customers discover your services online. Whether you need a new
                  business website or want to upgrade an existing one, connect with KASH Technology
                  today to plan a clear, engaging, and reliable website for your brand.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF5A00] text-white text-sm font-bold hover:bg-[#FF8A3D] transition-colors shadow-lg shadow-[#FF5A00]/25 hover:brightness-105 transition-all"
                >
                  <span>Book a Project Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.contactPhonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-transparent border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF8A3D]" />
                  <span>Call {SITE_CONFIG.contactPhonePrimary}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-transparent border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF8A3D]" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm border-t border-white/10 pt-12">
            <div>
              <h3 className="text-base font-semibold text-white mb-4">
                Related Services
              </h3>
              <ul className="space-y-2.5 text-[#9CA3AF]">
                <li>
                  <Link href="/custom-software-development" className="hover:text-white transition-colors">
                    Custom Software Development →
                  </Link>
                </li>
                <li>
                  <Link href="/ecommerce-development" className="hover:text-white transition-colors">
                    E-commerce Development →
                  </Link>
                </li>
                <li>
                  <Link href="/seo-services" className="hover:text-white transition-colors">
                    SEO Services →
                  </Link>
                </li>
                <li>
                  <Link href="/digital-marketing" className="hover:text-white transition-colors">
                    Digital Marketing →
                  </Link>
                </li>
                <li>
                  <Link href="/mobile-app-development" className="hover:text-white transition-colors">
                    Mobile App Development →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-4">
                Featured Case Studies
              </h3>
              <ul className="space-y-2.5 text-[#9CA3AF]">
                <li>
                  <Link href="/work/dr-tanu-raghav" className="hover:text-white transition-colors">
                    Dr. Tanu Raghav — Dantveda Clinic Website →
                  </Link>
                </li>
                <li>
                  <Link href="/work/icds-learning-platform" className="hover:text-white transition-colors">
                    ICDS — Online Teaching &amp; Learning Platform →
                  </Link>
                </li>
                <li>
                  <Link href="/work/nims-medical-portal" className="hover:text-white transition-colors">
                    NIMS — Central Council of Electropathy Portal →
                  </Link>
                </li>
                <li>
                  <Link href="/work/aadya-vocational" className="hover:text-white transition-colors">
                    Aadya Vocational (Tushaqsa) — E-commerce Store →
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-white transition-colors">
                    Explore All 16 Projects →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-4">
                Service Areas
              </h3>
              <p className="text-xs text-[#9CA3AF] mb-3 leading-relaxed">
                Providing website development and digital services for businesses across Baghpat,
                Western Uttar Pradesh, and Delhi NCR:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "Baghpat", href: "/baghpat" },
                  { name: "Baghpat Web Guide", href: "/baghpat/website-development" },
                  { name: "Baraut", href: "/baraut" },
                  { name: "Western UP", href: "/western-up" },
                  { name: "Meerut", href: "/meerut" },
                  { name: "Ghaziabad", href: "/ghaziabad" },
                  { name: "Noida", href: "/noida" },
                  { name: "Greater Noida", href: "/greater-noida" },
                  { name: "Delhi NCR", href: "/delhi-ncr" },
                ].map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className="text-xs px-2.5 py-1 rounded-full bg-transparent border border-white/20 text-[#D1D5DB] hover:border-[#FF5A00]/50 hover:text-white transition-colors"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

// CMS progressive migration: a published CMS page for this path wins; otherwise the page above renders unchanged.
const cmsRoute = createCmsRoute({
  path: "/website-development",
  pageType: "service",
  Fallback: WebsiteDevelopmentPage,
  metadata: baseMetadata,
  hasOwnSchema: true,
});
export const generateMetadata = cmsRoute.generateMetadata;
export const revalidate = 60;
export default cmsRoute.Page;
