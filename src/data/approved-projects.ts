export interface Project {
  slug?: string;
  title: string;
  subtitle?: string;
  category: string;
  industry?: string;
  tag: string;
  statusType: "REAL PROJECT" | "PROTOTYPE" | "IN DEVELOPMENT" | "STAGING" | "CONCEPT";
  description: string;
  image: string;
  coverAlt?: string;
  href: string;
  featuredOnHomepage?: boolean;
  featuredOrder?: number;
  isOwnProduct?: boolean;
  ownershipLabel?: string;
  pricingLabel?: string;
  freeTrialLabel?: string;
  externalUrl?: string;
}

/**
 * Approved portfolio entries used as static fallback and idempotent CMS sync source.
 * Prioritizes KASH proprietary SaaS products and real launched client platforms; every status label is truthful.
 */
export const APPROVED_PROJECTS: Project[] = [
  {
    slug: "restroclik",
    title: "RestroClik",
    subtitle: "SaaS / Restaurant POS / Billing Software",
    category: "SaaS / Restaurant POS",
    industry: "Restaurants, Cafés & Food Businesses",
    tag: "Software / SaaS",
    statusType: "REAL PROJECT",
    description:
      "Affordable multi-tenant restaurant billing and POS software by KASH Technology built for restaurants, cafés, pizza outlets and bakeries — from ₹2,499/year with a 7-day free trial.",
    image: "/images/projects/restroclik-cover.webp",
    coverAlt: "RestroClik restaurant billing and POS software on desktop, tablet POS, mobile PWA and thermal receipt printer",
    href: "/work/restroclik",
    featuredOnHomepage: true,
    featuredOrder: 1,
    isOwnProduct: true,
    ownershipLabel: "KASH Technology Proprietary SaaS",
    pricingLabel: "From ₹2,499 / year",
    freeTrialLabel: "7-day free trial",
    externalUrl: "https://restroclik.in",
  },
  {
    slug: "icds-learning-platform",
    title: "ICDS Learning Platform",
    subtitle: "Institute of Cosmetology & Dental Sciences",
    category: "EdTech / LMS",
    industry: "Medical & Clinical Education",
    tag: "Websites",
    statusType: "REAL PROJECT",
    description:
      "Launched online teaching and learning platform for the Institute of Cosmetology & Dental Sciences with video masterclasses, course enrollment and student dashboards.",
    image: "/images/projects/icds-cover.webp",
    coverAlt: "ICDS online teaching and learning platform desktop and mobile storefront",
    href: "/work/icds-learning-platform",
    featuredOnHomepage: true,
    featuredOrder: 2,
    externalUrl: "https://icds.drtanuraghav.in",
  },
  {
    slug: "aadya-vocational",
    title: "Aadya Vocational (Tushaqsa)",
    subtitle: "Handcrafted Home Decor E-commerce Store",
    category: "E-commerce",
    industry: "Handcrafted Home Decor & Lifestyle",
    tag: "Websites",
    statusType: "REAL PROJECT",
    description:
      "Custom e-commerce storefront for Aadya Vocational's Tushaqsa brand featuring curated home decor collections, product search, wishlist, cart and order tracking.",
    image: "/images/projects/aadya-vocational-cover.webp",
    coverAlt: "Aadya Vocational Tushaqsa e-commerce website on desktop and mobile",
    href: "/work/aadya-vocational",
    featuredOnHomepage: true,
    featuredOrder: 3,
    externalUrl: "https://aadyavocational.com",
  },
  {
    slug: "dr-tanu-raghav",
    title: "Dr. Tanu Raghav Clinic",
    subtitle: "Dantveda Dental, Hair & Skin Clinic Website",
    category: "Healthcare Website",
    industry: "Dental, Cosmetology & Healthcare",
    tag: "Websites",
    statusType: "REAL PROJECT",
    description:
      "Clinical website for Dr. Tanu Raghav (MDS Prosthodontist & Implantologist) showcasing dental, skin and hair treatments with direct appointment booking in Meerut.",
    image: "/images/projects/dr-tanu-raghav-cover.webp",
    coverAlt: "Dr. Tanu Raghav Dantveda clinic website on desktop and mobile",
    href: "/work/dr-tanu-raghav",
    featuredOnHomepage: true,
    featuredOrder: 4,
    externalUrl: "https://drtanuraghav.in",
  },
  {
    slug: "digitalclik",
    title: "DigitalClik CRM",
    subtitle: "Multi-Tenant Agency CRM & Operations",
    category: "Custom CRM & ERP",
    industry: "Digital Agencies & B2B Services",
    tag: "ERP / CRM",
    statusType: "REAL PROJECT",
    description:
      "Multi-tenant agency CRM combining client accounts, service packages, team tasks, social content calendars, invoicing, payments, expenses and a client portal.",
    image: "/images/projects/digitalclik-cover.webp",
    coverAlt: "DigitalClik CRM operations dashboard and workflow interface",
    href: "/work/digitalclik",
    featuredOnHomepage: true,
    featuredOrder: 5,
    externalUrl: "https://crm.digitalclik.in",
  },
  {
    slug: "fuelops",
    title: "FuelOps",
    subtitle: "Fuel Station Management Software",
    category: "ERP / Operations",
    industry: "Fuel Retail & Petrol Stations",
    tag: "ERP / CRM",
    statusType: "STAGING",
    description:
      "Manage daily fuel sales, nozzle readings, stock, staff shifts and settlements from one system.",
    image: "/images/projects/fuelops-cover.webp",
    coverAlt: "FuelOps fuel station management software desktop and mobile showcase",
    href: "/work/fuelops",
    featuredOnHomepage: true,
    featuredOrder: 6,
    isOwnProduct: true,
    ownershipLabel: "KASH Technology Own Product",
  },
  {
    slug: "schoolsync",
    title: "SchoolSync",
    subtitle: "School Management Software",
    category: "ERP / SaaS",
    industry: "Education & Schools",
    tag: "ERP / CRM",
    statusType: "PROTOTYPE",
    description:
      "A simpler way for schools to manage student records, admissions, attendance, fees and everyday administration.",
    image: "/images/projects/schoolsync-cover.webp",
    coverAlt: "SchoolSync school management software desktop and mobile showcase",
    href: "/work/schoolsync",
    featuredOnHomepage: false,
    featuredOrder: 7,
    isOwnProduct: true,
    ownershipLabel: "KASH Technology Own Product",
  },
  {
    slug: "greenkart-plants",
    title: "GreenKart Plants",
    subtitle: "Plant & Gardening E-commerce Store",
    category: "E-commerce",
    industry: "Horticulture & Gardening Retail",
    tag: "Websites",
    statusType: "STAGING",
    description:
      "Dedicated e-commerce platform for live plants, seeds, planters, fertilizers and gardening accessories with category browsing, coupons, cart and admin catalog tools.",
    image: "/images/projects/greenkart-cover.webp",
    coverAlt: "GreenKart Plants e-commerce storefront on desktop and mobile",
    href: "/work/greenkart-plants",
  },
  {
    slug: "nims-medical-portal",
    title: "NIMS / Central Council of Electropathy",
    subtitle: "Institutional Medical Council Portal & CMS",
    category: "Institutional Portal & CMS",
    industry: "Medical Education & Accreditation",
    tag: "Websites",
    statusType: "STAGING",
    description:
      "Bilingual institutional portal and CMS for the Central Council of Electropathy featuring multi-level navigation, circulars, downloadable PDF forms, media library and registration gateways.",
    image: "/images/projects/nims-portal-cover.webp",
    coverAlt: "NIMS Central Council of Electropathy institutional portal on desktop and mobile",
    href: "/work/nims-medical-portal",
  },
  {
    slug: "digitalclik-cms",
    title: "DigitalClik CMS",
    subtitle: "Database-Driven Agency Website & CMS",
    category: "Custom CMS & Web Platform",
    industry: "Digital Marketing & Agency Services",
    tag: "Websites",
    statusType: "STAGING",
    description:
      "Dynamic agency website and custom CMS built with React, Express and PostgreSQL featuring a rich-text editor, media library, lead inbox and role-based admin controls.",
    image: "/images/projects/digitalclik-cms-cover.webp",
    coverAlt: "DigitalClik CMS agency website on desktop and mobile",
    href: "/work/digitalclik-cms",
  },
  {
    slug: "dr-ratna-saxena-ivf",
    title: "Dr. Ratna Saxena IVF",
    subtitle: "Fertility Clinic Website",
    category: "Healthcare Website",
    industry: "Healthcare & Fertility Care",
    tag: "Websites",
    statusType: "REAL PROJECT",
    description:
      "Clean, reassuring healthcare website for an IVF and fertility clinic in Meerut with service guides and direct consultation inquiries.",
    image: "/images/projects/ratna-ivf-cover.webp",
    coverAlt: "Dr. Ratna Saxena IVF clinic website desktop and mobile preview",
    href: "/work/dr-ratna-saxena-ivf",
  },
  {
    slug: "taxisegrator",
    title: "TaxiSegrator",
    subtitle: "B2B Taxi Marketplace",
    category: "Mobile App & Admin",
    industry: "Travel & Fleet Logistics",
    tag: "Mobile Apps",
    statusType: "IN DEVELOPMENT",
    description:
      "A B2B taxi marketplace connecting travel agents and verified drivers, with onboarding, vehicle records and membership management.",
    image: "/images/projects/taxisegrator-cover.webp",
    coverAlt: "TaxiSegrator B2B taxi marketplace app and admin dashboard showcase",
    href: "/work/taxisegrator",
  },
  {
    slug: "mapango-pizza",
    title: "Mapango Pizza",
    subtitle: "Ordering, Kitchen & Delivery Platform",
    category: "Food Ordering & Delivery",
    industry: "Food & Restaurant Delivery",
    tag: "Mobile Apps",
    statusType: "IN DEVELOPMENT",
    description:
      "Customer ordering app, rider delivery app and kitchen workflow system built for a local pizza brand.",
    image: "/images/projects/mapango-cover.webp",
    coverAlt: "Mapango Pizza ordering, kitchen and delivery platform showcase",
    href: "/work/mapango-pizza",
  },
  {
    slug: "contractor-erp",
    title: "Contractor ERP",
    subtitle: "Site Operations, Inventory & Billing Software",
    category: "Construction ERP",
    industry: "Construction & Infrastructure",
    tag: "ERP / CRM",
    statusType: "STAGING",
    description:
      "Multi-site contractor management covering project sites, expense approvals, GST and TDS accounting, procurement, labour, BOQ and client billing.",
    image: "/images/projects/contractor-erp-cover.webp",
    coverAlt: "Contractor ERP project site management and billing showcase",
    href: "/work/contractor-erp",
  },
  {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    subtitle: "Production, Inventory & Dispatch Software",
    category: "Manufacturing ERP",
    industry: "Manufacturing & Industrial",
    tag: "ERP / CRM",
    statusType: "CONCEPT",
    description:
      "Production batch tracking, raw material stock, work orders and vendor dispatch planning for small and mid-sized factories.",
    image: "/images/projects/manufacturing-erp-cover.webp",
    coverAlt: "Manufacturing ERP production planning and inventory showcase",
    href: "/work/manufacturing-erp",
  },
  {
    slug: "crypto-launchpad",
    title: "Launchpad X",
    subtitle: "Token Creation & Presale Prototype",
    category: "Web3 / Fintech",
    industry: "Blockchain & Web3",
    tag: "Software / SaaS",
    statusType: "PROTOTYPE",
    description:
      "A web dashboard and smart-contract workflow prototype for creating standard BEP-20 tokens and configuring USDT presales on Binance Smart Chain.",
    image: "/images/projects/launchpad-cover.webp",
    coverAlt: "Launchpad X Web3 token dashboard prototype preview",
    href: "/work/crypto-launchpad",
  },
  {
    slug: "exora",
    title: "Exora",
    subtitle: "Digital Asset Exchange Prototype",
    category: "Fintech / Trading",
    industry: "Fintech & Digital Assets",
    tag: "Software / SaaS",
    statusType: "PROTOTYPE",
    description:
      "A digital asset exchange prototype designed around strict financial record integrity, role-based access control and dual-approval admin workflows.",
    image: "/images/projects/exora-cover.webp",
    coverAlt: "Exora digital asset exchange prototype preview",
    href: "/work/exora",
  },
];
