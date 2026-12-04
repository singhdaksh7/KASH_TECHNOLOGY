import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProjectStatusBadge } from "@/components/portfolio/ProjectStatusBadge";
import { getPortfolioProjects } from "@/lib/cms";
import { toPortfolioCard } from "@/lib/cms/portfolio-cards";

interface ServiceProjectsShowcaseProps {
  slugs: readonly string[];
  badge?: string;
  title?: string;
  description?: string;
}

/**
 * Single-source-of-truth project showcase for service pages.
 * Reads directly from published CMS PortfolioProject records so unpublished projects never appear.
 */
export async function ServiceProjectsShowcase({
  slugs,
  badge = "RELEVANT WORK",
  title = "Relevant Portfolio Projects",
  description = "Verified websites, applications and software platforms built by KASH Technology.",
}: ServiceProjectsShowcaseProps) {
  const all = await getPortfolioProjects();
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const selected = slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => toPortfolioCard(p));

  if (selected.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-[#FFF9F4] text-[#0B0B0F] border-b border-[#E8E5E2]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[11px] font-bold tracking-wider text-[#FF5A00] bg-[#FFF3E9] px-3 py-1 rounded-md uppercase">
              {badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0F]">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">{description}</p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A00] hover:text-[#e04f00] transition-colors shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          className={
            selected.length === 3
              ? "grid grid-cols-1 md:grid-cols-3 gap-7"
              : "grid grid-cols-1 md:grid-cols-2 gap-7"
          }
        >
          {selected.map((project) => (
            <Link
              key={project.slug || project.title}
              href={project.href}
              className="group bg-white rounded-2xl border border-[#E8E5E2] overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#FF5A00]/40 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0F]">
                <Image
                  src={project.image}
                  alt={project.coverAlt || `${project.title} — ${project.category}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#6B7280] bg-[#F3F4F6] px-2.5 py-0.5 rounded-md">
                      {project.category}
                    </span>
                    <ProjectStatusBadge status={project.statusType} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B0B0F] group-hover:text-[#FF5A00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E5E2] flex items-center justify-between text-xs font-bold text-[#0B0B0F]">
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4 text-[#FF5A00] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
