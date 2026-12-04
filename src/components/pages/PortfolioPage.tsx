"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StudioButton } from "@/components/public-ui";
import { ProjectStatusBadge } from "@/components/portfolio/ProjectStatusBadge";
import { APPROVED_PROJECTS, type Project } from "@/data/approved-projects";

const FILTERS = [
  "All Projects",
  "Software / SaaS",
  "Websites",
  "Mobile Apps",
  "ERP / CRM",
];

export function PortfolioPage({ projects: PROJECTS = APPROVED_PROJECTS }: { projects?: Project[] }) {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => {
          if (activeFilter === "ERP / CRM") {
            return /erp|crm|operations/i.test(p.category) || /erp|crm/i.test(p.tag);
          }
          return p.tag === activeFilter || p.category.toLowerCase().includes(activeFilter.toLowerCase());
        });

  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] overflow-hidden pt-20">
      {/* 1. PORTFOLIO HERO */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E8E5E2] bg-white">
        <Container>
          <div className="max-w-4xl space-y-6">
            <span className="text-xs font-bold font-mono tracking-widest uppercase text-[#FF5A00]">
              Our Work
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0B0B0F]">
              Websites, apps and business software built for real work.
            </h1>

            <p className="text-lg text-[#4B5563] max-w-2xl leading-relaxed">
              Browse our live websites, staging builds, prototypes and software concepts. Every project clearly states its current stage so you know exactly what is live and what is in progress.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <StudioButton href="/contact" size="md" variant="primary">
                Start a Project
              </StudioButton>
              <StudioButton href="/services" size="md" variant="secondary">
                See Our Services
              </StudioButton>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. FILTER STRIP */}
      <section className="py-5 bg-[#FFF9F4]/95 border-b border-[#E8E5E2] sticky top-[73px] z-30 backdrop-blur-md">
        <Container>
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0B0B0F] text-white shadow-xs"
                      : "bg-white text-[#4B5563] border border-[#E8E5E2] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. PROJECT GRID (UNIFORM 16:9 COVERS) */}
      <section className="py-16 lg:py-24 bg-[#FFF9F4]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filteredProjects.map((p, idx) => (
              <article
                key={p.title}
                className="group flex flex-col justify-between bg-white rounded-3xl border border-[#E8E5E2] overflow-hidden shadow-xs hover:border-[#FF5A00]/50 hover:shadow-xl transition-all duration-300"
              >
                <Link href={p.href} className="block relative aspect-video bg-[#0B0B0F] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.coverAlt || `${p.title} — ${p.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#FF5A00]">
                        {String(idx + 1).padStart(2, "0")} &bull; {p.category}
                      </span>
                      <ProjectStatusBadge status={p.statusType} />
                    </div>

                    <h2 className="text-2xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                      <Link href={p.href}>{p.title}</Link>
                    </h2>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8E5E2] flex items-center justify-between">
                    <Link
                      href={p.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A00] group-hover:underline"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-20 bg-[#0B0B0F] text-white">
        <Container className="max-w-4xl text-center space-y-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase block">
            Start Your Project
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Need a website, mobile app or custom software for your business?
          </h2>
          <p className="text-sm sm:text-base text-stone-400 max-w-xl mx-auto leading-relaxed">
            Tell us what your team is trying to solve and we will map out a practical scope, timeline and budget.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <StudioButton href="/contact" size="md" variant="primary">
              Talk About Your Project &rarr;
            </StudioButton>
            <StudioButton href="/services" size="md" variant="outline">
              Explore Services
            </StudioButton>
          </div>
        </Container>
      </section>
    </div>
  );
}
