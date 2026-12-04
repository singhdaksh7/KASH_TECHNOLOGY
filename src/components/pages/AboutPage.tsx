"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Terminal, Palette, TrendingUp } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading, StudioButton } from "@/components/public-ui";
import { SITE_CONFIG } from "@/lib/constants";

const TEAM_AREAS = [
  {
    name: "Daksh Singh",
    role: "Founder & Technical Lead",
    badge: "FOUNDER",
    image: "/images/team/daksh-singh.png",
    hasSocial: true,
    linkedin: SITE_CONFIG.social.linkedin,
    description:
      "Leads product planning, software architecture, database design and production deployments across client projects.",
  },
  {
    name: "Software Engineering",
    role: "Web, Mobile & Backend",
    badge: "BUILD",
    image: "/images/team/product-lead.png",
    hasSocial: false,
    description:
      "Builds fast websites, mobile apps, APIs, dashboards and custom internal tools using Next.js, React, Node.js and PostgreSQL.",
  },
  {
    name: "Design & Video",
    role: "Branding, UI & Motion",
    badge: "CREATE",
    image: "/images/team/creative-lead.png",
    hasSocial: false,
    description:
      "Creates brand identities, interface designs, commercial videos and social graphics that present your business clearly.",
  },
  {
    name: "Product Planning",
    role: "Workflows & Scoping",
    badge: "PLAN",
    image: "/images/team/business-lead.png",
    hasSocial: false,
    description:
      "Turns business requirements into clear screen layouts, milestone plans and practical workflows before coding starts.",
  },
  {
    name: "Search & Marketing",
    role: "SEO, Ads & Content",
    badge: "GROW",
    image: "/images/team/marketing-lead.png",
    hasSocial: false,
    description:
      "Helps businesses get found on Google and social media through clean SEO foundations, content and targeted ad campaigns.",
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] overflow-hidden pt-20">
      {/* 1. HERO */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
        <Container>
          <div className="max-w-4xl space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-semibold">
              About KASH Technology
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0B0B0F] leading-[1.08]">
              Practical software, clear design and <span className="text-[#FF5A00]">steady growth.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#4B5563] leading-relaxed max-w-2xl font-normal">
              KASH Technology is a technology and creative agency. We build websites, mobile apps and business software, and support clients with branding, video and digital marketing under one roof.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <StudioButton href="/services" variant="primary">
                See Our Services
              </StudioButton>
              <StudioButton href="/contact" variant="secondary">
                Get in Touch
              </StudioButton>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. STUDIO OVERVIEW */}
      <section className="border-y border-[#E8E5E2] bg-white py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                Why Clients Work With Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B0B0F] tracking-tight">
                One coordinated team instead of three separate vendors.
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Many businesses hire one agency for their website, another freelancer for design and a third agency for marketing. When nothing is connected, projects take longer and cost more to fix.
              </p>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                We keep engineering, design and marketing together. Your website, internal software, branding and campaigns are planned as one system that supports your business goals.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-2">
                <div className="text-lg font-extrabold text-[#0B0B0F]">In-House Delivery</div>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">Direct communication with the people planning, designing and building your project.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-2">
                <div className="text-lg font-extrabold text-[#FF5A00]">Delhi NCR Hub</div>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">Serving businesses across Delhi NCR, Western UP, India and global time zones.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-2">
                <div className="text-lg font-extrabold text-[#0B0B0F]">Full Ownership</div>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">Clean source code, design files and domains remain in your company&apos;s hands.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-2">
                <div className="text-lg font-extrabold text-[#0B0B0F]">Weekly Previews</div>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">Test live staging links as we build so there are no surprises at launch.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. THREE CORE PILLARS */}
      <section className="py-24 bg-[#FFF9F4]">
        <Container>
          <div className="max-w-2xl mb-14">
            <SectionHeading
              eyebrow="What We Focus On"
              title="Three connected areas that move a business forward."
              description="Every engagement combines clear planning with practical execution."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-[#E8E5E2] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3E9] text-[#FF5A00] flex items-center justify-center">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B0B0F]">01. Build</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Websites, mobile apps, customer portals, CRM systems and operations ERP software built around the way your team works.
              </p>
              <div className="text-xs font-mono text-[#0B0B0F]/70 pt-2 border-t border-[#E8E5E2]">
                Next.js &bull; React &bull; Node.js &bull; PostgreSQL &bull; Docker
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#E8E5E2] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3E9] text-[#FF5A00] flex items-center justify-center">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B0B0F]">02. Create</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Clean branding, interface design, product graphics and video editing that help customers trust your business right away.
              </p>
              <div className="text-xs font-mono text-[#0B0B0F]/70 pt-2 border-t border-[#E8E5E2]">
                Brand Identity &bull; UI/UX &bull; Video Editing &bull; Content
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#E8E5E2] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3E9] text-[#FF5A00] flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B0B0F]">03. Grow</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Search optimization, consistent social media management and focused Google and Meta campaigns that generate steady inquiries.
              </p>
              <div className="text-xs font-mono text-[#0B0B0F]/70 pt-2 border-t border-[#E8E5E2]">
                SEO &bull; Social Media &bull; Paid Campaigns &bull; Landing Pages
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. LEADERSHIP & CAPABILITIES */}
      <section className="py-24 bg-white border-y border-[#E8E5E2]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                Team &amp; Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] tracking-tight mt-2">
                Hands-on leadership from planning to launch.
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] max-w-md">
              Our founder stays directly involved in project scoping, software design, reviews and delivery so quality never drops off after kickoff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_AREAS.map((member) => (
              <div
                key={member.name}
                className="bg-[#FFF9F4] rounded-2xl border border-[#E8E5E2] overflow-hidden p-6 hover:border-[#FF5A00]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-white mb-5 border border-[#E8E5E2]/60">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                    {member.hasSocial && member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#0B0B0F] hover:bg-[#FF5A00] hover:text-white transition-colors shadow-sm"
                      >
                        <SocialIcon name="linkedin" className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-[#FF5A00] bg-[#FFF3E9] px-2 py-0.5 rounded">
                      {member.badge}
                    </span>
                    <h3 className="text-base font-bold text-[#0B0B0F] pt-1">{member.name}</h3>
                    <p className="text-xs text-[#FF5A00] font-semibold">{member.role}</p>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed pt-2">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. HOW WE OPERATE */}
      <section className="py-24 bg-[#FFF9F4]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-video rounded-3xl overflow-hidden border border-[#E8E5E2] shadow-lg bg-[#0B0B0F]">
              <Image
                src="/images/projects/fuelops-cover.webp"
                alt="FuelOps software showcase designed and engineered by KASH Technology"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5A00] font-bold">
                How We Operate
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] tracking-tight">
                Based in Delhi NCR, working with businesses everywhere.
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Having designers, developers and marketers working side by side means faster decisions, fewer handoff mistakes and cleaner final products.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-[#0B0B0F] font-semibold">
                  <div className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  Direct access to the people building your project
                </div>
                <div className="flex items-center gap-3 text-sm text-[#0B0B0F] font-semibold">
                  <div className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  Full source code and asset ownership on handover
                </div>
                <div className="flex items-center gap-3 text-sm text-[#0B0B0F] font-semibold">
                  <div className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  Private staging previews before anything goes live
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. CTA */}
      <section className="py-20 bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Want to work together?
            </h2>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
              Tell us what your company is building or improving and we will help you map out the next steps.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-[#0B0B0F] text-white font-bold text-sm hover:bg-black transition-all shadow-xl inline-flex items-center gap-2"
              >
                <span>Start a Conversation</span>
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
