"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function CapabilityShowcaseInteractive() {
  const [activeCategory, setActiveCategory] = useState<"build" | "create" | "grow">("build");

  const CATEGORIES = {
    build: {
      key: "build",
      title: "BUILD",
      subtitle: "Websites, Apps & Software",
      headline: "Reliable websites, mobile apps and custom business software.",
      description:
        "We build fast websites, customer portals, mobile apps and internal business software using proven tools like Next.js, React, Node.js and PostgreSQL.",
      services: [
        { label: "Website Development", href: "/website-development", desc: "Business, custom, WordPress and SEO-friendly websites" },
        { label: "E-commerce Development", href: "/ecommerce-development", desc: "Online stores with product catalogs, carts and payments" },
        { label: "Custom Software", href: "/custom-software-development", desc: "Software tailored to replace manual spreadsheets and paperwork" },
        { label: "ERP & CRM Systems", href: "/erp-development", desc: "Billing, inventory, staff shifts and customer tracking in one place" },
        { label: "Mobile App Development", href: "/mobile-app-development", desc: "Android and iOS apps for customers, staff and field teams" },
        { label: "AI & Workflow Automation", href: "/ai-automation", desc: "Practical automation for documents, follow-ups and routine tasks" },
      ],
      highlights: [
        { label: "Web & Apps", val: "Next.js, React & React Native" },
        { label: "Database", val: "PostgreSQL & Prisma" },
        { label: "Hosting", val: "Docker & Cloud Servers" },
      ],
    },
    create: {
      key: "create",
      title: "CREATE",
      subtitle: "Design, Branding & Video",
      headline: "Clear brand identities, product design and video content.",
      description:
        "Good design makes your business easier to trust and easier to understand. We create clean brand systems, website designs and engaging video content.",
      services: [
        { label: "Branding & Visual Identity", href: "/branding", desc: "Logos, color palettes, typography and practical brand guidelines" },
        { label: "Video Editing & Motion", href: "/video-editing", desc: "Product walkthroughs, reels, ads and company videos" },
        { label: "Content & Copywriting", href: "/content-creation", desc: "Clear website copy, social posts and marketing materials" },
        { label: "UI/UX Design", href: "/website-development", desc: "Simple, thoughtful layouts for websites, dashboards and apps" },
      ],
      highlights: [
        { label: "Deliverables", val: "Print & Digital Ready" },
        { label: "Video Formats", val: "YouTube, Reels & Ads" },
        { label: "Brand Files", val: "Editable Vector & Guides" },
      ],
    },
    grow: {
      key: "grow",
      title: "GROW",
      subtitle: "Search & Digital Marketing",
      headline: "Consistent marketing that brings in relevant customer inquiries.",
      description:
        "We help businesses get found online through structured SEO, steady social media management and focused ad campaigns on Google and Meta.",
      services: [
        { label: "SEO Services", href: "/seo-services", desc: "Improve local and national search visibility with clean site structure" },
        { label: "Lead Generation & Ads", href: "/lead-generation", desc: "Focused Google and Meta campaigns paired with clear landing pages" },
        { label: "Social Media Management", href: "/social-media-management", desc: "Regular, well-crafted posts that keep your brand active" },
        { label: "Digital Marketing", href: "/digital-marketing", desc: "Practical online marketing plans aligned with your sales goals" },
      ],
      highlights: [
        { label: "Search Setup", val: "Clean SEO & Structure" },
        { label: "Lead Tracking", val: "Direct CRM & Email Alerts" },
        { label: "Reporting", val: "Clear Monthly Summaries" },
      ],
    },
  };

  const active = CATEGORIES[activeCategory];

  return (
    <section className="py-24 bg-white border-y border-[#E8E5E2] overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase">
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] tracking-tight">
              Technology, design and marketing under one roof.
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Instead of juggling separate developers, designers and marketers, work with one coordinated team that understands your whole business.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] w-fit">
            <button
              type="button"
              onClick={() => setActiveCategory("build")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all cursor-pointer ${
                activeCategory === "build"
                  ? "bg-[#0B0B0F] text-white shadow-md"
                  : "text-[#4B5563] hover:text-[#0B0B0F]"
              }`}
            >
              01. BUILD
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("create")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all cursor-pointer ${
                activeCategory === "create"
                  ? "bg-[#0B0B0F] text-white shadow-md"
                  : "text-[#4B5563] hover:text-[#0B0B0F]"
              }`}
            >
              02. CREATE
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("grow")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all cursor-pointer ${
                activeCategory === "grow"
                  ? "bg-[#0B0B0F] text-white shadow-md"
                  : "text-[#4B5563] hover:text-[#0B0B0F]"
              }`}
            >
              03. GROW
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between p-8 rounded-3xl bg-[#FFF9F4] border border-[#E8E5E2]">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A00]" />
                <span className="text-xs font-mono font-bold text-[#FF5A00] tracking-wider uppercase">
                  {active.subtitle}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] tracking-tight">
                {active.headline}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8E5E2]">
              {active.services.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="p-4 rounded-2xl bg-white border border-[#E8E5E2] hover:border-[#FF5A00]/50 transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                        {s.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF5A00] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-[#4B5563] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#0B0B0F] text-white border border-white/10 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-[#FF8A3D] uppercase tracking-wider">
                {active.title} OVERVIEW
              </span>
              <h4 className="text-2xl font-bold tracking-tight">
                Built to be practical, clear and easy to maintain.
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                Every deliverable is structured around what your team needs right now, with room to expand as your company grows.
              </p>
            </div>

            <div className="space-y-3">
              {active.highlights.map((st) => (
                <div
                  key={st.label}
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-4"
                >
                  <span className="text-xs text-stone-400 font-mono uppercase">{st.label}</span>
                  <span className="text-xs sm:text-sm font-semibold text-white text-right">{st.val}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-xs font-bold hover:brightness-110 transition-all"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/15 transition-all"
              >
                <span>Talk to Us</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
