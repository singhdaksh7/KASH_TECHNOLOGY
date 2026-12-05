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
  "Own Products",
  "Software / SaaS",
  "Websites",
  "Mobile Apps",
  "ERP / CRM",
];

export function PortfolioPage({ projects: PROJECTS = APPROVED_PROJECTS }: { projects?: Project[] }) {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const ownProducts = PROJECTS.filter((p) => p.isOwnProduct);

  const filteredProjects =
    activeFilter === "All Projects"
      ? PROJECTS
      : activeFilter === "Own Products"
        ? ownProducts
        : PROJECTS.filter((p) => {
            if (activeFilter === "ERP / CRM") {
              return /erp|crm|operations|pos|billing/i.test(p.category) || /erp|crm/i.test(p.tag);
            }
            if (activeFilter === "Software / SaaS") {
              return p.tag === "Software / SaaS" || /saas|pos|software/i.test(p.category);
            }
            return p.tag === activeFilter || p.category.toLowerCase().includes(activeFilter.toLowerCase());
          });

  const showOwnProductsSpotlight = activeFilter === "All Projects" && ownProducts.length > 0;
  const gridProjects = showOwnProductsSpotlight
    ? filteredProjects.filter((p) => !p.isOwnProduct)
    : filteredProjects;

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

      {/* 3. OWN PRODUCTS BY KASH TECHNOLOGY (PROPRIETARY SAAS) */}
      {showOwnProductsSpotlight && (
        <section className="py-16 lg:py-20 bg-[#0B0B0F] text-white border-b border-white/10">
          <Container className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FF8A3D] text-[11px] font-mono font-bold tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                  Own Products
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Proprietary Software &amp; SaaS by KASH Technology
                </h2>
              </div>
              <p className="text-sm text-stone-400 max-w-md leading-relaxed">
                Products designed, built and owned in-house by KASH Technology — distinct from custom client builds.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {ownProducts.map((p) => (
                <article
                  key={p.slug || p.title}
                  className="group flex flex-col justify-between bg-[#13141B] rounded-3xl border border-white/10 overflow-hidden shadow-xl hover:border-[#FF5A00]/60 transition-all duration-300"
                >
                  <Link href={p.href} prefetch={false} className="block relative aspect-video bg-[#07070B] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.coverAlt || `${p.title} — ${p.category}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FF5A00]/20 text-[#FF8A3D] border border-[#FF5A00]/30">
                          Own Product
                        </span>
                        <ProjectStatusBadge status={p.statusType} />
                      </div>

                      <h3 className="text-2xl font-bold text-white group-hover:text-[#FF8A3D] transition-colors">
                        <Link href={p.href} prefetch={false}>{p.title}</Link>
                      </h3>

                      <p className="text-xs font-mono text-stone-400">{p.category}</p>

                      <p className="text-sm text-stone-300 leading-relaxed">
                        {p.description}
                      </p>

                      {(p.pricingLabel || p.freeTrialLabel) && (
                        <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                          {p.pricingLabel && (
                            <span className="px-2.5 py-1 rounded-lg bg-white/10 font-bold text-white">
                              {p.pricingLabel}
                            </span>
                          )}
                          {p.freeTrialLabel && (
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-semibold">
                              {p.freeTrialLabel}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={p.href}
                        prefetch={false}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF8A3D] group-hover:text-white transition-colors"
                      >
                        <span>Explore {p.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 4. PROJECT GRID (UNIFORM 16:9 COVERS) */}
      <section className="py-16 lg:py-24 bg-[#FFF9F4]">
        <Container className="space-y-10">
          {showOwnProductsSpotlight && (
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#FF5A00]">
                Client Projects &amp; Case Studies
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0B0F]">
                Custom websites, apps &amp; business software built for clients
              </h2>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {gridProjects.map((p, idx) => (
              <article
                key={p.slug || p.title}
                className="group flex flex-col justify-between bg-white rounded-3xl border border-[#E8E5E2] overflow-hidden shadow-xs hover:border-[#FF5A00]/50 hover:shadow-xl transition-all duration-300"
              >
                <Link href={p.href} prefetch={false} className="block relative aspect-video bg-[#0B0B0F] overflow-hidden">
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
                      <div className="flex flex-wrap items-center gap-1.5">
                        {p.isOwnProduct && (
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF3E9] text-[#FF5A00] border border-[#FF5A00]/25">
                            Own Product
                          </span>
                        )}
                        <ProjectStatusBadge status={p.statusType} />
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                      <Link href={p.href} prefetch={false}>{p.title}</Link>
                    </h2>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {p.description}
                    </p>

                    {(p.pricingLabel || p.freeTrialLabel) && (
                      <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                        {p.pricingLabel && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#FFF9F4] border border-[#E8E5E2] font-bold text-[#0B0B0F]">
                            {p.pricingLabel}
                          </span>
                        )}
                        {p.freeTrialLabel && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                            {p.freeTrialLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E8E5E2] flex items-center justify-between">
                    <Link
                      href={p.href}
                      prefetch={false}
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
