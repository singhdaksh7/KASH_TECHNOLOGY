"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  ShoppingBag,
  Factory,
  Truck,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

export function InteractiveIndustrySolutions() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const INDUSTRIES = [
    {
      id: "healthcare",
      name: "Healthcare & Clinics",
      icon: Stethoscope,
      headline: "Clear clinic websites, consultation booking and patient inquiry flows.",
      example: "Example: Dr. Ratna Saxena IVF & Fertility Centre website with doctor credentials, treatment pages and direct consultation inquiries.",
      features: [
        "Clear treatment and service pages",
        "Simple appointment and WhatsApp inquiry flows",
        "Mobile-friendly experience for patients",
        "Local SEO for regional clinic searches",
      ],
      link: "/website-development",
    },
    {
      id: "education",
      name: "Schools & Education",
      icon: GraduationCap,
      headline: "Student records, admissions, attendance, fees and parent updates in one place.",
      example: "Example: SchoolSync school management prototype built to simplify daily administration for school staff, teachers and parents.",
      features: [
        "Student profiles and admission records",
        "Daily attendance and class timetables",
        "Fee schedules and payment tracking",
        "Dedicated views for admins, teachers and parents",
      ],
      link: "/work/schoolsync",
    },
    {
      id: "fuel-logistics",
      name: "Fuel Stations & Fleet",
      icon: Truck,
      headline: "Shift sales, nozzle readings, fleet coordination and daily settlements.",
      example: "Example: FuelOps fuel station management software and TaxiSegrator B2B taxi operator network.",
      features: [
        "Shift-wise nozzle readings and sales logs",
        "Credit customer and daily settlement tracking",
        "Driver and vehicle verification workflows",
        "Web dashboards paired with mobile apps",
      ],
      link: "/work/fuelops",
    },
    {
      id: "retail-food",
      name: "Restaurants & Retail",
      icon: ShoppingBag,
      headline: "Customer ordering apps, kitchen screens, rider dispatch and online stores.",
      example: "Example: Mapango Pizza ordering and delivery platform alongside custom retail storefronts.",
      features: [
        "Customer mobile ordering and cart checkout",
        "Kitchen order display and preparation tracking",
        "Rider delivery status updates",
        "Fast web storefronts and catalog management",
      ],
      link: "/work/mapango-pizza",
    },
    {
      id: "construction-b2b",
      name: "Contractors & Manufacturing",
      icon: Factory,
      headline: "Site operations, expenses, material stock, billing and vendor records.",
      example: "Example: Contractor ERP for multi-site construction teams and Manufacturing ERP concepts for factory operations.",
      features: [
        "Project site tracking and expense approvals",
        "Material stock and procurement records",
        "Labour tracking, BOQ and GST billing",
        "Clear reporting across sites or batches",
      ],
      link: "/work/contractor-erp",
    },
  ];

  const current = INDUSTRIES[activeTab];

  return (
    <section className="py-24 bg-[#FFF9F4] border-b border-[#E8E5E2] overflow-hidden">
      <Container>
        <div className="max-w-3xl mb-14 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase">
            INDUSTRIES WE SERVE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] tracking-tight">
            Software shaped around real industry workflows.
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed font-normal">
            Every sector runs on its own daily routines. We spend time understanding how your business actually operates before designing screens or writing code.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            const isSelected = activeTab === i;
            return (
              <button
                type="button"
                key={ind.id}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#0B0B0F] text-white shadow-md"
                    : "bg-white border border-[#E8E5E2] text-[#4B5563] hover:text-[#0B0B0F]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-[#FF5A00]" : "text-stone-400"}`} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E8E5E2] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#FF5A00] font-bold uppercase tracking-wider block">
                {current.name}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] tracking-tight leading-snug">
                {current.headline}
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed font-normal">
                {current.example}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {current.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#0B0B0F] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5A00] shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E8E5E2]">
              <Link
                href={current.link}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#FF5A00] hover:text-[#0B0B0F] transition-colors"
              >
                <span>See related work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-4">
            <span className="text-xs font-mono font-bold text-[#FF5A00] uppercase">
              Tailored to your workflow
            </span>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Need something adapted to your branches, billing format or staff roles? We can scope a practical first phase and build from there.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B0B0F] text-white text-xs font-bold hover:bg-black transition-all"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
