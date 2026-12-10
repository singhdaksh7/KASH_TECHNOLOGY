import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { STATUS_LABEL } from "@/components/home/v6/status";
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
  title = "Related work",
  description = "Projects we have built that show this service in practice.",
}: ServiceProjectsShowcaseProps) {
  const all = await getPortfolioProjects();
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const selected = slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => toPortfolioCard(p));

  if (selected.length === 0) return null;
  const [lead, ...rest] = selected;

  return (
    <section className="bg-[#0B0B0F] py-20 lg:py-28 text-[#FFF9F4]" aria-labelledby="related-work">
      <Container>
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <h2 id="related-work" className="v6-display lg:col-span-7 text-[clamp(2rem,4.4vw,3.8rem)]">{title}</h2>
          <p className="lg:col-span-5 text-base text-[#FFF9F4]/65 leading-relaxed">{description}</p>
        </div>
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10">
          <Link href={lead.href} prefetch={false} className="group lg:col-span-7 block">
            <div className="relative aspect-[16/10] overflow-hidden bg-black">
              <Image src={lead.image} alt={lead.coverAlt || lead.title} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-4 text-sm text-[#FFF9F4]/60">{lead.category} · {STATUS_LABEL[lead.statusType]}</p>
            <h3 className="v6-display mt-1 text-3xl sm:text-4xl group-hover:text-[#FF8A3D] transition-colors">{lead.title}</h3>
          </Link>
          <div className="lg:col-span-5 flex flex-col gap-8">
            {rest.map((p) => (
              <Link key={p.slug ?? p.title} href={p.href} prefetch={false} className="group grid grid-cols-5 gap-x-5 items-center">
                <div className="relative col-span-2 aspect-[4/3] overflow-hidden bg-black">
                  <Image src={p.image} alt={p.coverAlt || p.title} fill sizes="(min-width:1024px) 14vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                </div>
                <div className="col-span-3">
                  <p className="text-sm text-[#FFF9F4]/60">{STATUS_LABEL[p.statusType]}</p>
                  <h3 className="v6-display text-2xl group-hover:text-[#FF8A3D] transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
            <Link href="/portfolio" className="text-sm font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF8A3D] w-fit">See all projects</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
