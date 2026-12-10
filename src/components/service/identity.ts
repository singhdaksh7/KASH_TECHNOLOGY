/**
 * Visual identity for each service page, inside the shared KASH system.
 * tone: ivory (light), ink (dark) or orange (brand block). Images are real project covers or the stack art.
 */
export type ServiceTone = "ivory" | "ink" | "orange";

export interface ServiceIdentity {
  tone: ServiceTone;
  image?: string;
  imageAlt?: string;
  /** Portfolio slugs that genuinely show this service. */
  projects: readonly string[];
}

export const SERVICE_IDENTITY: Record<string, ServiceIdentity> = {
  "website-development": { tone: "ivory", image: "/images/projects/icds-cover.webp", imageAlt: "ICDS Learning Platform", projects: ["dr-tanu-raghav", "nims-medical-portal", "icds-learning-platform", "dr-ratna-saxena-ivf"] },
  "ecommerce-development": { tone: "ink", image: "/images/projects/greenkart-cover.webp", imageAlt: "Green Cart Plants online store", projects: ["greenkart-plants", "mapango-pizza"] },
  "mobile-app-development": { tone: "orange", image: "/images/projects/taxisegrator-cover.webp", imageAlt: "TaxiSegrator mobile app", projects: ["taxisegrator", "mapango-pizza"] },
  "custom-software-development": { tone: "ink", image: "/images/projects/schoolsync-cover.webp", imageAlt: "SchoolSync school management software", projects: ["schoolsync", "fuelops", "contractor-erp"] },
  "erp-development": { tone: "ivory", image: "/images/projects/fuelops-cover.webp", imageAlt: "FuelOps fuel station operations software", projects: ["fuelops", "contractor-erp", "manufacturing-erp", "schoolsync"] },
  "crm-development": { tone: "ink", image: "/images/projects/digitalclik-cms-cover.webp", imageAlt: "DigitalClik CMS", projects: ["digitalclik", "digitalclik-cms"] },
  "saas-development": { tone: "ink", image: "/images/projects/restroclik-cover.webp", imageAlt: "RestroClik restaurant software", projects: ["restroclik", "schoolsync", "fuelops"] },
  "api-integration": { tone: "ivory", image: "/images/projects/exora-cover.webp", imageAlt: "Exora trading platform", projects: ["exora", "crypto-launchpad"] },
  "ai-automation": { tone: "ink", image: "/images/technology-stack/04-adaptive-ai.webp", imageAlt: "Adaptive AI scene from the KASH technology stack", projects: [] },
  "business-automation": { tone: "orange", image: "/images/technology-stack/03-custom-workflows.webp", imageAlt: "Custom workflow scene from the KASH technology stack", projects: ["schoolsync", "fuelops"] },
  "digital-marketing": { tone: "orange", image: "/images/projects/digitalclik-cover.webp", imageAlt: "DigitalClik platform", projects: ["digitalclik"] },
  "seo-services": { tone: "ivory", image: "/images/projects/dr-tanu-raghav-cover.webp", imageAlt: "Dr. Tanu Raghav clinic website", projects: ["dr-tanu-raghav", "icds-learning-platform"] },
  "performance-marketing": { tone: "ink", projects: ["digitalclik"] },
  "lead-generation": { tone: "ink", projects: ["dr-tanu-raghav", "dr-ratna-saxena-ivf"] },
  "social-media-management": { tone: "orange", projects: [] },
  "content-creation": { tone: "ivory", projects: [] },
  "branding": { tone: "orange", projects: [] },
  "video-editing": { tone: "ink", projects: [] },
  "solutions": { tone: "ivory", projects: [] },
};

export function identityFor(pathname: string | null | undefined): ServiceIdentity | undefined {
  const slug = (pathname ?? "").split("/").filter(Boolean)[0];
  return slug ? SERVICE_IDENTITY[slug] : undefined;
}

const PROPER = /\b(ai|seo|erp|crm|saas|api|ui|ux|gst|ncr|up|sms|roi|baghpat|baraut|meerut|ghaziabad|noida|greater|delhi|western|uttar|pradesh|india|google|meta|whatsapp|wordpress|shopify|kash|next\.js|react|figma|instagram|youtube|linkedin|facebook)\b/gi;
const SPECIAL: Record<string, string> = { ai: "AI", seo: "SEO", erp: "ERP", crm: "CRM", saas: "SaaS", api: "API", ui: "UI", ux: "UX", gst: "GST", ncr: "NCR", up: "UP", sms: "SMS", roi: "ROI", whatsapp: "WhatsApp", wordpress: "WordPress", "next.js": "Next.js", kash: "KASH", youtube: "YouTube", linkedin: "LinkedIn" };
const cap = (w: string) => SPECIAL[w.toLowerCase()] ?? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
/** The old badges are shouted in capitals; show them as normal sentences. */
export function sentenceCase(s: string): string {
  const lower = s.toLowerCase().replace(PROPER, (m) => cap(m));
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
