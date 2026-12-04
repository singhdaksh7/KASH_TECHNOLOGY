import { CaseStudy } from "@/types/case-study";

export interface ExtendedCaseStudy extends CaseStudy {
  subtitle: string;
  status: "REAL PROJECT" | "STAGING" | "IN DEVELOPMENT" | "PROTOTYPE" | "CONCEPT";
  statusNote: string;
  coverImage: string;
  coverAlt: string;
  isPromotionalCover?: boolean;
  externalUrl?: string;
}

export const CASE_STUDIES: Record<string, ExtendedCaseStudy> = {
  fuelops: {
    slug: "fuelops",
    title: "FuelOps",
    subtitle: "Fuel Station Management Software",
    category: "ERP / Operations",
    status: "STAGING",
    statusNote:
      "Active staging deployment running on dedicated web, API and PostgreSQL containers. Promotional cover artwork is illustrative; live workflows are reviewed directly in staging.",
    coverImage: "/images/projects/fuelops-cover.webp",
    coverAlt: "FuelOps fuel station management dashboard and mobile shift preview",
    isPromotionalCover: true,
    description:
      "Manage daily fuel sales, nozzle readings, stock, staff shifts and settlements from one system.",
    problem: [
      "Fuel station staff often track opening and closing nozzle meter readings in paper registers, leading to calculation errors at shift handoff.",
      "Credit sales, UPI/card collections and cash deposits are reconciled across separate notebooks and spreadsheets.",
      "Owners lack a single view of daily petrol and diesel stock movement alongside shift-wise variance.",
    ],
    solution: [
      "Built a dedicated web dashboard and backend API structured around real petrol pump shift workflows.",
      "Added structured nozzle meter entry, cash/UPI/credit collection logging and automatic shift variance summaries.",
      "Centralized fuel stock logs, credit customer ledgers and daily settlement records in PostgreSQL.",
    ],
    features: [
      { title: "Nozzle Meter Readings", description: "Record opening and closing meter readings per shift and calculate dispensed fuel volume automatically." },
      { title: "Shift Settlements", description: "Compare total fuel sales against cash, UPI, card and credit entries to highlight shortages or excess." },
      { title: "Stock & Tank Logs", description: "Track daily petrol and diesel inventory levels alongside incoming deliveries." },
      { title: "Credit Customer Ledger", description: "Keep track of fleet and regular credit customers, fuel slips and pending balances." },
      { title: "Role-Based Access", description: "Separate views for pump managers, shift supervisors and station owners." },
      { title: "Daily Summary Reports", description: "Review clean shift and day-end settlement summaries without manual spreadsheet formulas." },
    ],
    architecture: [
      { label: "Web Interface", description: "Next.js dashboard designed for desktop and mobile browsers." },
      { label: "Backend API", description: "Node.js API handling shift records, calculations and access permissions." },
      { label: "Database & Cache", description: "PostgreSQL for ledger and shift data with Redis support." },
      { label: "Deployment", description: "Containerized Docker stack with reverse proxy and HTTPS." },
    ],
    security: [
      "Role-based permissions separating shift staff from owner-level adjustments",
      "Server-side validation on meter readings and settlement entries",
      "Encrypted HTTPS traffic and containerized database isolation",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker", "Nginx"],
    decisions: [
      { title: "Shift-First Data Model", description: "Modeled every reading and payment around individual shifts so owners can audit discrepancies cleanly." },
      { title: "Separate Web and API Services", description: "Kept the API independent so future mobile apps or multi-station views can connect cleanly." },
    ],
  },
  schoolsync: {
    slug: "schoolsync",
    title: "SchoolSync",
    subtitle: "School Management Software",
    category: "ERP / SaaS",
    status: "PROTOTYPE",
    statusNote:
      "Functional multi-tenant software prototype demonstrating school administration, teacher and parent workflows. Promotional artwork is illustrative.",
    coverImage: "/images/projects/schoolsync-cover.webp",
    coverAlt: "SchoolSync school management web and mobile preview",
    isPromotionalCover: true,
    description:
      "A simpler way for schools to manage student records, admissions, attendance, fees and everyday administration.",
    problem: [
      "Student records, admissions and fee receipts are often scattered across paper files and separate spreadsheets.",
      "Teachers spend unnecessary time recording attendance and sharing homework updates manually.",
      "Parents rarely have one clear place to check attendance, schedules and fee status.",
    ],
    solution: [
      "Designed a multi-tenant school platform where each school's data stays cleanly separated.",
      "Created tailored dashboards for school administrators, teachers and parents instead of crowding every tool onto one screen.",
      "Built attendance, class timetable, student profile and fee tracking modules backed by PostgreSQL and Prisma.",
    ],
    features: [
      { title: "Student Records & Admissions", description: "Keep student profiles, class assignments and guardian details organized in one directory." },
      { title: "Daily Attendance", description: "Simple class-wise attendance marking with clear history for staff and parents." },
      { title: "Fee Tracking", description: "Structured fee schedules, payment records and balance summaries." },
      { title: "Timetables & Homework", description: "Class schedules and homework updates organized by grade and section." },
      { title: "Dedicated Portals", description: "Focused views for school admins, teachers and parents." },
      { title: "Multi-School Separation", description: "Tenant-aware database queries keeping each school's records isolated." },
    ],
    architecture: [
      { label: "Role Workspaces", description: "Next.js interfaces for administrators, teachers and guardians." },
      { label: "Tenant-Aware API", description: "School-scoped queries enforcing data boundaries on every request." },
      { label: "Relational Database", description: "PostgreSQL and Prisma schema modeling students, classes, fees and guardians." },
    ],
    security: [
      "School-level tenant checks on protected API routes",
      "Role-based permissions for staff, teachers and guardians",
      "Guardian access scoped strictly to linked student profiles",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "REST APIs"],
    decisions: [
      { title: "Separate Role Views", description: "Built distinct interfaces for admins, teachers and parents so each person only sees what they need." },
      { title: "Mobile-Ready APIs", description: "Structured backend endpoints so mobile apps can reuse the same data layer." },
    ],
  },
  taxisegrator: {
    slug: "taxisegrator",
    title: "TaxiSegrator",
    subtitle: "B2B Taxi Marketplace",
    category: "Mobile App & Marketplace",
    status: "IN DEVELOPMENT",
    statusNote:
      "Active development: foundation, driver/agent onboarding, document verification, vehicle management and membership tiers are built. Live booking dispatch and trip execution are planned for upcoming phases.",
    coverImage: "/images/projects/taxisegrator-cover.webp",
    coverAlt: "TaxiSegrator mobile marketplace showcase for agents and drivers",
    isPromotionalCover: true,
    description:
      "A B2B taxi marketplace connecting travel agents and verified taxi operators in one organized mobile and admin platform.",
    problem: [
      "Travel agents and drivers coordinate most outstation rides across noisy WhatsApp groups and phone calls.",
      "Verifying driver documents, vehicle permits and active operators takes manual effort and creates trust gaps.",
      "Operators need one reliable place to manage driver onboarding, vehicle profiles and membership access.",
    ],
    solution: [
      "Built a NestJS modular backend, Next.js admin console and Expo React Native mobile app sharing one design system.",
      "Implemented driver and travel agent onboarding, KYC/document review workflows, vehicle listings and membership management.",
      "Structured the platform cleanly in phases so booking dispatch and driver confirmation can build on verified accounts.",
    ],
    features: [
      { title: "Driver & Agent Onboarding", description: "Role-based mobile registration flows tailored for travel agents and taxi drivers." },
      { title: "Document & Vehicle Verification", description: "Admin review console to verify driver licenses, permits and vehicle details." },
      { title: "Fleet & Vehicle Profiles", description: "Structured vehicle categories (Hatchback, Sedan, SUV, Tempo Traveller) linked to verified operators." },
      { title: "Membership Management", description: "Subscription and membership tracking built into the admin console." },
      { title: "Admin BFF Console", description: "Next.js admin dashboard with secure httpOnly cookie authentication." },
      { title: "Shared Mobile & Web UI Tokens", description: "Consistent formatting and design components shared across apps." },
    ],
    architecture: [
      { label: "Mobile App", description: "Expo / React Native application supporting driver and agent roles." },
      { label: "Admin Console", description: "Next.js 16 console for verification, fleet oversight and memberships." },
      { label: "Modular API", description: "NestJS 11 REST API with OpenAPI documentation." },
      { label: "Database", description: "PostgreSQL with Prisma migrations and PostGIS location support." },
    ],
    security: [
      "httpOnly cookie authentication for admin sessions",
      "Strict verification review gates before driver accounts become active",
      "Role-based boundaries between drivers, travel agents and platform admins",
    ],
    technologies: ["Expo", "React Native", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "PostGIS", "Prisma"],
    decisions: [
      { title: "Verification Before Dispatch", description: "Completed onboarding, document verification and vehicle records first so marketplace bookings start on trusted accounts." },
      { title: "Shared Monorepo Structure", description: "Used shared TypeScript packages so currency formatting and UI rules stay consistent across mobile and admin." },
    ],
  },
  digitalclik: {
    slug: "digitalclik",
    title: "DigitalClik CRM & ERP",
    subtitle: "Agency CRM & Operations Platform",
    category: "CRM / ERP",
    status: "STAGING",
    statusNote:
      "Multi-tenant agency CRM and operations platform in active staging with real PostgreSQL, Redis/BullMQ worker and S3 storage.",
    coverImage: "/images/projects/digitalclik-cover.webp",
    coverAlt: "DigitalClik CRM and ERP unified agency management dashboard",
    isPromotionalCover: true,
    description:
      "A multi-tenant agency management platform bringing clients, packages, team tasks, social posting verification, website projects, invoicing, payments, expenses and a client portal into one workspace.",
    problem: [
      "Digital agencies often split client records, task lists, social content calendars, invoices and expense sheets across five different tools.",
      "Founders struggle to track pending payments, team workload and monthly deliverables in one view.",
      "Clients frequently ask for status updates because they have no dedicated place to view their projects and invoices.",
    ],
    solution: [
      "Built a multi-tenant web platform with NestJS, Prisma, PostgreSQL, BullMQ background workers and Next.js.",
      "Unified client onboarding, service packages, team task boards, social content posting checks and website project milestones.",
      "Added invoicing, payment records, expense tracking, a founder ledger and a dedicated client portal.",
    ],
    features: [
      { title: "Client & Package Management", description: "Track active clients, retainer packages, renewal dates and account contacts." },
      { title: "Team Tasks & Social Verification", description: "Assign daily deliverables and verify scheduled social media posts." },
      { title: "Website Project Tracker", description: "Monitor design, development and launch milestones for web projects." },
      { title: "Invoicing, Payments & Expenses", description: "Generate invoices, log incoming payments and track company expenses." },
      { title: "Founder Ledger", description: "Clear overview of collections, expenses and net account movement." },
      { title: "Client Portal", description: "Give clients a clean view of their active deliverables and billing records." },
    ],
    architecture: [
      { label: "Frontend Web App", description: "Next.js App Router interface with first-party API cookie proxying." },
      { label: "Backend API", description: "NestJS REST API with Swagger documentation and Prisma ORM." },
      { label: "Background Worker", description: "BullMQ worker handling scheduled reminders and background tasks." },
      { label: "Database & Storage", description: "PostgreSQL database and S3-compatible object storage." },
    ],
    security: [
      "First-party session cookies proxied through Next.js",
      "Tenant isolation across agency workspaces",
      "Role-based permissions separating staff, founders and external clients",
    ],
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Docker"],
    decisions: [
      { title: "First-Party Cookie Proxy", description: "Proxied API calls through the web layer to simplify authentication security and avoid cross-domain cookie issues." },
      { title: "Dedicated Worker Process", description: "Isolated scheduled reminders into a BullMQ worker so background jobs never slow down interactive pages." },
    ],
  },
  "mapango-pizza": {
    slug: "mapango-pizza",
    title: "Mapango Pizza",
    subtitle: "Ordering, Kitchen & Delivery Platform",
    category: "Mobile Apps & Food Delivery",
    status: "IN DEVELOPMENT",
    statusNote:
      "Active integration builds (Customer Android AAB/APK and Rider APK compiled for testing). Promotional cover artwork is illustrative.",
    coverImage: "/images/projects/mapango-cover.webp",
    coverAlt: "Mapango Pizza customer ordering app, rider dispatch and kitchen screen preview",
    isPromotionalCover: true,
    description:
      "An end-to-end restaurant ordering, kitchen order management and rider delivery platform built for direct online orders.",
    problem: [
      "Local restaurants lose significant margin to third-party aggregator commissions and lack direct customer relationships.",
      "Phone and manual WhatsApp orders create mistakes between the counter, kitchen and delivery riders.",
      "Customers want simple menu browsing, table QR ordering and clear delivery progress updates.",
    ],
    solution: [
      "Built a dedicated customer mobile app, a companion rider delivery app and backend order coordination workflows.",
      "Added menu browsing, cart checkout, QR table ordering support and live order status transitions from kitchen to doorstep.",
      "Integrated Firebase push notifications so customers and riders receive timely updates.",
    ],
    features: [
      { title: "Customer Ordering App", description: "Browse pizzas, customize items, manage cart and place direct orders from mobile." },
      { title: "Rider Delivery App", description: "Dedicated mobile app for delivery riders to accept assignments and update drop-off status." },
      { title: "Kitchen Order Flow", description: "Structured order queues helping kitchen staff track preparation and pickup handoffs." },
      { title: "Table QR Support", description: "Dine-in table QR codes for quick menu access and ordering." },
      { title: "Push Notifications", description: "Order confirmation and delivery status alerts powered by Firebase." },
    ],
    architecture: [
      { label: "Customer & Rider Apps", description: "Mobile builds packaged for Android testing and store distribution." },
      { label: "Order & Dispatch API", description: "Centralized backend coordinating menu items, orders and rider statuses." },
      { label: "Notifications", description: "Firebase Cloud Messaging for customer and rider updates." },
    ],
    security: [
      "Role-separated authentication for customers, kitchen staff and riders",
      "Server-side price and cart total verification on order creation",
    ],
    technologies: ["React Native", "Android (APK/AAB)", "Node.js", "PostgreSQL", "Firebase", "REST APIs"],
    decisions: [
      { title: "Separate Rider & Customer Apps", description: "Built focused apps for each role so riders have a fast, uncluttered delivery interface." },
      { title: "Direct Ordering Ownership", description: "Designed the ordering flow so the restaurant owns its customer list and avoids heavy marketplace fees." },
    ],
  },
  "contractor-erp": {
    slug: "contractor-erp",
    title: "Contractor ERP",
    subtitle: "Site Operations, Inventory & Billing Software",
    category: "ERP / Construction",
    status: "STAGING",
    statusNote:
      "Broadly implemented and tested internally across unit, integration and Playwright E2E suites; external live email/WhatsApp/AI integrations are configured per deployment.",
    coverImage: "/images/projects/contractor-erp-cover.webp",
    coverAlt: "Contractor ERP multi-site operations, inventory and billing software preview",
    isPromotionalCover: true,
    description:
      "Multi-site construction and contractor ERP covering project sites, expense approvals, double-entry finance with GST/TDS, procurement, inventory, labour, payroll, BOQ and client billing.",
    problem: [
      "Civil contractors managing multiple active sites struggle to track site-level expenses, material stock and subcontractor bills accurately.",
      "Approvals happen over informal messages, making monthly reconciliation and GST/TDS accounting slow and error-prone.",
      "Site supervisors need a simple mobile-friendly hub to log daily progress and expenses even with patchy connectivity.",
    ],
    solution: [
      "Built a comprehensive Next.js and PostgreSQL ERP covering projects/sites, expense approval chains, procurement and material inventory.",
      "Implemented double-entry accounting supporting GST, TDS, bank reconciliation and period close workflows.",
      "Added labour/HR payroll, subcontractor tracking, BOQ forecasting, a client billing portal and a mobile-friendly site hub.",
    ],
    features: [
      { title: "Multi-Site Project Tracking", description: "Monitor active construction sites, milestones, documents and daily site logs." },
      { title: "Expense Approval Workflows", description: "Structured submission and manager review before site expenses post to accounts." },
      { title: "Double-Entry Finance (GST/TDS)", description: "Accurate ledger postings, GST/TDS tracking, reconciliation and period closing." },
      { title: "Procurement & Inventory", description: "Track purchase orders, vendor deliveries and material stock across sites." },
      { title: "Labour, Payroll & Subcontractors", description: "Attendance, payroll calculation and subcontractor work measurements." },
      { title: "BOQ, Billing & Client Portal", description: "Bill of quantities forecasting, client invoicing and a dedicated client view." },
    ],
    architecture: [
      { label: "Web & Site Hub", description: "Next.js App Router application with dedicated staff, site and client login portals." },
      { label: "Database & Caching", description: "PostgreSQL with Prisma ORM, Redis and S3-compatible document storage." },
      { label: "Automated Testing", description: "Vitest integration tests and Playwright desktop/mobile end-to-end tests." },
    ],
    security: [
      "Separate authentication paths for office staff, site supervisors and clients",
      "Approval controls on financial expenses and period closing",
      "Automated E2E and integration test coverage across core modules",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker", "Vitest", "Playwright"],
    decisions: [
      { title: "Double-Entry Ledger Core", description: "Used proper double-entry accounting instead of simple totals so balances and tax reports stay auditable." },
      { title: "Dedicated Site Hub", description: "Designed a simplified mobile interface specifically for site supervisors logging daily work." },
    ],
  },
  "dr-ratna-saxena-ivf": {
    slug: "dr-ratna-saxena-ivf",
    title: "Dr. Ratna Saxena IVF",
    subtitle: "Fertility Clinic Website",
    category: "Healthcare Website",
    status: "REAL PROJECT",
    statusNote:
      "Live production website serving patients in Meerut and surrounding areas.",
    coverImage: "/images/projects/ratna-ivf-cover.webp",
    coverAlt: "Live homepage screenshot of Dr. Ratna Saxena IVF & Infertility Center website",
    isPromotionalCover: false,
    externalUrl: "https://drratnasaxenaivf.com",
    description:
      "A calm, clear healthcare website for Dr. Ratna Saxena IVF & Infertility Center in Meerut, helping patients review treatments, doctor qualifications and book consultations easily.",
    problem: [
      "Patients searching for fertility care need clear, reassuring information about treatments, clinic timings and the doctor's credentials.",
      "Many local clinic sites are cluttered, slow on mobile phones and make it hard to call or find clinic directions.",
    ],
    solution: [
      "Designed and launched a clean, warm website tailored to fertility patients browsing on mobile and desktop.",
      "Presented Dr. Ratna Singh Saxena's credentials, treatment guides, clinic address and consultation hours clearly.",
      "Added direct click-to-call and consultation inquiry buttons so patients can reach the clinic without friction.",
    ],
    features: [
      { title: "Clear Treatment Guides", description: "Easy-to-read explanations of IVF and fertility care services." },
      { title: "Doctor Profile & Credentials", description: "Prominent presentation of medical qualifications and clinic experience." },
      { title: "Direct Call & Consultation Actions", description: "One-tap phone calling and straightforward appointment inquiry forms." },
      { title: "Local Search Readiness", description: "Clean headings, clinic address details and mobile-friendly structure for local discovery." },
    ],
    architecture: [
      { label: "Frontend", description: "Fast responsive web application optimized for mobile visitors." },
      { label: "Contact Flows", description: "Direct telephone links, map directions and inquiry forms." },
    ],
    security: [
      "HTTPS encryption across all pages",
      "Simple, privacy-conscious inquiry handling",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
    decisions: [
      { title: "Calm, Readable Healthcare Design", description: "Used generous spacing, clear serif headings and soft colors so visitors feel comfortable rather than overwhelmed." },
      { title: "Mobile-First Consultation Access", description: "Placed call and booking actions front and center for patients searching from their phones." },
    ],
  },
  "manufacturing-erp": {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    subtitle: "Production, Inventory & Dispatch Software",
    category: "ERP / Manufacturing",
    status: "CONCEPT",
    statusNote:
      "Reference architecture and UI concept demonstrating how KASH Technology structures custom factory production, stock and dispatch software.",
    coverImage: "/images/projects/manufacturing-erp-cover.webp",
    coverAlt: "Manufacturing ERP concept showing production batches, stock and dispatch tracking",
    isPromotionalCover: true,
    description:
      "A custom software blueprint for small and mid-sized manufacturers to track raw materials, work orders, production batches and customer dispatches in one system.",
    problem: [
      "Factories often track raw material purchases, shop-floor batches and finished goods dispatches in separate registers.",
      "Without linked inventory records, it is difficult to know real batch costs or spot low raw material levels early.",
    ],
    solution: [
      "Designed a modular ERP structure linking vendor purchase orders, raw material stock, production work orders and finished goods dispatch.",
      "Included clean role-based dashboards for storekeepers, production managers and business owners.",
    ],
    features: [
      { title: "Raw Material Inventory", description: "Track stock receipts, batch usage and low-stock reorder alerts." },
      { title: "Work Orders & Batches", description: "Follow production batches from raw material allocation through finished output." },
      { title: "Vendor & Purchase Records", description: "Manage supplier quotations, purchase orders and incoming bills." },
      { title: "Dispatch & Delivery Tracking", description: "Record outgoing shipments, invoices and customer order fulfillment." },
    ],
    architecture: [
      { label: "Web Workspace", description: "Next.js dashboard for factory floor, store and accounts teams." },
      { label: "Relational Ledger", description: "PostgreSQL schema connecting inventory movements to production batches." },
    ],
    security: [
      "Role-based permissions for storekeepers, production leads and accounts",
      "Audit history on stock adjustments and dispatches",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Docker"],
    decisions: [
      { title: "Modular Rollout", description: "Structured so a factory can start with raw material stock and dispatch first, then add full production costing." },
    ],
  },
  "crypto-launchpad": {
    slug: "crypto-launchpad",
    title: "Launchpad X",
    subtitle: "Token Creation & Presale Prototype",
    category: "Web3 / Software",
    status: "PROTOTYPE",
    statusNote:
      "Functional software prototype built and tested on Binance Smart Chain test environments. Promotional cover artwork is illustrative.",
    coverImage: "/images/projects/launchpad-cover.webp",
    coverAlt: "Launchpad X token deployment and presale web prototype",
    isPromotionalCover: true,
    description:
      "A web dashboard and smart-contract workflow prototype for creating standard BEP-20 tokens and configuring USDT presales on Binance Smart Chain.",
    problem: [
      "Configuring token supply, presale limits and refund rules directly in smart contracts is error-prone without guided validation.",
      "Participants need clear wallet network checks and transparent rules before contributing to a presale.",
    ],
    solution: [
      "Built a guided web interface with preflight parameter checks before wallet signing.",
      "Implemented Solidity token and USDT presale contracts with configurable min/max limits and contract-level refund handling.",
      "Added automated smart-contract tests covering allocation limits and failure paths.",
    ],
    features: [
      { title: "Guided Token Setup", description: "Configure standard BEP-20 parameters with upfront validation." },
      { title: "Presale Configuration", description: "Set soft caps, hard caps, pricing and timing rules clearly." },
      { title: "Contribution Limits", description: "Enforce minimum and maximum per-wallet contribution rules on-chain." },
      { title: "Refund Handling", description: "Allow contributors to reclaim funds through the contract if soft cap targets are not met." },
    ],
    architecture: [
      { label: "Creator & Buyer UI", description: "Next.js interface with wallet connection and network validation." },
      { label: "Smart Contracts", description: "Solidity contracts tested with automated unit suites." },
    ],
    security: [
      "Preflight validation before users sign transactions",
      "Contract-level contribution bounds and refund paths",
      "Automated test suite covering edge cases",
    ],
    technologies: ["Solidity", "Next.js", "TypeScript", "Ethers.js", "Binance Smart Chain", "Vitest"],
    decisions: [
      { title: "USDT-Denominated Presales", description: "Used USDT to keep contribution accounting straightforward and predictable." },
      { title: "Contract-Level Refunds", description: "Placed refund logic inside the contract itself so contributors do not rely on manual admin payouts." },
    ],
  },
  exora: {
    slug: "exora",
    title: "Exora",
    subtitle: "Digital Asset Exchange Prototype",
    category: "Fintech / Software",
    status: "PROTOTYPE",
    statusNote:
      "Software architecture prototype demonstrating double-entry ledger accounting, role separation and maker-checker admin controls.",
    coverImage: "/images/projects/exora-cover.webp",
    coverAlt: "Exora digital asset exchange interface prototype",
    isPromotionalCover: true,
    description:
      "A digital asset exchange prototype designed around strict financial record integrity, role-based access control and dual-approval admin workflows.",
    problem: [
      "Financial platforms cannot rely on simple balance updates without risking duplicate transactions or audit discrepancies.",
      "Sensitive administrative actions require clear separation between user permissions and operational oversight.",
    ],
    solution: [
      "Designed a double-entry ledger schema in PostgreSQL with idempotent transaction processing.",
      "Implemented maker-checker approval flows for sensitive administrative operations.",
      "Separated user and administrative API layers with role-based permissions.",
    ],
    features: [
      { title: "Double-Entry Ledger", description: "Every credit and debit balances cleanly for transparent financial auditing." },
      { title: "Maker-Checker Approvals", description: "Sensitive operational actions require review by a second authorized team member." },
      { title: "Idempotent Operations", description: "Prevents accidental double-processing when network requests retry." },
      { title: "Role Separation", description: "Clear boundaries between customer accounts and internal admin views." },
    ],
    architecture: [
      { label: "Web Interface", description: "Next.js frontend separating customer and admin experiences." },
      { label: "Backend & Ledger", description: "Node.js API with PostgreSQL double-entry tables and Prisma." },
    ],
    security: [
      "Strong password hashing and token-based session handling",
      "Least-privilege role permissions and audit logging",
      "Idempotency keys on financial endpoints",
    ],
    technologies: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Docker", "REST APIs"],
    decisions: [
      { title: "Double-Entry Accounting", description: "Chose double-entry records over mutable balance columns so every movement stays traceable." },
      { title: "Dual Admin Approval", description: "Required maker-checker confirmation on high-risk actions to reduce operational risk." },
    ],
  },
};
