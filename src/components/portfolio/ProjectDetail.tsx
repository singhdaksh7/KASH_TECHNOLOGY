import Link from "next/link";
import Image from "next/image";
import type { ProjectDocument } from "@/lib/cms/types";
import { RichText } from "@/components/cms/RichText";
import { SafeImage } from "@/components/cms/SafeImage";
import { safeImageSrc } from "@/lib/cms/url-safety";
import { STATUS_LABEL } from "@/components/home/v6/status";
import {
  ProjectViewTracker,
  TrackedExternalProjectLink,
} from "@/components/analytics/AnalyticsProvider";

export interface RelatedProject {
  slug: string;
  title: string;
  category: string;
  image: string;
  href: string;
  statusLabel: string;
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid lg:grid-cols-12 gap-x-12 gap-y-6 border-t border-[#0B0B0F]/15 py-12 lg:py-16">
      <h2 className="v6-display lg:col-span-4 text-3xl sm:text-4xl">{title}</h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

/** Public project case-study page. Shows only what the project record contains: status, media and details, no invented metrics. */
export function ProjectDetail({
  project,
  statusNote,
  isPromotionalCover,
  relatedServices,
  related,
}: {
  project: ProjectDocument;
  statusNote?: string;
  isPromotionalCover?: boolean;
  relatedServices?: Array<{ label: string; href: string }>;
  related?: RelatedProject[];
}) {
  const heroSrc = safeImageSrc(project.hero ?? project.thumbnail);
  const live = project.projectStatus === "REAL PROJECT";
  const facts: Array<[string, string]> = [
    ["Stage", STATUS_LABEL[project.projectStatus]],
    ["Type", project.category],
    ...(project.industry ? ([["Industry", project.industry]] as Array<[string, string]>) : []),
    ...(project.targetCustomers ? ([["Built for", project.targetCustomers]] as Array<[string, string]>) : []),
    ...(project.pricingLabel ? ([["Pricing", project.pricingLabel]] as Array<[string, string]>) : []),
    ...(project.freeTrialLabel ? ([["Trial", project.freeTrialLabel]] as Array<[string, string]>) : []),
  ];

  return (
    <article className="bg-[#FFF9F4] text-[#0B0B0F]">
      <ProjectViewTracker
        projectName={project.title}
        projectSlug={project.slug}
        projectCategory={project.category}
        projectStatus={project.projectStatus}
      />

      <header className="bg-[#0B0B0F] pt-32 pb-16 lg:pt-40 text-[#FFF9F4]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Link href="/portfolio" className="text-sm text-[#FFF9F4]/60 hover:text-[#FF8A3D] transition-colors">Portfolio</Link>
          <p className="mt-8 text-sm text-[#FF8A3D]">
            {project.isOwnProduct ? project.ownershipLabel || "A KASH Technology product" : project.category}
          </p>
          <h1 className="v6-display mt-3 text-[clamp(3rem,10vw,9rem)]">{project.title}</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[#FFF9F4]/80">{project.description}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            {project.externalUrl && (live || !project.isOwnProduct) && (
              <TrackedExternalProjectLink
                href={project.externalUrl}
                projectName={project.title}
                projectSlug={project.slug}
                buttonLocation="case_study_header"
                className="inline-flex items-center rounded-full bg-[#FF5A00] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FF8A3D]"
              >
                Visit the live site
              </TrackedExternalProjectLink>
            )}
            {project.isOwnProduct && live && project.trialUrl && (
              <TrackedExternalProjectLink
                href={project.trialUrl}
                projectName={project.title}
                projectSlug={project.slug}
                buttonLocation="case_study_free_trial"
                className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FF8A3D] hover:text-[#FF8A3D]"
              >
                Start the {project.freeTrialLabel || "free trial"}
              </TrackedExternalProjectLink>
            )}
            {project.isOwnProduct && !live && (
              <Link href={`/contact?service=${encodeURIComponent(project.title)}`} className="inline-flex items-center rounded-full bg-[#FF5A00] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FF8A3D]">
                Ask for a demo
              </Link>
            )}
            <Link href="/contact" className="text-sm font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF8A3D]">
              Discuss a similar project
            </Link>
          </div>
        </div>
      </header>

      {heroSrc && (
        <div className="bg-gradient-to-b from-[#0B0B0F] from-50% to-[#FFF9F4] to-50%">
          <figure className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <SafeImage
              src={heroSrc}
              alt={project.heroAlt || project.coverAlt || `${project.title} showcase`}
              priority
              wrapperClassName="aspect-[16/9] w-full overflow-hidden bg-[#0B0B0F] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
            />
            {isPromotionalCover && (
              <figcaption className="mt-3 text-sm text-[#4B5563]">
                Illustrative product visual. Ask us for a walkthrough of the working application.
              </figcaption>
            )}
          </figure>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-[#4B5563]">{k}</dt>
              <dd className="mt-1 text-lg font-semibold leading-snug">{v}</dd>
            </div>
          ))}
        </dl>

        {statusNote && <p className="mt-10 max-w-3xl border-l-2 border-[#FF5A00] pl-5 text-base leading-relaxed text-[#4B5563]">{statusNote}</p>}

        <div className="mt-16">
          {project.fullDescription && (
            <Part title="Overview">
              <p className="text-lg leading-relaxed text-[#374151] whitespace-pre-line max-w-2xl">{project.fullDescription}</p>
            </Part>
          )}
          {!!project.problem?.length && (
            <Part title="What the business needed">
              <div className="max-w-2xl text-lg leading-relaxed text-[#374151]"><RichText value={project.problem} /></div>
            </Part>
          )}
          {!!project.solution?.length && (
            <Part title="What we built">
              <div className="max-w-2xl text-lg leading-relaxed text-[#374151]"><RichText value={project.solution} /></div>
            </Part>
          )}
          {!!project.features?.length && (
            <Part title="What it does">
              <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="border-l-2 border-[#FF5A00] pl-4 text-base leading-snug">{f}</li>
                ))}
              </ul>
            </Part>
          )}
        </div>

        {!!project.desktopScreenshots?.length && (
          <section className="border-t border-[#0B0B0F]/15 py-12 lg:py-16" aria-label="Desktop screens">
            <h2 className="v6-display text-3xl sm:text-4xl">On a desktop</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-12">
              {project.desktopScreenshots.map((shot, i) => (
                <figure key={i} className={i === 0 ? "md:col-span-12" : "md:col-span-6"}>
                  <SafeImage
                    src={safeImageSrc(shot.url)}
                    alt={shot.alt || `${project.title} desktop view ${i + 1}`}
                    wrapperClassName="aspect-video w-full overflow-hidden bg-white ring-1 ring-[#0B0B0F]/10 shadow-[0_30px_60px_-35px_rgba(11,11,15,0.4)]"
                  />
                  {shot.caption && <figcaption className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B5563]">{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {!!project.mobileScreenshots?.length && (
          <section className="border-t border-[#0B0B0F]/15 py-12 lg:py-16" aria-label="Mobile screens">
            <h2 className="v6-display text-3xl sm:text-4xl">On a phone</h2>
            <div className="mt-10 flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible">
              {project.mobileScreenshots.map((shot, i) => (
                <figure key={i} className="w-[60vw] shrink-0 sm:w-[34vw] md:w-auto">
                  <SafeImage
                    src={safeImageSrc(shot.url)}
                    alt={shot.alt || `${project.title} mobile view ${i + 1}`}
                    wrapperClassName="aspect-[9/16] w-full overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-[#0B0B0F]/15 shadow-[0_30px_60px_-35px_rgba(11,11,15,0.45)]"
                  />
                  {shot.caption && <figcaption className="mt-3 text-sm leading-relaxed text-[#4B5563]">{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {!!project.gallery?.length && (
          <section className="border-t border-[#0B0B0F]/15 py-12 lg:py-16" aria-label="Gallery">
            <h2 className="v6-display text-3xl sm:text-4xl">Gallery</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((g, i) => (
                <li key={i}>
                  <SafeImage src={safeImageSrc(g)} alt={`${project.title} image ${i + 1}`} wrapperClassName="aspect-video w-full overflow-hidden bg-white ring-1 ring-[#0B0B0F]/10" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {(!!project.technologies?.length || !!project.architecture?.length) && (
          <Part title="How it is built">
            {!!project.architecture?.length && (
              <div className="max-w-2xl text-base leading-relaxed text-[#4B5563] mb-8"><RichText value={project.architecture} /></div>
            )}
            {!!project.technologies?.length && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {project.technologies.map((t) => (
                  <li key={t} className="v6-display text-xl sm:text-2xl">{t}</li>
                ))}
              </ul>
            )}
          </Part>
        )}

        {!!relatedServices?.length && (
          <Part title="Related services">
            <ul className="flex flex-wrap gap-3">
              {relatedServices.map((svc) => (
                <li key={svc.href}>
                  <Link href={svc.href} className="inline-block rounded-full border border-[#0B0B0F]/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]">{svc.label}</Link>
                </li>
              ))}
            </ul>
          </Part>
        )}

        {!!related?.length && (
          <section className="border-t border-[#0B0B0F]/15 pt-12 lg:pt-16" aria-label="More projects">
            <h2 className="v6-display text-3xl sm:text-4xl">More from the portfolio</h2>
            <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={r.href} prefetch={false} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0F]">
                      <Image src={r.image} alt="" fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-3 text-sm text-[#4B5563]">{r.category} · {r.statusLabel}</p>
                    <h3 className="v6-display text-2xl group-hover:text-[#FF5A00] transition-colors">{r.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="bg-[#FF5A00] py-20 lg:py-28 text-[#0B0B0F]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 className="v6-display max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">Need something like this for your business?</h2>
          <p className="mt-5 max-w-xl text-lg text-[#0B0B0F]/80">Tell us how your team works and we will come back with a practical plan, a timeline and an estimate.</p>
          <Link href="/contact" className="mt-9 inline-flex items-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0B0B0F]">
            Discuss your project
          </Link>
        </div>
      </section>
    </article>
  );
}
