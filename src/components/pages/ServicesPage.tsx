"use client";

import Link from "next/link";
import { ArrowRight, Terminal, Palette, TrendingUp, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading, StudioButton } from "@/components/public-ui";

const BUILD_SERVICES = [
  {
    title: "Website Development",
    slug: "/website-development",
    description:
      "Custom business websites, WordPress setups, responsive web design and SEO-friendly websites built to represent your brand online.",
    features: [
      "Business, corporate, custom and WordPress websites",
      "Mobile-responsive design across phones, tablets and desktops",
      "SEO-friendly structure and fast loading pages",
      "Direct consultation, launch setup and ongoing maintenance",
    ],
  },
  {
    title: "E-commerce Development",
    slug: "/ecommerce-development",
    description:
      "Online stores with organized product catalogs, shopping carts, order tracking and secure payment integration.",
    features: [
      "Clean category browsing and product search",
      "Shopping cart, coupons and mobile-friendly checkout",
      "UPI, card and Cash on Delivery payment options",
      "Admin catalog and order management dashboard",
    ],
  },
  {
    title: "Custom Business Software",
    slug: "/custom-software-development",
    description:
      "Internal tools and custom platforms designed around your team's real workflow so you can move past messy spreadsheets.",
    features: [
      "Role-based logins for staff, managers and admins",
      "Well-structured PostgreSQL databases",
      "Clear activity history and exports",
      "Full source code ownership",
    ],
  },
  {
    title: "Mobile App Development",
    slug: "/mobile-app-development",
    description:
      "Practical Android and iOS apps for customers, delivery riders, drivers and on-site staff using React Native.",
    features: [
      "Shared codebase for Android and iOS",
      "Smooth forms and offline-friendly field workflows",
      "Push notifications and live status updates",
      "Play Store and App Store release support",
    ],
  },
  {
    title: "ERP & CRM Systems",
    slug: "/erp-development",
    description:
      "All-in-one operational software for leads, client billing, inventory tracking, staff shifts and daily reporting.",
    features: [
      "Lead tracking and follow-up reminders",
      "Invoicing, payments and expense records",
      "Stock and shift reconciliation workflows",
      "Simple dashboards for business owners",
    ],
  },
  {
    title: "AI & Workflow Automation",
    slug: "/ai-automation",
    description:
      "Helpful automation that cuts down repetitive work such as reading documents, routing inquiries and syncing tools.",
    features: [
      "Connecting your website, CRM and messaging tools",
      "Document and invoice data extraction",
      "Automated alerts and scheduled summaries",
      "Practical AI helpers trained on your business info",
    ],
  },
];

const CREATE_SERVICES = [
  {
    title: "Branding & Visual Identity",
    slug: "/branding",
    description:
      "Cohesive visual identities including logos, color palettes, typography and practical guidelines for web and print.",
    features: [
      "Logo design and brand guidelines",
      "Typography and color systems",
      "Business cards, decks and print templates",
      "Editable source files handed over to you",
    ],
  },
  {
    title: "Video Editing & Motion",
    slug: "/video-editing",
    description:
      "Clean, engaging product walkthroughs, reels, ads and company videos edited for YouTube, Instagram and websites.",
    features: [
      "Short-form reels and ad edits",
      "Product demos and explainer videos",
      "Color correction and clean audio",
      "Motion graphics and lower thirds",
    ],
  },
  {
    title: "Content & Creative Design",
    slug: "/content-creation",
    description:
      "Social media graphics, ad creatives and clear website copy written to explain what your business actually offers.",
    features: [
      "Static and motion ad creatives",
      "Monthly social graphic sets",
      "Website and landing page copywriting",
      "Product showcase visuals",
    ],
  },
];

const GROW_SERVICES = [
  {
    title: "SEO Services",
    slug: "/seo-services",
    description:
      "Practical search optimization covering page structure, local search visibility, clean metadata and helpful content.",
    features: [
      "Technical site and speed health checks",
      "Local SEO for city and regional searches",
      "Structured page titles, headings and schema",
      "Clear monthly search progress updates",
    ],
  },
  {
    title: "Social Media Management",
    slug: "/social-media-management",
    description:
      "Consistent, well-planned publishing across Instagram, LinkedIn and Facebook that keeps your brand active and trustworthy.",
    features: [
      "Monthly content calendar and planning",
      "Branded posts, carousels and reels",
      "Profile optimization and consistency",
      "Simple monthly reach and engagement reports",
    ],
  },
  {
    title: "Digital Marketing & Lead Generation",
    slug: "/lead-generation",
    description:
      "Focused Google and Meta advertising paired with clear landing pages designed to bring in relevant customer inquiries.",
    features: [
      "Google Search and Meta ad setup",
      "Dedicated landing pages for campaigns",
      "Direct lead tracking into email or CRM",
      "Transparent reporting on spend and inquiries",
    ],
  },
];

export function ServicesPage() {
  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] overflow-hidden pt-20">
      {/* 1. HERO */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
        <Container>
          <div className="max-w-4xl space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-semibold">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0B0B0F] leading-[1.08]">
              Everything you need to build and grow <span className="text-[#FF5A00]">your business online.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#4B5563] leading-relaxed max-w-2xl font-normal">
              From business websites and custom software to branding, video and digital marketing, delivered by one coordinated team.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <StudioButton href="/contact" variant="primary">
                Request a Proposal
              </StudioButton>
              <StudioButton href="/portfolio" variant="secondary">
                See Our Work
              </StudioButton>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. PILLAR 01: BUILD */}
      <section id="build" className="py-24 bg-white border-y border-[#E8E5E2]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                <Terminal className="w-4 h-4" />
                <span>01 &bull; Software &amp; Web</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] tracking-tight">
                Build.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4B5563] max-w-md">
              Websites, mobile apps and custom business software built with reliable, widely supported technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUILD_SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.slug}
                className="bg-[#FFF9F4] rounded-3xl border border-[#E8E5E2] p-8 flex flex-col justify-between hover:border-[#FF5A00]/50 hover:shadow-lg transition-all group"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-[#0B0B0F] font-medium">
                        <Check className="w-3.5 h-3.5 text-[#FF5A00] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-[#E8E5E2]/80">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#FF5A00] group-hover:text-[#0B0B0F] transition-colors">
                    <span>Explore {s.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. PILLAR 02: CREATE */}
      <section id="create" className="py-24 bg-[#FFF9F4]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                <Palette className="w-4 h-4" />
                <span>02 &bull; Design &amp; Media</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] tracking-tight">
                Create.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4B5563] max-w-md">
              Clear brand identities, thoughtful design and video content that make your company easy to trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CREATE_SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.slug}
                className="bg-white rounded-3xl border border-[#E8E5E2] p-8 flex flex-col justify-between hover:border-[#FF5A00]/50 hover:shadow-lg transition-all group"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-[#0B0B0F] font-medium">
                        <Check className="w-3.5 h-3.5 text-[#FF5A00] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-[#E8E5E2]/80">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#FF5A00] group-hover:text-[#0B0B0F] transition-colors">
                    <span>Explore {s.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. PILLAR 03: GROW */}
      <section id="grow" className="py-24 bg-white border-y border-[#E8E5E2]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>03 &bull; Search &amp; Marketing</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] tracking-tight">
                Grow.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4B5563] max-w-md">
              Practical SEO, consistent social media and targeted ad campaigns focused on bringing in real inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GROW_SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.slug}
                className="bg-[#FFF9F4] rounded-3xl border border-[#E8E5E2] p-8 flex flex-col justify-between hover:border-[#FF5A00]/50 hover:shadow-lg transition-all group"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-[#0B0B0F] font-medium">
                        <Check className="w-3.5 h-3.5 text-[#FF5A00] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-[#E8E5E2]/80">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#FF5A00] group-hover:text-[#0B0B0F] transition-colors">
                    <span>Explore {s.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. HOW WE DELIVER */}
      <section className="py-24 bg-[#FFF9F4]">
        <Container>
          <div className="max-w-2xl mb-14">
            <SectionHeading
              eyebrow="How We Work"
              title="A clear, step-by-step process."
              description="You always know what we are working on, what comes next and when to expect previews."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: "01", name: "Understand", desc: "We talk through your goals, daily workflows and budget before recommending a plan." },
              { step: "02", name: "Scope", desc: "We agree on features, screen designs, timeline and clear deliverables." },
              { step: "03", name: "Build", desc: "We build in clear stages and share private preview links so you can test along the way." },
              { step: "04", name: "Launch", desc: "We test across devices, set up hosting and backups, and help your team get started." },
              { step: "05", name: "Support", desc: "We stay available for updates, SEO, marketing and future improvements." },
            ].map((p) => (
              <div key={p.step} className="p-6 rounded-2xl bg-white border border-[#E8E5E2] space-y-3">
                <div className="font-mono text-2xl font-black text-[#FF5A00]">{p.step}</div>
                <h3 className="text-base font-bold text-[#0B0B0F]">{p.name}</h3>
                <p className="text-xs text-[#4B5563] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. CTA */}
      <section className="py-20 bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Not sure where to start?
            </h2>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
              Tell us what you are trying to achieve and we will suggest a practical scope, timeline and cost estimate.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-[#0B0B0F] text-white font-bold text-sm hover:bg-black transition-all shadow-xl inline-flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 rounded-xl bg-white text-[#0B0B0F] font-bold text-sm hover:bg-[#FFF3E9] transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>View Our Work</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
