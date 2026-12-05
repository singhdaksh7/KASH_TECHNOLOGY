"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading, StudioButton } from "@/components/public-ui";
import { ProjectStatusBadge } from "@/components/portfolio/ProjectStatusBadge";
import type { Project } from "@/data/approved-projects";
import { APPROVED_PROJECTS } from "@/data/approved-projects";
import type { PublicShowcaseData } from "@/lib/cms/showcase";
import { HeroTypewriter } from "./HeroTypewriter";
import { ReviewTicker } from "./ReviewTicker";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { CapabilityShowcaseInteractive } from "./CapabilityShowcaseInteractive";
import { TechnologyStack } from "./TechnologyStack";
import { ConnectedDigitalEcosystem } from "./ConnectedDigitalEcosystem";
import { InteractiveIndustrySolutions } from "./InteractiveIndustrySolutions";
import { EngineeringInfrastructure } from "./EngineeringInfrastructure";

interface HomePageProps {
  featuredProjects?: Project[];
  initialShowcase?: PublicShowcaseData;
}

const DEFAULT_FEATURED: Project[] = APPROVED_PROJECTS.filter((p) => p.featuredOnHomepage)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
  .slice(0, 6);

export function HomePage({ featuredProjects, initialShowcase }: HomePageProps) {
  const projects = featuredProjects ?? DEFAULT_FEATURED;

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
      <ReviewTicker initialData={initialShowcase} />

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

        <ClientLogoMarquee initialData={initialShowcase} />
      </section>

      {/* 3. BUILD / CREATE / GROW CAPABILITIES */}
      <CapabilityShowcaseInteractive />

      {/* 4. THE KASH TECHNOLOGY STACK (REAL-TIME 3D SCROLL EXPERIENCE) */}
      <TechnologyStack />

      {/* 5. CONNECTED BUSINESS TOOLS */}
      <ConnectedDigitalEcosystem />

      {/* 6. FEATURED PROJECTS (CMS SINGLE SOURCE OF TRUTH — 6-CARD RESPONSIVE GRID) */}
      <section className="py-24 lg:py-28 bg-[#0B0B0F] text-white border-t border-white/10 relative overflow-hidden">
        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FF5A00] text-xs font-mono font-bold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                Selected Work
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Some of our recent work.
              </h2>
            </div>
            <p className="text-stone-400 text-sm sm:text-base max-w-md font-normal leading-relaxed">
              Explore the websites, applications and business software we&apos;ve built across different industries.
            </p>
          </div>

          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {projects.map((project) => (
                <Link
                  key={project.slug || project.title}
                  href={project.href}
                  prefetch={false}
                  className="group rounded-2xl bg-[#13141B] border border-white/10 overflow-hidden flex flex-col hover:border-[#FF5A00]/50 hover:-translate-y-1 transition-all duration-300 shadow-xl"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#07070B]">
                    <Image
                      src={project.image}
                      alt={project.coverAlt || `${project.title} — ${project.category}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.isOwnProduct && (
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF8A3D] bg-[#FF5A00]/20 border border-[#FF5A00]/30 px-2 py-0.5 rounded-md">
                            Own Product
                          </span>
                        )}
                        <span className="text-[11px] font-semibold text-stone-300 bg-white/10 px-2.5 py-0.5 rounded-md">
                          {project.category}
                        </span>
                        <ProjectStatusBadge status={project.statusType} />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#FF8A3D] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-400 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                      {(project.pricingLabel || project.freeTrialLabel) && (
                        <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px]">
                          {project.pricingLabel && (
                            <span className="px-2 py-0.5 rounded bg-white/10 text-white font-semibold">
                              {project.pricingLabel}
                            </span>
                          )}
                          {project.freeTrialLabel && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-medium">
                              {project.freeTrialLabel}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#FF8A3D] group-hover:text-white transition-colors">
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#13141B] p-10 text-center text-sm text-stone-400">
              Featured projects are managed from the KASH Technology CMS. Visit the portfolio page to view published work.
            </div>
          )}

          <div className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Want to see more of our work?</h3>
              <p className="text-sm text-stone-400">
                Browse live client websites, e-commerce platforms, custom ERPs and mobile apps across industries.
              </p>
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
