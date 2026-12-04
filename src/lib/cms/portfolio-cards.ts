import type { Project } from "@/data/approved-projects";
import type { ProjectDocument } from "./types";

const tagFor = (category: string) =>
  /mobile|app\b|marketplace|delivery/i.test(category)
    ? "Mobile Apps"
    : /web|site|commerce|portal|clinic/i.test(category)
    ? "Websites"
    : /erp|crm|operations|fuel|school|contractor|manufacturing/i.test(category)
    ? "ERP / CRM"
    : "Software / SaaS";

/** Canonical project -> portfolio card shape. */
export function toPortfolioCard(p: ProjectDocument): Project {
  return {
    title: p.title,
    category: p.category || "Project",
    tag: tagFor(p.category),
    statusType: p.projectStatus,
    description: p.description,
    image: p.thumbnail || p.hero || "/images/projects/fuelops-cover.webp",
    coverAlt: p.coverAlt || `${p.title} — ${p.category}`,
    href: p.internalHref || `/work/${p.slug}`,
  };
}
