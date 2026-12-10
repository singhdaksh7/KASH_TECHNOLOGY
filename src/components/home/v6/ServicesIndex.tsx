"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Service {
  name: string;
  line: string;
  href: string;
  /** Real project work that shows this service. Absent when there is no honest visual. */
  image?: string;
  imageAlt?: string;
  imageNote?: string;
}

const SERVICES: Service[] = [
  { name: "Websites", line: "Business sites, online stores and portals that load fast and rank.", href: "/website-development", image: "/images/projects/icds-cover.webp", imageAlt: "ICDS Learning Platform website", imageNote: "ICDS Learning Platform" },
  { name: "Mobile apps", line: "Android and iOS apps for customers, drivers and field staff.", href: "/mobile-app-development", image: "/images/projects/taxisegrator-cover.webp", imageAlt: "TaxiSegrator mobile app", imageNote: "TaxiSegrator" },
  { name: "Custom software", line: "Replace the spreadsheets and paperwork with one system.", href: "/custom-software-development", image: "/images/projects/schoolsync-cover.webp", imageAlt: "SchoolSync school management software", imageNote: "SchoolSync" },
  { name: "ERP and CRM", line: "Billing, stock, staff and customers in one place.", href: "/erp-development", image: "/images/projects/fuelops-cover.webp", imageAlt: "FuelOps fuel station operations software", imageNote: "FuelOps" },
  { name: "AI and automation", line: "Automate follow-ups, documents and repeat tasks.", href: "/ai-automation", image: "/images/technology-stack/04-adaptive-ai.webp", imageAlt: "Adaptive AI scene from the KASH technology stack", imageNote: "From our technology stack" },
  { name: "Video and creative", line: "Product videos, reels, ads and brand visuals.", href: "/video-editing" },
  { name: "Social media", line: "Regular posting and community care for your brand.", href: "/social-media-management" },
  { name: "Marketing and SEO", line: "Be found on Google, then turn visits into enquiries.", href: "/digital-marketing", image: "/images/projects/digitalclik-cover.webp", imageAlt: "DigitalClik platform", imageNote: "DigitalClik" },
];

export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));

  const activate = (i: number) => {
    setActive(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  };

  return (
    <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
      <ul className="lg:col-span-7 border-t border-[#0B0B0F]/15">
        {SERVICES.map((s, i) => (
          <li key={s.href} className="border-b border-[#0B0B0F]/15">
            <Link
              href={s.href}
              prefetch={false}
              onMouseEnter={() => activate(i)}
              onFocus={() => activate(i)}
              className="group flex items-baseline justify-between gap-6 py-5 sm:py-6 outline-none focus-visible:bg-[#FF5A00]/10"
            >
              <span className="min-w-0">
                <span
                  className={`v6-display block text-[2.1rem] sm:text-5xl lg:text-[3.4rem] transition-[color,transform] duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2 ${
                    active === i ? "lg:text-[#FF5A00]" : "text-[#0B0B0F]"
                  }`}
                >
                  {s.name}
                </span>
                <span className="mt-2 block max-w-md text-sm sm:text-base text-[#4B5563] leading-snug lg:hidden">{s.line}</span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl text-[#0B0B0F]/30 transition-all duration-300 group-hover:text-[#FF5A00] group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Preview panel: desktop only, images are mounted the first time a service is hovered */}
      <div className="hidden lg:block lg:col-span-5">
        <div className="sticky top-28">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-[#0B0B0F]">
            {SERVICES.map((s, i) => {
              const shown = active === i;
              return (
                <div key={s.href} className={`absolute inset-0 transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`} aria-hidden={!shown}>
                  {s.image ? (
                    seen.has(i) && (
                      <Image src={s.image} alt={s.imageAlt ?? ""} fill sizes="(min-width:1024px) 40vw, 0px" className="object-contain" />
                    )
                  ) : (
                    <div className="flex h-full items-end bg-gradient-to-br from-[#FF5A00] to-[#FF8A3D] p-8">
                      <span className="v6-display text-6xl text-[#0B0B0F]">{s.name}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-lg leading-snug text-[#0B0B0F] max-w-sm min-h-[3.5rem]">{SERVICES[active].line}</p>
          {SERVICES[active].imageNote && (
            <p className="mt-1 text-sm text-[#4B5563]">{SERVICES[active].imageNote}</p>
          )}
        </div>
      </div>
    </div>
  );
}
