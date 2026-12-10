import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { Project } from "@/data/approved-projects";
import { APPROVED_PROJECTS } from "@/data/approved-projects";
import type { PublicShowcaseData } from "@/lib/cms/showcase";
import { HeroTypewriter } from "./HeroTypewriter";
import { ReviewTicker } from "./ReviewTicker";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { TechnologyStack } from "./TechnologyStack";
import { InteractiveIndustrySolutions } from "./InteractiveIndustrySolutions";
import { EngineeringInfrastructure } from "./EngineeringInfrastructure";
import { ServicesIndex } from "./v6/ServicesIndex";
import { RestroClikShowcase } from "./v6/RestroClikShowcase";
import { WorkEditorial } from "./v6/WorkEditorial";
import { ProcessLine } from "./v6/ProcessLine";

interface HomePageProps {
  /** Every published portfolio project (CMS), or the approved static fallback. */
  featuredProjects?: Project[];
  initialShowcase?: PublicShowcaseData;
}

export function HomePage({ featuredProjects, initialShowcase }: HomePageProps) {
  const all = featuredProjects && featuredProjects.length > 0 ? featuredProjects : APPROVED_PROJECTS;
  const restroclik = all.find((p) => p.slug === "restroclik") ?? APPROVED_PROJECTS.find((p) => p.slug === "restroclik");
  const others = all.filter((p) => p.slug !== "restroclik");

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

      {/* 3. SERVICES: editorial index */}
      <section className="bg-[#FFF9F4] py-20 lg:py-28" aria-labelledby="services-heading">
        <Container>
          <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
            <h2 id="services-heading" className="v6-display lg:col-span-8 text-[clamp(2.3rem,5vw,4.5rem)]">
              Software, design and marketing from one team.
            </h2>
            <p className="lg:col-span-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Pick what you need. Each service has its own page with the details.
            </p>
          </div>
          <ServicesIndex />
        </Container>
      </section>

      {/* 4. THE KASH TECHNOLOGY STACK (REAL-TIME 3D SCROLL EXPERIENCE, unchanged) */}
      <TechnologyStack />

      {/* 5. OWN PRODUCT: RESTROCLIK */}
      {restroclik && <RestroClikShowcase project={restroclik} />}

      {/* 6. WORK */}
      <WorkEditorial projects={others} />

      {/* 7. INDUSTRY SOLUTIONS */}
      <InteractiveIndustrySolutions />

      {/* 8. PROCESS */}
      <ProcessLine />

      {/* 9. TECHNOLOGY & RELIABILITY */}
      <EngineeringInfrastructure />

      {/* 10. ABOUT */}
      <section className="bg-[#FFF9F4] py-20 lg:py-28" aria-labelledby="about-heading">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-12 gap-y-12">
            <div className="lg:col-span-7">
              <h2 id="about-heading" className="v6-display text-[clamp(2.2rem,4.6vw,4rem)]">
                You talk to the people building it.
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#4B5563]">
                Business owners often end up managing three vendors: one for code, one for design, one for marketing. Details get lost between them.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#4B5563]">
                At KASH Technology one team handles the engineering, the design and the marketing, and it fits your budget.
              </p>
              <Link href="/about" className="mt-8 inline-block text-sm font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">
                More about us
              </Link>
            </div>
            <dl className="lg:col-span-5 lg:pt-4 border-t border-[#0B0B0F]/15">
              {[
                ["Direct contact", "Talk to the designers and developers on your project, with no middlemen."],
                ["Clear milestones", "Every project is split into deliverables, and your company owns its code and assets."],
                ["Previews as we build", "Test your site or software on a private link at every stage before launch."],
              ].map(([t, d]) => (
                <div key={t} className="border-b border-[#0B0B0F]/15 py-6">
                  <dt className="v6-display text-2xl">{t}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 11. CLOSING CALL TO ACTION */}
      <section className="bg-[#FF5A00] text-[#0B0B0F] py-20 lg:py-32 overflow-hidden">
        <Container>
          <h2 className="v6-display text-[clamp(3rem,10vw,9rem)] max-w-5xl">
            Have a project in mind?
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
            <Link href="/contact" className="inline-flex items-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white hover:bg-white hover:text-[#0B0B0F] transition-colors">
              Talk to our team
            </Link>
            <Link href="/portfolio" className="text-base font-semibold underline decoration-[#0B0B0F] decoration-2 underline-offset-8 hover:text-white">
              Or see our work first
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
