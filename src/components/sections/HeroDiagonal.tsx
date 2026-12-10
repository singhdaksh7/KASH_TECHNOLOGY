"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { identityFor, sentenceCase } from "@/components/service/identity";

interface HeroDiagonalProps {
  badge?: string;
  titlePrimary: string;
  titleAccent?: string;
  titleSecondary?: string;
  description: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  breadcrumbs?: BreadcrumbItem[];
  quickLinks?: { label: string; href: string }[];
  locationChips?: { label: string; href: string }[];
  heroImageSrc?: string;
  heroImageAlt?: string;
}

const TONES = {
  ivory: { bg: "bg-[#FFF9F4] text-[#0B0B0F]", sub: "text-[#4B5563]", rule: "border-[#0B0B0F]/15", btn: "bg-[#0B0B0F] text-white hover:bg-[#FF5A00]", link: "text-[#0B0B0F] decoration-[#FF5A00] hover:text-[#FF5A00]", chip: "border-[#0B0B0F]/20 text-[#0B0B0F] hover:border-[#FF5A00] hover:text-[#FF5A00]" },
  ink: { bg: "bg-[#0B0B0F] text-[#FFF9F4]", sub: "text-[#FFF9F4]/70", rule: "border-white/15", btn: "bg-[#FF5A00] text-white hover:bg-[#FF8A3D]", link: "text-[#FFF9F4] decoration-[#FF5A00] hover:text-[#FF8A3D]", chip: "border-white/25 text-[#FFF9F4] hover:border-[#FF8A3D] hover:text-[#FF8A3D]" },
  orange: { bg: "bg-[#FF5A00] text-[#0B0B0F]", sub: "text-[#0B0B0F]/80", rule: "border-[#0B0B0F]/25", btn: "bg-[#0B0B0F] text-white hover:bg-white hover:text-[#0B0B0F]", link: "text-[#0B0B0F] decoration-[#0B0B0F] hover:text-white", chip: "border-[#0B0B0F]/40 text-[#0B0B0F] hover:bg-[#0B0B0F] hover:text-white" },
} as const;

/**
 * Service page hero. Each service gets a tone and, where a real project shows it, a cover image.
 * The heading text is passed through untouched so the approved H1 copy never changes.
 */
export function HeroDiagonal({
  badge,
  titlePrimary,
  titleAccent,
  titleSecondary,
  description,
  primaryCtaText = "Start your project",
  primaryCtaHref = "/contact",
  secondaryCtaText = "View services",
  secondaryCtaHref = "/services",
  breadcrumbs,
  quickLinks,
  locationChips,
  heroImageSrc,
  heroImageAlt,
}: HeroDiagonalProps) {
  const pathname = usePathname();
  const id = identityFor(pathname);
  const tone = TONES[id?.tone ?? "ivory"];
  const image = heroImageSrc ?? id?.image;
  const alt = heroImageAlt ?? id?.imageAlt ?? "";

  return (
    <section className={`relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 ${tone.bg}`}>
      {id?.tone === "orange" && (
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-40 h-[480px] w-[480px] rounded-full border-[56px] border-[#0B0B0F]/10" />
      )}
      <Container className="relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className={`mb-8 text-sm ${tone.sub}`}>
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        <div className={`grid gap-x-12 gap-y-10 ${image ? "lg:grid-cols-12 items-center" : ""}`}>
          <div className={image ? "lg:col-span-7" : "max-w-5xl"}>
            {badge && <p className={`mb-5 text-sm ${tone.sub}`}>{sentenceCase(badge)}</p>}
            <h1 className="v6-display text-[clamp(2.4rem,6.2vw,5.4rem)]">
              {titlePrimary}{" "}
              {titleSecondary && <span className="block">{titleSecondary}</span>}
              {titleAccent && <span className="block">{titleAccent}</span>}
            </h1>
            <p className={`mt-7 max-w-xl text-lg leading-relaxed ${tone.sub}`}>{description}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              {primaryCtaText && (
                <Link href={primaryCtaHref} className={`inline-flex items-center rounded-full px-7 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00] ${tone.btn}`}>
                  {primaryCtaText}
                </Link>
              )}
              {secondaryCtaText && (
                <Link href={secondaryCtaHref} className={`text-sm font-semibold underline decoration-2 underline-offset-8 transition-colors ${tone.link}`}>
                  {secondaryCtaText}
                </Link>
              )}
            </div>

            {quickLinks && quickLinks.length > 0 && (
              <p className={`mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm ${tone.sub}`}>
                <span>Also serving</span>
                {quickLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="underline underline-offset-4 hover:opacity-80">{l.label}</Link>
                ))}
              </p>
            )}
            {locationChips && locationChips.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {locationChips.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={`inline-block rounded-full border px-3.5 py-1.5 text-sm transition-colors ${tone.chip}`}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className={`relative aspect-[16/9] overflow-hidden ${id?.tone === "ink" ? "ring-1 ring-white/15" : "ring-1 ring-[#0B0B0F]/10"} shadow-[0_30px_70px_-30px_rgba(11,11,15,0.5)]`}>
                <Image src={image} alt={alt} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-contain" priority />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
