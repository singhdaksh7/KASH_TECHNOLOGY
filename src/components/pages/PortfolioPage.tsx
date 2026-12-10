"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { STATUS_LABEL } from "@/components/home/v6/status";
import { APPROVED_PROJECTS, type Project } from "@/data/approved-projects";

const FILTERS = ["All projects", "Own products", "Software / SaaS", "Websites", "Mobile Apps", "ERP / CRM"] as const;

function matches(p: Project, f: string) {
  if (f === "All projects") return true;
  if (f === "Own products") return Boolean(p.isOwnProduct);
  if (f === "ERP / CRM") return /erp|crm|operations|pos|billing/i.test(p.category) || /erp|crm/i.test(p.tag);
  if (f === "Software / SaaS") return p.tag === "Software / SaaS" || /saas|pos|software/i.test(p.category);
  return p.tag === f || p.category.toLowerCase().includes(f.toLowerCase());
}

export function PortfolioPage({ projects: PROJECTS = APPROVED_PROJECTS }: { projects?: Project[] }) {
  const [filter, setFilter] = useState<string>("All projects");
  const shown = PROJECTS.filter((p) => matches(p, filter));
  const [lead, ...rest] = shown;

  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] pt-[73px]">
      <section className="pt-16 pb-12 lg:pt-24 lg:pb-16">
        <Container>
          <h1 className="v6-display max-w-5xl text-[clamp(2.5rem,6.4vw,5.6rem)]">
            Websites, apps and business software built for real work.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#4B5563]">
            Every project shows its real stage. Live means people use it today. Staging, prototype and concept projects say so.
          </p>
        </Container>
      </section>

      <div className="sticky top-[73px] z-30 border-y border-[#0B0B0F]/10 bg-[#FFF9F4]/95 backdrop-blur-md">
        <Container>
          <div role="group" aria-label="Filter projects" className="flex gap-x-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {FILTERS.map((f) => {
              const count = PROJECTS.filter((p) => matches(p, f)).length;
              if (count === 0 && f !== "All projects") return null;
              const on = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={on}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "bg-[#0B0B0F] text-white" : "text-[#0B0B0F] hover:bg-[#0B0B0F]/8"}`}
                >
                  {f} <span className={on ? "text-white/60" : "text-[#4B5563]"}>{count}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      <section className="py-14 lg:py-20">
        <Container>
          {shown.length === 0 ? (
            <p className="py-20 text-lg text-[#4B5563]">No projects in this group yet. Try another filter.</p>
          ) : (
            <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
              {lead && <Card p={lead} span="lg:col-span-12" big />}
              {rest.map((p, i) => (
                <Card key={p.slug ?? p.title} p={p} span={(i % 4 === 0 || i % 4 === 3) ? "lg:col-span-7" : "lg:col-span-5"} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="bg-[#FF5A00] py-20 lg:py-28 text-[#0B0B0F]">
        <Container>
          <h2 className="v6-display max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">Want something like this for your business?</h2>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contact" className="inline-flex items-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0B0B0F]">Start a project</Link>
            <Link href="/services" className="text-base font-semibold underline decoration-2 underline-offset-8 hover:text-white">See our services</Link>
          </div>
        </Container>
      </section>
    </div>
  );
}

function Card({ p, span, big }: { p: Project; span: string; big?: boolean }) {
  return (
    <article className={span}>
      <Link href={p.href} prefetch={false} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0F]">
          <Image
            src={p.image}
            alt={p.coverAlt || `${p.title}, ${p.category}`}
            fill
            sizes={big ? "(min-width:1024px) 90vw, 100vw" : "(min-width:1024px) 55vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            priority={big}
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0B0B0F]/90 p-5 text-sm leading-relaxed text-[#FFF9F4] transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 hidden lg:block">
            <span className="line-clamp-2">{p.description}</span>
          </div>
        </div>
        <div className={`mt-4 grid gap-x-6 gap-y-1 ${big ? "md:grid-cols-12 md:items-end" : ""}`}>
          <div className={big ? "md:col-span-7" : ""}>
            <h2 className={`v6-display transition-colors group-hover:text-[#FF5A00] ${big ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>{p.title}</h2>
          </div>
          <p className={`text-sm text-[#4B5563] ${big ? "md:col-span-5 md:text-right" : ""}`}>
            {p.category} · <span className={p.statusType === "REAL PROJECT" ? "font-semibold text-[#0B0B0F]" : ""}>{STATUS_LABEL[p.statusType]}</span>
            {p.isOwnProduct ? " · Our own product" : ""}
          </p>
        </div>
      </Link>
    </article>
  );
}
