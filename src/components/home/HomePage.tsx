"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading, StudioButton, CaseStudyRow } from "@/components/public-ui";
import { HeroTypewriter } from "./HeroTypewriter";
import { ReviewTicker } from "./ReviewTicker";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { CapabilityShowcaseInteractive } from "./CapabilityShowcaseInteractive";
import { TechnologyStack } from "./TechnologyStack";
import { ConnectedDigitalEcosystem } from "./ConnectedDigitalEcosystem";
import { InteractiveIndustrySolutions } from "./InteractiveIndustrySolutions";
import { EngineeringInfrastructure } from "./EngineeringInfrastructure";

export function HomePage() {
  const FEATURED_STUDIES = [
    {
      number: "01",
      title: "FuelOps",
      category: "Fuel Station Management Software",
      tagline: "Manage daily fuel sales, nozzle readings, stock, staff shifts and settlements from one system.",
      challenge: "Fuel station owners often rely on paper registers and disconnected spreadsheets to track shift sales, credit customers and daily tank stock.",
      solution: "We built a web and mobile operations system covering shift-level nozzle readings, credit tracking, stock logs and daily settlement summaries.",
      capabilities: ["Operations Software", "Web & Mobile", "Shift Settlements", "Stock Tracking"],
      image: "/images/projects/fuelops-cover.webp",
      href: "/work/fuelops",
      statusType: "STAGING" as const,
    },
    {
      number: "02",
      title: "SchoolSync",
      category: "School Management Software",
      tagline: "A simpler way for schools to manage student records, admissions, attendance, fees and everyday administration.",
      challenge: "Many schools juggle separate registers, fee books and messaging groups for admissions, attendance and parent updates.",
      solution: "We designed a multi-tenant school management prototype giving administrators, teachers and parents dedicated workspaces in one place.",
      capabilities: ["School Software", "Role Workspaces", "Attendance & Fees", "Parent Portal"],
      image: "/images/projects/schoolsync-cover.webp",
      href: "/work/schoolsync",
      statusType: "PROTOTYPE" as const,
      reverse: true,
    },
    {
      number: "03",
      title: "TaxiSegrator",
      category: "B2B Taxi Marketplace",
      tagline: "Connecting travel agents and verified taxi operators in one organized network.",
      challenge: "Travel agents and fleet drivers still coordinate most outstation and local bookings over scattered phone calls and chat groups.",
      solution: "We are building a mobile and admin platform for driver onboarding, document verification, vehicle listings and membership management.",
      capabilities: ["Mobile Apps", "Driver Onboarding", "Admin Console", "Marketplace"],
      image: "/images/projects/taxisegrator-cover.webp",
      href: "/work/taxisegrator",
      statusType: "IN DEVELOPMENT" as const,
    },
    {
      number: "04",
      title: "DigitalClik CRM & ERP",
      category: "Agency Operations Software",
      tagline: "Clients, tasks, invoicing, payments and team tracking organized in one connected workspace.",
      challenge: "Service teams lose time switching between spreadsheets, chat threads, billing tools and separate client trackers.",
      solution: "We built a multi-tenant operations platform covering client records, packages, tasks, content schedules, invoicing, expenses and a client portal.",
      capabilities: ["Custom CRM", "Invoicing & Expenses", "Team Tasks", "Client Portal"],
      image: "/images/projects/digitalclik-cover.webp",
      href: "/work/digitalclik",
      statusType: "STAGING" as const,
      reverse: true,
    },
  ];

  const PROCESS_STEPS = [
    {
      step: "01",
      title: "Understand Your Business",
      desc: "We start by listening. We learn how your team works, what slows you down and what you need the software or campaign to achieve.",
    },
    {
      step: "02",
      title: "Plan & Design",
      desc: "We map out the screens, user flows and project milestones clearly so you know what is being built before development begins.",
    },
    {
      step: "03",
      title: "Build & Review",
      desc: "We build your website, app or custom software in clear stages and share working staging links so you can review progress along the way.",
    },
    {
      step: "04",
      title: "Launch Smoothly",
      desc: "We test across desktop and mobile, configure hosting, backups and security basics, and help your team get comfortable using the system.",
    },
    {
      step: "05",
      title: "Support & Grow",
      desc: "After launch, we stay available for updates, SEO, content and digital marketing so your product keeps delivering value.",
    },
  ];

  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] pt-[73px]">
      {/* 1. CLIENT REVIEW TICKER */}
      <ReviewTicker />

      {/* 2. UNIFIED HERO & CLIENT LOGO OPENING (SHARED CONTINUOUS GRADIENT) */}
      <section className="relative pt-16 pb-6 lg:pt-24 lg:pb-8 overflow-hidden bg-[#FFF9F4]">
        <div
          className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#FF5A00]/10 via-[#FF8A3D]/5 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF5A00]/8 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <Container className="relative z-10 flex flex-col items-center pb-12 lg:pb-16">
          <HeroTypewriter />
        </Container>

        <ClientLogoMarquee />
      </section>

      {/* 3. BUILD / CREATE / GROW CAPABILITIES */}
      <CapabilityShowcaseInteractive />

      {/* 4. THE KASH TECHNOLOGY STACK (REAL-TIME 3D SCROLL EXPERIENCE) */}
      <TechnologyStack />

      {/* 5. CONNECTED BUSINESS TOOLS */}
      <ConnectedDigitalEcosystem />

      {/* 6. FEATURED PROJECTS */}
      <section className="py-24 lg:py-32 bg-[#0B0B0F] text-white border-t border-white/10 relative overflow-hidden">
        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FF5A00] text-xs font-mono font-bold tracking-widest uppercase mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                Selected Projects
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Recent work from our team.
              </h2>
            </div>
            <p className="text-stone-400 text-sm sm:text-base max-w-md font-normal leading-relaxed">
              Practical software, websites and mobile applications built for real operational problems. Each project clearly notes its current stage.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {FEATURED_STUDIES.map((study) => (
              <CaseStudyRow
                key={study.title}
                number={study.number}
                title={study.title}
                category={study.category}
                tagline={study.tagline}
                challenge={study.challenge}
                solution={study.solution}
                capabilities={study.capabilities}
                image={study.image}
                href={study.href}
                reverse={study.reverse}
              />
            ))}
          </div>

          <div className="mt-20 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Have a project in mind?</h3>
              <p className="text-sm text-stone-400">Tell us what you want to build and we will share a clear plan and timeline.</p>
            </div>
            <StudioButton href="/portfolio" variant="secondary" size="lg">
              View All Projects
            </StudioButton>
          </div>
        </Container>
      </section>

      {/* 7. INDUSTRY SOLUTIONS */}
      <InteractiveIndustrySolutions />

      {/* 8. HOW WE WORK */}
      <section className="py-24 bg-white border-b border-[#E8E5E2]">
        <Container>
          <div className="max-w-2xl mb-16">
            <SectionHeading
              eyebrow="How We Work"
              title="A clear process from first call to launch."
              description="We keep communication straightforward, show real progress every week and build software your team can actually rely on."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-4 hover:border-[#FF5A00]/40 transition-colors"
              >
                <div className="font-mono text-3xl font-extrabold text-[#FF5A00]">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-[#0B0B0F]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. TECHNOLOGY & RELIABILITY */}
      <EngineeringInfrastructure />

      {/* 10. ABOUT PREVIEW */}
      <section className="py-24 bg-white border-b border-[#E8E5E2]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-semibold">
                ABOUT KASH TECHNOLOGY
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0B0F] leading-tight">
                One team for software, design and growth.
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed font-normal">
                Business owners often end up coordinating three different vendors: one for code, one for design and another for marketing. Things slow down and details get lost in between.
              </p>
              <p className="text-base text-[#4B5563] leading-relaxed font-normal">
                At KASH Technology, you work directly with the people building your product. We focus on clean engineering, clear design and practical marketing that fits your budget and goals.
              </p>
              <div className="pt-2">
                <StudioButton href="/about" variant="dark">
                  More About Us
                </StudioButton>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 rounded-3xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-6">
              <div className="text-xs font-mono font-bold text-[#FF5A00] uppercase tracking-wider">
                How We Work With Clients
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0B0F]">Direct Communication</h4>
                    <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">Talk directly to the people designing and building your project, without layers of middlemen.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0B0F]">Clear Milestones &amp; Code Ownership</h4>
                    <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">Every project is broken into clear deliverables, and your company owns its code and assets.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0B0F]">Preview Links as We Build</h4>
                    <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">Test your website or software on a private preview link at every stage before it goes live.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 11. FINAL CALL TO ACTION */}
      <section className="py-24 bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
              Ready to start your project?
            </h2>
            <p className="text-lg text-white/90 leading-relaxed font-normal">
              Tell us what your business needs, whether it is a new website, custom software, a mobile app or digital marketing support.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-[#0B0B0F] text-white font-bold text-sm hover:bg-black transition-all shadow-xl inline-flex items-center gap-2"
              >
                <span>Talk to Our Team</span>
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
