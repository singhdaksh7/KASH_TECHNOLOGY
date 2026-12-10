import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/approved-projects";
import { STATUS_LABEL } from "./status";

const FEATURE_COUNT = 5;
/** Soft ordering for the large compositions; anything not listed follows the CMS featured order. */
const PRIORITY = ["icds-learning-platform", "fuelops", "schoolsync", "taxisegrator", "greenkart-plants"];

export function WorkEditorial({ projects }: { projects: Project[] }) {
  const ordered = [...projects].sort((a, b) => {
    const pa = PRIORITY.indexOf(a.slug ?? "");
    const pb = PRIORITY.indexOf(b.slug ?? "");
    if (pa !== pb && (pa >= 0 || pb >= 0)) return (pa < 0 ? 99 : pa) - (pb < 0 ? 99 : pb);
    const fa = a.featuredOnHomepage ? 0 : 1;
    const fb = b.featuredOnHomepage ? 0 : 1;
    return fa - fb || (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
  });
  const lead = ordered.slice(0, FEATURE_COUNT);
  const rest = ordered.slice(FEATURE_COUNT);

  return (
    <section className="bg-[#FFF9F4] py-20 lg:py-28" aria-labelledby="work-heading">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-24">
          <h2 id="work-heading" className="v6-display lg:col-span-8 text-[clamp(2.3rem,5vw,4.5rem)]">
            Work we&apos;ve shipped, and work still on the bench.
          </h2>
          <p className="lg:col-span-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Every project carries its real status. Live means customers use it today.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-32">
          {lead.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.slug ?? p.title} className="grid lg:grid-cols-12 gap-x-10 gap-y-6 items-end">
                <Link
                  href={p.href}
                  prefetch={false}
                  className={`group relative block overflow-hidden bg-[#0B0B0F] lg:col-span-8 ${flip ? "lg:order-2" : ""} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A00]`}
                  aria-label={`${p.title}: ${p.category}`}
                >
                  <div className="v6-unveil relative aspect-[16/10]">
                    <Image
                      src={p.image}
                      alt={p.coverAlt || `${p.title}, ${p.category}`}
                      fill
                      sizes="(min-width:1024px) 62vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      priority={false}
                    />
                  </div>
                </Link>
                <div className={`lg:col-span-4 ${flip ? "lg:order-1" : ""} lg:pb-4`}>
                  <p className="text-sm text-[#4B5563]">
                    {p.category} · <span className={p.statusType === "REAL PROJECT" ? "text-[#0B0B0F] font-semibold" : ""}>{STATUS_LABEL[p.statusType]}</span>
                    {p.isOwnProduct ? " · Our product" : ""}
                  </p>
                  <h3 className="v6-display mt-3 text-4xl sm:text-5xl">
                    <Link href={p.href} prefetch={false} className="hover:text-[#FF5A00] transition-colors">{p.title}</Link>
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#4B5563] line-clamp-4 max-w-md">{p.description}</p>
                  <Link href={p.href} prefetch={false} className="mt-6 inline-block text-sm font-semibold text-[#0B0B0F] underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">
                    Read the project
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {rest.length > 0 && (
          <div className="mt-24 lg:mt-36">
            <h3 className="v6-display text-3xl sm:text-4xl mb-8">More from the portfolio</h3>
            <ul className="border-t border-[#0B0B0F]/15">
              {rest.map((p) => (
                <li key={p.slug ?? p.title} className="border-b border-[#0B0B0F]/15">
                  <Link href={p.href} prefetch={false} className="group grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_7.5rem] items-baseline gap-x-8 gap-y-1 py-5 outline-none focus-visible:bg-[#FF5A00]/10">
                    <span className="v6-display text-2xl sm:text-3xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FF5A00]">{p.title}</span>
                    <span className="order-3 sm:order-none col-span-2 sm:col-span-1 text-sm text-[#4B5563]">{p.category}</span>
                    <span className="text-sm text-[#0B0B0F] text-right">{STATUS_LABEL[p.statusType]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-14">
          <Link href="/portfolio" className="inline-flex items-center rounded-full bg-[#0B0B0F] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#FF5A00] transition-colors">
            Browse the full portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
