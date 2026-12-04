export interface Project {
  slug?: string;
  title: string;
  subtitle?: string;
  category: string;
  tag: string;
  statusType: "REAL PROJECT" | "PROTOTYPE" | "IN DEVELOPMENT" | "STAGING" | "CONCEPT";
  description: string;
  image: string;
  coverAlt?: string;
  href: string;
}

/**
 * Approved portfolio entries used as static fallback and seed source.
 * Status labels are truthful and reflect current deployment state.
 */
export const APPROVED_PROJECTS: Project[] = [
  {
    slug: "fuelops",
    title: "FuelOps",
    subtitle: "Fuel Station Management Software",
    category: "ERP / Operations",
    tag: "ERP / CRM",
    statusType: "STAGING",
    description:
      "Manage daily fuel sales, nozzle readings, stock, staff shifts and settlements from one system.",
    image: "/images/projects/fuelops-cover.webp",
    coverAlt: "FuelOps — Fuel Station Management Software desktop and mobile preview",
    href: "/work/fuelops",
  },
  {
    slug: "schoolsync",
    title: "SchoolSync",
    subtitle: "School Management Software",
    category: "ERP / SaaS",
    tag: "ERP / CRM",
    statusType: "PROTOTYPE",
    description:
      "A simpler way for schools to manage student records, admissions, attendance, fees and everyday administration.",
    image: "/images/projects/schoolsync-cover.webp",
    coverAlt: "SchoolSync — School Management Software laptop and mobile preview",
    href: "/work/schoolsync",
  },
  {
    slug: "taxisegrator",
    title: "TaxiSegrator",
    subtitle: "B2B Taxi Marketplace",
    category: "Mobile App & Marketplace",
    tag: "Mobile Apps",
    statusType: "IN DEVELOPMENT",
    description:
      "A B2B taxi marketplace connecting travel agents and verified drivers, with onboarding, vehicle records and membership management.",
    image: "/images/projects/taxisegrator-cover.webp",
    coverAlt: "TaxiSegrator — B2B taxi marketplace mobile app showcase",
    href: "/work/taxisegrator",
  },
  {
    slug: "digitalclik",
    title: "DigitalClik",
    subtitle: "Agency CRM & Operations Platform",
    category: "CRM / ERP",
    tag: "ERP / CRM",
    statusType: "STAGING",
    description:
      "Multi-tenant agency platform combining clients, packages, team tasks, content calendars, invoicing, payments, expenses and a client portal.",
    image: "/images/projects/digitalclik-cover.webp",
    coverAlt: "DigitalClik CRM and ERP workspace preview",
    href: "/work/digitalclik",
  },
  {
    slug: "mapango-pizza",
    title: "Mapango Pizza",
    subtitle: "Ordering, Kitchen & Delivery Platform",
    category: "Mobile Apps & Food Delivery",
    tag: "Mobile Apps",
    statusType: "IN DEVELOPMENT",
    description:
      "Customer ordering app, rider delivery app and kitchen workflow system built for a local pizza brand.",
    image: "/images/projects/mapango-cover.webp",
    coverAlt: "Mapango Pizza mobile ordering, rider tracking and kitchen display preview",
    href: "/work/mapango-pizza",
  },
  {
    slug: "contractor-erp",
    title: "Contractor ERP",
    subtitle: "Site Operations, Inventory & Billing Software",
    category: "ERP / Construction",
    tag: "ERP / CRM",
    statusType: "STAGING",
    description:
      "Multi-site contractor management covering project sites, expense approvals, GST and TDS accounting, procurement, labour, BOQ and client billing.",
    image: "/images/projects/contractor-erp-cover.webp",
    coverAlt: "Contractor ERP desktop and tablet operations preview",
    href: "/work/contractor-erp",
  },
  {
    slug: "dr-ratna-saxena-ivf",
    title: "Dr. Ratna Saxena IVF",
    subtitle: "Fertility Clinic Website",
    category: "Healthcare Website",
    tag: "Websites",
    statusType: "REAL PROJECT",
    description:
      "Clean, reassuring healthcare website for an IVF and fertility clinic in Meerut with service guides and direct consultation inquiries.",
    image: "/images/projects/ratna-ivf-cover.webp",
    coverAlt: "Dr. Ratna Saxena IVF and Infertility Center live website screenshot",
    href: "/work/dr-ratna-saxena-ivf",
  },
  {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    subtitle: "Production, Inventory & Dispatch Software",
    category: "ERP / Manufacturing",
    tag: "ERP / CRM",
    statusType: "CONCEPT",
    description:
      "Production batch tracking, raw material stock, work orders and vendor dispatch planning for small and mid-sized factories.",
    image: "/images/projects/manufacturing-erp-cover.webp",
    coverAlt: "Manufacturing ERP production and dispatch dashboard concept",
    href: "/work/manufacturing-erp",
  },
  {
    slug: "crypto-launchpad",
    title: "Launchpad X",
    subtitle: "Token Creation & Presale Prototype",
    category: "Web3 / Software",
    tag: "Software / SaaS",
    statusType: "PROTOTYPE",
    description:
      "Web interface and smart-contract workflow prototype for creating BEP-20 tokens and running USDT presales on Binance Smart Chain.",
    image: "/images/projects/launchpad-cover.webp",
    coverAlt: "Launchpad X web platform prototype preview",
    href: "/work/crypto-launchpad",
  },
  {
    slug: "exora",
    title: "Exora",
    subtitle: "Digital Asset Exchange Prototype",
    category: "Fintech / Software",
    tag: "Software / SaaS",
    statusType: "PROTOTYPE",
    description:
      "Digital asset exchange prototype focused on role-based admin controls, double-entry ledger design and maker-checker approvals.",
    image: "/images/projects/exora-cover.webp",
    coverAlt: "Exora digital asset exchange interface preview",
    href: "/work/exora",
  },
];
