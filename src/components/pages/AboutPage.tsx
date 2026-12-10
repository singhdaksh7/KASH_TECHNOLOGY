"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SITE_CONFIG } from "@/lib/constants";

const WAYS = [
  ["You talk to the people doing the work", "The same small team plans, designs, builds and launches your project. There is no sales layer between you and the developer."],
  ["You see it as it grows", "Work is shared in stages on a private preview link, so decisions are made while they are still cheap to change."],
  ["You own what we make", "The source code, design files and domains belong to your company. We document how it is set up."],
  ["We stay after launch", "Fixes, updates, SEO and new features continue after go-live, on a support arrangement that suits the size of your business."],
] as const;

const BUILDS = [
  ["Websites and online stores", "/website-development", "ICDS Learning Platform, Dr. Tanu Raghav, NIMS Medical Portal, Green Cart Plants"],
  ["Business software", "/custom-software-development", "SchoolSync, FuelOps, Contractor ERP"],
  ["Mobile apps", "/mobile-app-development", "TaxiSegrator, Mapango Pizza"],
  ["Our own products", "/work/restroclik", "RestroClik, restaurant billing software at restroclik.in"],
  ["Design, video and marketing", "/digital-marketing", "Branding, video editing, social media, SEO and ads"],
] as const;

export function AboutPage() {
  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] pt-[73px]">
      <section className="py-16 lg:py-28">
        <Container>
          <h1 className="v6-display max-w-5xl text-[clamp(2.6rem,6.6vw,5.8rem)]">
            Practical software, clear design and steady growth.
          </h1>
          <div className="mt-10 grid gap-x-16 gap-y-6 lg:grid-cols-12">
            <p className="lg:col-span-6 text-xl leading-relaxed text-[#0B0B0F]">
              KASH Technology is a small software and creative studio based in Baghpat, Uttar Pradesh. We build websites, mobile apps and business software, and we help the businesses we build for with branding, video and marketing.
            </p>
            <p className="lg:col-span-5 lg:col-start-8 text-lg leading-relaxed text-[#4B5563]">
              We also build and run our own software products. RestroClik, our billing software for restaurants, is one of them.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#0B0B0F] py-20 lg:py-28 text-[#FFF9F4]" aria-labelledby="builds-heading">
        <Container>
          <h2 id="builds-heading" className="v6-display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)]">What we have built so far.</h2>
          <ul className="mt-12 border-t border-white/15">
            {BUILDS.map(([name, href, note]) => (
              <li key={name} className="border-b border-white/15">
                <Link href={href} prefetch={false} className="group grid gap-x-10 gap-y-1 py-6 outline-none focus-visible:bg-[#FF5A00]/15 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline">
                  <span className="v6-display text-2xl sm:text-3xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FF8A3D]">{name}</span>
                  <span className="text-base leading-relaxed text-[#FFF9F4]/65">{note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#FFF9F4]/60">
            Some of these are live with real users and some are prototypes or still in development. The portfolio says which, project by project.
          </p>
        </Container>
      </section>

      <section className="py-20 lg:py-28" aria-labelledby="ways-heading">
        <Container>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <h2 id="ways-heading" className="v6-display lg:col-span-5 text-[clamp(2.2rem,4.6vw,4rem)] lg:sticky lg:top-28 lg:self-start">How we work with businesses.</h2>
            <dl className="lg:col-span-7 border-t border-[#0B0B0F]/15">
              {WAYS.map(([t, d]) => (
                <div key={t} className="border-b border-[#0B0B0F]/15 py-7">
                  <dt className="v6-display text-2xl sm:text-3xl">{t}</dt>
                  <dd className="mt-3 max-w-xl text-lg leading-relaxed text-[#4B5563]">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 lg:py-28 border-y border-[#E8E5E2]" aria-labelledby="founder-heading">
        <Container>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <h2 id="founder-heading" className="v6-display lg:col-span-5 text-[clamp(2.2rem,4.6vw,4rem)]">Who runs it.</h2>
            <div className="lg:col-span-7">
              <div className="flex items-center gap-5">
                <Image src="/images/team/daksh-singh.png" alt="Daksh Singh, founder of KASH Technology" width={80} height={80} className="h-20 w-20 rounded-full object-cover ring-1 ring-[#0B0B0F]/15" />
                <div>
                  <p className="v6-display text-3xl">Daksh Singh</p>
                  <p className="text-base text-[#4B5563]">Founder and technical lead</p>
                </div>
              </div>
              <p className="mt-8 max-w-xl text-lg leading-relaxed">
                Daksh leads product planning, software design, database work and deployments. He stays involved in scoping, reviews and delivery on every project, so quality does not drop once the kickoff call is over.
              </p>
              {SITE_CONFIG.social.linkedin && (
                <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-base font-semibold hover:text-[#FF5A00]">
                  <SocialIcon name="linkedin" className="h-5 w-5" />
                  <span className="underline decoration-[#FF5A00] decoration-2 underline-offset-8">KASH Technology on LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}
