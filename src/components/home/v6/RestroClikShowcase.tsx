import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/approved-projects";
import { RESTROCLIK_PRODUCT as RC } from "@/data/restroclik-product";

/**
 * Product launch presentation for KASH Technology's own SaaS product.
 * Pricing, trial and status come from the portfolio record, never hardcoded here.
 */
export function RestroClikShowcase({ project }: { project: Project }) {

  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] text-[#FFF9F4]" aria-labelledby="restroclik-heading">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#FF5A00]/25 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-20 lg:pt-28 pb-20 lg:pb-28">
        <p className="text-sm text-[#FF8A3D]">
          A SaaS product by KASH Technology, live at restroclik.in
        </p>

        <div className="mt-6 grid lg:grid-cols-12 gap-x-10 gap-y-14 items-end">
          <div className="lg:col-span-5 lg:pb-6">
            <h2 id="restroclik-heading" className="v6-display text-[clamp(3.2rem,9vw,7.5rem)] text-[#FFF9F4]">
              Restro<span className="text-[#FF5A00]">Clik</span>
            </h2>
            <p className="mt-6 text-xl sm:text-2xl leading-snug text-[#FFF9F4]/90 max-w-md">
              Billing software for restaurants, cafés, bakeries and shops. Built and owned by KASH Technology.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#FFF9F4]/65 max-w-md">
              Take dine-in, takeaway and delivery orders at the counter, print GST bills on a thermal receipt printer and read the day&apos;s sales reports. It runs in the browser on the laptop, tablet or phone you already have.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-10 gap-y-2 max-w-md">
              <div>
                <dt className="text-sm text-[#FFF9F4]/55">Core POS from</dt>
                <dd className="v6-display text-3xl text-[#FFF9F4]">{RC.startingPrice}</dd>
              </div>
              <div>
                <dt className="text-sm text-[#FFF9F4]/55">Try it first</dt>
                <dd className="v6-display text-3xl text-[#FFF9F4]">{RC.trial}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-[#FFF9F4]/55 max-w-md">{RC.planNote}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={RC.url} target="_blank" rel="noopener" className="inline-flex items-center rounded-full bg-[#FF5A00] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D]">
                Visit restroclik.in
              </a>
              <Link href={project.href} className="text-sm font-semibold text-[#FFF9F4] underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF8A3D]">
                How we built it
              </Link>
            </div>
          </div>

          {/* Real screenshots, composed with overlap */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden rounded-md ring-1 ring-white/15 shadow-[0_40px_90px_-30px_rgba(255,90,0,0.45)]">
              <Image
                src="/images/projects/screenshots/restroclik-pos-desktop.webp"
                alt="RestroClik billing screen with Dine-in, Takeaway and Delivery order modes"
                width={1024}
                height={640}
                sizes="(min-width:1024px) 58vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="absolute -bottom-10 -left-2 sm:-left-8 w-[28%] max-w-[190px] overflow-hidden rounded-xl ring-1 ring-white/20 shadow-2xl">
              <Image
                src="/images/projects/screenshots/restroclik-pos-mobile.webp"
                alt="RestroClik billing screen on a phone"
                width={473}
                height={1024}
                sizes="190px"
                className="h-auto w-full"
              />
            </div>
            <div className="absolute -top-8 -right-2 sm:-right-6 hidden sm:block w-[40%] overflow-hidden rounded-md ring-1 ring-white/20 shadow-2xl">
              <Image
                src="/images/projects/screenshots/restroclik-dashboard.webp"
                alt="RestroClik owner dashboard with sales summary and trial status"
                width={1024}
                height={640}
                sizes="25vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
