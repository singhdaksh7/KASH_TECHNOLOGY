import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  FileText,
  Globe,
  Layers,
  Layout,
  MessageSquare,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { HeroDiagonal } from "@/components/sections/HeroDiagonal";
import { ProcessSteps, type ProcessStep } from "@/components/sections/ProcessSteps";
import { FaqAccordion, type FaqItem } from "@/components/sections/FaqAccordion";
import { Container } from "@/components/ui/Container";
import { ProjectStatusBadge } from "@/components/portfolio/ProjectStatusBadge";
import { JsonLd } from "@/components/cms/JsonLd";
import { createCmsRoute } from "@/components/cms/createCmsRoute";
import { APPROVED_PROJECTS } from "@/data/approved-projects";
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
        url: "/images/projects/ratna-ivf-cover.webp",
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
    images: ["/images/projects/ratna-ivf-cover.webp"],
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
  "dr-ratna-saxena-ivf",
  "fuelops",
  "schoolsync",
  "digitalclik",
] as const;

async function WebsiteDevelopmentPage() {
  const settings = await getSettings();
  const relevantProjects = RELEVANT_PROJECT_SLUGS.map((slug) =>
    APPROVED_PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof APPROVED_PROJECTS)[number] => Boolean(p));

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
        heroImageSrc="/images/projects/ratna-ivf-cover.webp"
        heroImageAlt="Responsive healthcare and business website developed by KASH Technology"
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
              <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF5A00] bg-[#FFF3E9] px-3 py-1 rounded-md uppercase">
                TAILORED WEB SOLUTIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0F] leading-tight">
                Custom Website Development Services in Baghpat
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Whether you are a startup, small business, service provider, or established company,
                your website should reflect your brand identity and business goals clearly. As a
                custom website development company in Baghpat, KASH Technology focuses on building
                responsive, visually clean, and SEO-friendly websites that deliver a smooth browsing
                experience across desktops, tablets, and mobile devices.
              </p>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                At KASH Technology, we understand that every business has unique requirements. From
                professional business websites and corporate sites to dynamic web platforms and
                e-commerce stores, we build customized digital solutions tailored to your workflow
                and customers across Baghpat, Western Uttar Pradesh, and Delhi NCR.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B0B0F] text-white text-xs sm:text-sm font-bold hover:bg-[#1f2937] transition-colors"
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
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] p-6 sm:p-8 space-y-5 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center text-[#FF5A00]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B0B0F]">Built for Real Business Use</h3>
                    <p className="text-xs text-[#6B7280]">Startups, local businesses, clinics, schools & enterprises</p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-[#374151]">
                  {[
                    "Custom designs aligned with your services and customers",
                    "Responsive layouts tested on smartphones, tablets, and desktops",
                    "Clean page structure for Google indexing and local visibility",
                    "Direct consultation and ongoing support from our in-house team",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#E8E5E2] flex items-center justify-between text-xs">
                  <span className="text-[#6B7280]">Service coverage</span>
                  <span className="font-semibold text-[#0B0B0F]">Baghpat • Western UP • Delhi NCR</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Website Development Services */}
      <section className="py-16 md:py-24 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
            <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF5A00] bg-[#FFF3E9] px-3 py-1 rounded-md uppercase">
              WHAT WE BUILD
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0F]">
              Our Website Development Services
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] max-w-2xl mx-auto">
              Practical website development options designed around your business goals, whether you
              need a focused company website, a WordPress setup, or a custom e-commerce storefront.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEBSITE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white rounded-2xl p-7 border border-[#E8E5E2] shadow-2xs hover:shadow-lg hover:border-[#FF5A00]/40 transition-all duration-300 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FFF3E9] border border-[#FF5A00]/15 flex items-center justify-center text-[#FF5A00] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B0B0F] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Why Choose KASH Technology? */}
      <section className="py-16 md:py-24 bg-[#0B0B0F] text-white border-b border-white/10">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
            <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF8A3D] bg-white/10 px-3 py-1 rounded-md uppercase">
              WHY KASH TECHNOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Why Choose KASH Technology for Website Development in Baghpat?
            </h2>
            <p className="text-sm sm:text-base text-[#9CA3AF] max-w-2xl mx-auto">
              We focus on delivering reliable websites with careful attention to design,
              functionality, performance, and user experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {WHY_CHOOSE_POINTS.map((point, index) => (
              <div
                key={point.title}
                className={`rounded-2xl p-6 bg-[#13141B] border border-white/10 hover:border-[#FF5A00]/40 transition-colors ${
                  index === WHY_CHOOSE_POINTS.length - 1 ? "sm:col-span-2 lg:col-span-3 lg:max-w-2xl lg:mx-auto lg:w-full" : ""
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FF5A00]/15 text-[#FF8A3D] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-white">{point.title}</h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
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

      {/* 6. Relevant Portfolio Projects */}
      <section className="py-16 md:py-24 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF5A00] bg-[#FFF3E9] px-3 py-1 rounded-md uppercase">
                RELEVANT WORK
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0F]">
                Relevant Portfolio Projects
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">
                Examples of live client websites, staging web platforms, and software portals built
                by KASH Technology.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A00] hover:text-[#e04f00] transition-colors shrink-0"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {relevantProjects.map((project) => (
              <Link
                key={project.slug}
                href={project.href}
                className="group bg-white rounded-2xl border border-[#E8E5E2] overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#FF5A00]/40 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0B0F]">
                  <Image
                    src={project.image}
                    alt={project.coverAlt || `${project.title} — ${project.subtitle || project.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-[#6B7280] bg-[#F3F4F6] px-2.5 py-0.5 rounded-md">
                        {project.category}
                      </span>
                      <ProjectStatusBadge status={project.statusType} />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8E5E2] flex items-center justify-between text-xs font-bold text-[#0B0B0F]">
                    <span>Read Project Overview</span>
                    <ArrowRight className="w-4 h-4 text-[#FF5A00] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Frequently Asked Questions */}
      <FaqAccordion
        badge="COMMON QUESTIONS"
        title="Frequently Asked Questions"
        faqs={WEBSITE_FAQS}
      />

      {/* 8. Contact and Project Consultation + Internal Links */}
      <section className="py-16 md:py-24 bg-[#0B0B0F] text-white">
        <Container>
          <div className="rounded-3xl bg-gradient-to-br from-[#14151E] via-[#12131A] to-[#1D1512] border border-white/10 p-8 sm:p-12 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF8A3D] bg-white/10 px-3 py-1 rounded-md uppercase">
                  CONTACT & PROJECT CONSULTATION
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-sm font-bold shadow-lg shadow-[#FF5A00]/25 hover:brightness-105 transition-all"
                >
                  <span>Book a Project Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.contactPhonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF8A3D]" />
                  <span>Call {SITE_CONFIG.contactPhonePrimary}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF8A3D]" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm border-t border-white/10 pt-12">
            <div>
              <h3 className="text-xs font-bold text-[#FF8A3D] uppercase tracking-wider mb-4">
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
              <h3 className="text-xs font-bold text-[#FF8A3D] uppercase tracking-wider mb-4">
                Featured Case Studies
              </h3>
              <ul className="space-y-2.5 text-[#9CA3AF]">
                <li>
                  <Link href="/work/dr-ratna-saxena-ivf" className="hover:text-white transition-colors">
                    Dr. Ratna Saxena IVF — Fertility Clinic Website →
                  </Link>
                </li>
                <li>
                  <Link href="/work/fuelops" className="hover:text-white transition-colors">
                    FuelOps — Fuel Station Management Platform →
                  </Link>
                </li>
                <li>
                  <Link href="/work/schoolsync" className="hover:text-white transition-colors">
                    SchoolSync — School Management Portal →
                  </Link>
                </li>
                <li>
                  <Link href="/work/digitalclik" className="hover:text-white transition-colors">
                    DigitalClik — Agency Operations Platform →
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-white transition-colors">
                    Explore All Projects →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-[#FF8A3D] uppercase tracking-wider mb-4">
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
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#D1D5DB] hover:border-[#FF5A00]/50 hover:text-white transition-colors"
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
