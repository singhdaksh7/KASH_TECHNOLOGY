"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

const INDUSTRIES = [
  { id: "healthcare", name: "Clinics and healthcare", image: "/images/projects/ratna-ivf-cover.webp", alt: "Dr. Ratna Saxena IVF and Fertility Centre website", line: "Clear treatment pages, easy consultation requests and a site patients can read on a phone.", example: "Dr. Ratna Saxena IVF Centre and Dr. Tanu Raghav", link: "/website-development" },
  { id: "education", name: "Schools and training", image: "/images/projects/schoolsync-cover.webp", alt: "SchoolSync school management software", line: "Admissions, attendance, fees and parent updates in one place, or an online course platform.", example: "SchoolSync and the ICDS Learning Platform", link: "/work/schoolsync" },
  { id: "fuel", name: "Fuel stations and fleets", image: "/images/projects/fuelops-cover.webp", alt: "FuelOps fuel station software", line: "Shift sales, nozzle readings, credit customers and daily settlements, plus driver and vehicle records.", example: "FuelOps and TaxiSegrator", link: "/work/fuelops" },
  { id: "food", name: "Restaurants and retail", image: "/images/projects/mapango-cover.webp", alt: "Mapango Pizza ordering platform", line: "Billing at the counter, ordering apps, kitchen screens and online stores.", example: "RestroClik, Mapango Pizza and Green Cart Plants", link: "/work/mapango-pizza" },
  { id: "construction", name: "Contractors and factories", image: "/images/projects/contractor-erp-cover.webp", alt: "Contractor ERP software", line: "Site expenses, material stock, labour, billing and vendor records across sites.", example: "Contractor ERP, with a Manufacturing ERP concept", link: "/work/contractor-erp" },
];

export function InteractiveIndustrySolutions() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-28 border-y border-[#E8E5E2]" aria-labelledby="industries-heading">
      <Container>
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
          <h2 id="industries-heading" className="v6-display lg:col-span-8 text-[clamp(2.3rem,5vw,4.5rem)]">
            Software that fits how your industry actually works.
          </h2>
          <p className="lg:col-span-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            These are the kinds of businesses we have built for so far.
          </p>
        </div>

        {/* Desktop: a row of panels where the chosen one opens. Mobile: stacked bands, all readable. */}
        <ul className="flex flex-col gap-3 lg:flex-row lg:h-[36rem]">
          {INDUSTRIES.map((ind, i) => {
            const open = active === i;
            return (
              <li
                key={ind.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative flex flex-col overflow-hidden bg-[#0B0B0F] text-[#FFF9F4] transition-[flex-grow] duration-500 ease-out lg:min-w-[5.5rem] ${open ? "lg:flex-[5]" : "lg:flex-[1]"} flex-1`}
              >
                {/* The complete cover sits above the text, so nothing is cropped or covered. */}
                <div className="relative aspect-[16/9] w-full shrink-0 bg-[#0B0B0F]">
                  <Image src={ind.image} alt={ind.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className={`object-contain transition-opacity duration-500 ${open ? "lg:opacity-100" : "lg:opacity-50"} lg:group-hover:opacity-100`} />
                </div>
                <Link href={ind.link} prefetch={false} className="relative z-10 flex min-h-[11rem] flex-1 flex-col justify-end p-6 sm:p-8 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF8A3D]">
                  <span className={`v6-display text-3xl sm:text-4xl ${open ? "" : "lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-2xl lg:self-start"}`}>{ind.name}</span>
                  <span className={`${open ? "lg:block" : "lg:hidden"} mt-4 max-w-md text-base leading-relaxed text-[#FFF9F4]/85`}>{ind.line}</span>
                  <span className={`${open ? "lg:block" : "lg:hidden"} mt-3 text-sm text-[#FF8A3D]`}>{ind.example}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
