import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import type { ProjectDocument } from "@/lib/cms/types";
import { RichText } from "@/components/cms/RichText";
import { SafeImage } from "@/components/cms/SafeImage";
import { safeImageSrc } from "@/lib/cms/url-safety";
import { ProjectStatusBadge } from "./ProjectStatusBadge";
import {
  ProjectViewTracker,
  TrackedExternalProjectLink,
} from "@/components/analytics/AnalyticsProvider";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight text-[#0B0B0F]">{title}</h2>
      {children}
    </section>
  );
}

/** Public project case-study page. Renders truthful status, media assets, and details without invented metrics. */
export function ProjectDetail({
  project,
  statusNote,
  isPromotionalCover,
  relatedServices,
}: {
  project: ProjectDocument;
  statusNote?: string;
  isPromotionalCover?: boolean;
  relatedServices?: Array<{ label: string; href: string }>;
}) {
  const heroSrc = safeImageSrc(project.hero ?? project.thumbnail);

  return (
    <article className="bg-[#FFF9F4] pb-24 pt-28 text-[#0B0B0F]">
      <ProjectViewTracker
        projectName={project.title}
        projectSlug={project.slug}
        projectCategory={project.category}
        projectStatus={project.projectStatus}
      />
      <div className="mx-auto max-w-4xl space-y-12 px-6 sm:px-8">
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#FF5A00] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.isOwnProduct && (
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FFF3E9] border border-[#FF5A00]/25 px-2.5 py-0.5 rounded-full">
                {project.ownershipLabel || "KASH Technology Own Product"}
              </span>
            )}
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF5A00]">
              {project.category}
            </span>
            {project.industry && (
              <span className="text-xs font-medium text-[#4B5563] bg-white border border-[#E8E5E2] px-2.5 py-0.5 rounded-full">
                {project.industry}
              </span>
            )}
            <ProjectStatusBadge status={project.projectStatus} />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-[#0B0B0F]">
            {project.title}
          </h1>
          <p className="text-lg text-[#4B5563] leading-relaxed">{project.description}</p>

          {(project.pricingLabel || project.freeTrialLabel || project.targetCustomers) && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {project.pricingLabel && (
                <div className="rounded-2xl bg-white border border-[#E8E5E2] px-4 py-3">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B7280]">
                    Annual Subscription
                  </span>
                  <span className="mt-1 block text-lg font-extrabold text-[#0B0B0F]">
                    {project.pricingLabel}
                  </span>
                </div>
              )}
              {project.freeTrialLabel && (
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 px-4 py-3">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700">
                    Free Trial
                  </span>
                  <span className="mt-1 block text-lg font-extrabold text-emerald-950">
                    {project.freeTrialLabel}
                  </span>
                </div>
              )}
              {project.targetCustomers && (
                <div className="rounded-2xl bg-white border border-[#E8E5E2] px-4 py-3">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B7280]">
                    Built For
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-[#0B0B0F] leading-snug">
                    {project.targetCustomers}
                  </span>
                </div>
              )}
            </div>
          )}

          {statusNote && (
            <div className="flex items-start gap-2.5 rounded-2xl bg-white border border-[#E8E5E2] px-4 py-3 text-xs text-[#4B5563] leading-relaxed">
              <Info className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
              <span>{statusNote}</span>
            </div>
          )}

          {/* Launch-gated CTAs: Official website & free trial buttons only activate once launched (REAL PROJECT) */}
          <div className="pt-1 flex flex-wrap items-center gap-3">
            {project.externalUrl && (project.projectStatus === "REAL PROJECT" || !project.isOwnProduct) && (
              <TrackedExternalProjectLink
                href={project.externalUrl}
                projectName={project.title}
                projectSlug={project.slug}
                buttonLocation="case_study_header"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B0B0F] px-5 py-2.5 font-semibold text-xs sm:text-sm text-white hover:bg-black transition-colors"
              >
                Visit official website &rarr;
              </TrackedExternalProjectLink>
            )}
            {project.isOwnProduct && project.projectStatus === "REAL PROJECT" && project.trialUrl && (
              <TrackedExternalProjectLink
                href={project.trialUrl}
                projectName={project.title}
                projectSlug={project.slug}
                buttonLocation="case_study_free_trial"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5A00] px-5 py-2.5 font-bold text-xs sm:text-sm text-white hover:bg-[#e85200] transition-colors"
              >
                Start {project.freeTrialLabel || "Free Trial"} &rarr;
              </TrackedExternalProjectLink>
            )}
            {project.isOwnProduct && project.projectStatus !== "REAL PROJECT" && (
              <Link
                href={`/contact?service=${encodeURIComponent(project.title)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A00] px-5 py-2.5 font-bold text-xs sm:text-sm text-white hover:bg-[#e85200] transition-colors"
              >
                <span>Request Pre-Launch Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </header>

        {heroSrc && (
          <figure className="space-y-2">
            <SafeImage
              src={heroSrc}
              alt={project.heroAlt || project.coverAlt || `${project.title} showcase`}
              priority
              wrapperClassName="aspect-video w-full rounded-3xl border border-[#E8E5E2] overflow-hidden shadow-lg bg-[#0B0B0F]"
            />
            {isPromotionalCover && (
              <figcaption className="text-xs text-[#6B7280] text-center">
                Illustrative product showcase visual. Contact us to walk through the live application or staging environment.
              </figcaption>
            )}
          </figure>
        )}

        {project.fullDescription && (
          <Block title="Overview">
            <p className="text-base text-[#374151] leading-relaxed whitespace-pre-line">
              {project.fullDescription}
            </p>
          </Block>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {!!project.problem?.length && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8E5E2] space-y-3">
              <h2 className="text-xl font-bold text-[#0B0B0F]">The Business Problem</h2>
              <div className="text-sm text-[#4B5563] leading-relaxed">
                <RichText value={project.problem} />
              </div>
            </div>
          )}

          {!!project.solution?.length && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8E5E2] space-y-3">
              <h2 className="text-xl font-bold text-[#0B0B0F]">What KASH Built</h2>
              <div className="text-sm text-[#4B5563] leading-relaxed">
                <RichText value={project.solution} />
              </div>
            </div>
          )}
        </div>

        {!!project.features?.length && (
          <Block title="Main Implemented Features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 p-4 rounded-2xl bg-white border border-[#E8E5E2] text-sm text-[#0B0B0F]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {!!project.architecture?.length && (
          <Block title="System Structure">
            <div className="p-6 rounded-3xl bg-white border border-[#E8E5E2] text-sm text-[#4B5563] leading-relaxed">
              <RichText value={project.architecture} />
            </div>
          </Block>
        )}

        {!!project.technologies?.length && (
          <Block title="Technologies Used">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-white border border-[#E8E5E2] px-3.5 py-1.5 font-mono text-xs font-medium text-[#0B0B0F]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {!!project.desktopScreenshots?.length && (
          <Block title="Desktop Screenshots">
            <div className="grid gap-6 sm:grid-cols-2">
              {project.desktopScreenshots.map((shot, i) => (
                <figure key={i} className="space-y-2">
                  <SafeImage
                    src={safeImageSrc(shot.url)}
                    alt={shot.alt || `${project.title} desktop view ${i + 1}`}
                    wrapperClassName="aspect-video w-full rounded-2xl border border-[#E8E5E2] overflow-hidden bg-white"
                  />
                  {shot.caption && (
                    <figcaption className="text-xs text-[#4B5563]">{shot.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Block>
        )}

        {!!project.mobileScreenshots?.length && (
          <Block title="Mobile Screenshots">
            <div className="grid gap-6 grid-cols-2 sm:grid-cols-3">
              {project.mobileScreenshots.map((shot, i) => (
                <figure key={i} className="space-y-2">
                  <SafeImage
                    src={safeImageSrc(shot.url)}
                    alt={shot.alt || `${project.title} mobile view ${i + 1}`}
                    wrapperClassName="aspect-[9/16] w-full rounded-2xl border border-[#E8E5E2] overflow-hidden bg-white"
                  />
                  {shot.caption && (
                    <figcaption className="text-xs text-[#4B5563]">{shot.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Block>
        )}

        {!!project.gallery?.length && (
          <Block title="Project Gallery">
            <ul className="grid gap-4 sm:grid-cols-2">
              {project.gallery.map((g, i) => (
                <li key={i}>
                  <SafeImage
                    src={safeImageSrc(g)}
                    alt={`${project.title} image ${i + 1}`}
                    wrapperClassName="aspect-video w-full rounded-2xl border border-[#E8E5E2] overflow-hidden bg-white"
                  />
                </li>
              ))}
            </ul>
          </Block>
        )}

        {!!relatedServices?.length && (
          <Block title="Related Services">
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E8E5E2] text-xs font-bold text-[#0B0B0F] hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors"
                >
                  <span>{svc.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF5A00]" />
                </Link>
              ))}
            </div>
          </Block>
        )}

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#0B0B0F] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">
              Need something similar for your business?
            </h2>
            <p className="text-sm text-stone-300 max-w-xl">
              Tell us about your team&apos;s workflow and we will share a practical plan, timeline and estimate.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-xs font-bold hover:brightness-110 transition-all shrink-0"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </article>
  );
}
