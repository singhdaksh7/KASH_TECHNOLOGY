import { CaseStudy } from "@/types/case-study";

export interface ExtendedCaseStudy extends CaseStudy {
  subtitle: string;
  industry?: string;
  status: "REAL PROJECT" | "STAGING" | "IN DEVELOPMENT" | "PROTOTYPE" | "CONCEPT";
  statusNote: string;
  coverImage: string;
  coverAlt: string;
  isPromotionalCover?: boolean;
  isOwnProduct?: boolean;
  ownershipLabel?: string;
  targetCustomers?: string;
  pricingLabel?: string;
  annualPriceInr?: number;
  freeTrialLabel?: string;
  trialUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  externalUrl?: string;
  desktopScreenshots?: Array<{ url: string; alt: string; caption?: string }>;
  mobileScreenshots?: Array<{ url: string; alt: string; caption?: string }>;
  relatedServices?: Array<{ label: string; href: string }>;
  process?: Array<{ title: string; description: string }>;
}

export const CASE_STUDIES: Record<string, ExtendedCaseStudy> = {
  restroclik: {
    slug: "restroclik",
    title: "RestroClik",
    subtitle: "SaaS / Restaurant POS / Billing Software",
    industry: "Restaurants, Cafés & Food Businesses",
    category: "SaaS / Restaurant POS",
    status: "STAGING",
    statusNote:
      "KASH Technology proprietary SaaS product currently in Staging / Pre-launch. Annual plan: ₹1,999/year with a 15-day free trial. Official product website and self-serve free trial buttons will activate publicly upon production launch. Contact us for an early demo or pre-launch onboarding.",
    coverImage: "/images/projects/restroclik-cover.webp",
    coverAlt: "RestroClik restaurant billing and POS software on desktop, tablet POS, mobile PWA and thermal receipt printer",
    isPromotionalCover: false,
    isOwnProduct: true,
    ownershipLabel: "KASH Technology Proprietary SaaS",
    targetCustomers: "Restaurants, cafés, pizza outlets, bakeries and food businesses",
    pricingLabel: "₹1,999 / year",
    annualPriceInr: 1999,
    freeTrialLabel: "15-day free trial",
    seoTitle: "RestroClik – Restaurant Billing & POS Software | KASH Technology",
    seoDescription:
      "RestroClik is an affordable restaurant billing and POS software by KASH Technology, designed for restaurants, cafés and food businesses.",
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/restroclik-pos-desktop.webp",
        alt: "RestroClik desktop POS billing screen with Dine-in, Takeaway and Delivery modes",
        caption: "Fast POS billing screen supporting dine-in, takeaway and delivery orders, discounts, and cash/UPI/card/split payments",
      },
      {
        url: "/images/projects/screenshots/restroclik-dashboard.webp",
        alt: "RestroClik restaurant overview dashboard showing 15-day free trial and sales summary",
        caption: "Restaurant overview dashboard showing subscription trial status, gross sales, completed orders and payment breakdown",
      },
      {
        url: "/images/projects/screenshots/restroclik-menu.webp",
        alt: "RestroClik menu management screen with categories, pricing and CSV/Excel import",
        caption: "Product and menu management with categories, veg/non-veg indicators, variant pricing and CSV/Excel menu import",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/restroclik-pos-mobile.webp",
        alt: "RestroClik mobile-friendly PWA billing interface",
        caption: "Mobile-friendly Progressive Web App (PWA) billing screen designed for counter phones and tablets",
      },
    ],
    relatedServices: [
      { label: "SaaS Development", href: "/saas-development" },
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "ERP Development", href: "/erp-development" },
      { label: "E-commerce Development", href: "/ecommerce-development" },
    ],
    description:
      "RestroClik is an affordable, multi-tenant restaurant billing and POS SaaS platform built and owned by KASH Technology for restaurants, cafés, pizza outlets, bakeries and food businesses — priced at ₹1,999/year with a 15-day free trial.",
    problem: [
      "Independent restaurants, cafés, pizza outlets and bakeries often face expensive, complicated POS software locked to proprietary hardware or heavy annual fees.",
      "Counter staff need fast GST billing for dine-in, takeaway and delivery orders across desktop, tablet and mobile browsers, while owners need clear daily sales reports and clean multi-outlet management.",
    ],
    solution: [
      "Engineered RestroClik as a lightweight, multi-tenant SaaS web application and mobile-friendly PWA that runs smoothly on existing laptops, tablets and smartphones alongside standard thermal receipt printers.",
      "Built isolated restaurant tenant accounts, a master administrator dashboard for subscription and trial management, GST invoice & receipt generation, split payments, menu imports and real-time sales reporting.",
    ],
    features: [
      { title: "Restaurant POS Billing", description: "Fast keyboard- and touch-friendly billing counter interface with instant item search and quick checkout." },
      { title: "GST Invoices", description: "Structured GST-ready billing with itemized taxes, restaurant details and printable invoice output." },
      { title: "Discounts & Split Payments", description: "Apply bill discounts and accept Cash, UPI, Card or split payments within a single order." },
      { title: "Dine-in, Takeaway & Delivery Orders", description: "Switch cleanly between dine-in, takeaway and direct delivery order types from the POS screen." },
      { title: "Product & Menu Management", description: "Organize categories, item prices, veg/non-veg labels, variants and bulk CSV/Excel menu imports." },
      { title: "Sales Reports", description: "Daily and periodic sales reporting with order counts, gross sales, average bill value and payment breakdowns." },
      { title: "Receipt Generation", description: "Clean bill and thermal receipt generation formatted for counter printers and PDF export." },
      { title: "Mobile-Friendly PWA", description: "Installable Progressive Web App responsive across desktop monitors, counter tablets and smartphones." },
      { title: "Multi-Tenant Restaurant Management", description: "Separate restaurant accounts with strict tenant isolation so each food business manages its own menu, bills and staff." },
      { title: "Master Administrator Dashboard", description: "Central super-admin console for onboarding restaurants, monitoring active tenants and overseeing accounts." },
      { title: "Subscription Management", description: "Automated 15-day free trial tracking and ₹1,999/year annual subscription lifecycle controls." },
      { title: "Separate Restaurant Accounts", description: "Dedicated restaurant workspaces with isolated login sessions, settings, menus and order histories." },
    ],
    technologies: ["React 19", "TypeScript", "Vite PWA", "Fastify", "PostgreSQL", "Multi-Tenant SaaS", "PDFKit", "ExcelJS"],
    architecture: [
      { label: "Multi-Tenant Isolation", description: "Separate tenant-scoped restaurant workspaces backed by PostgreSQL so menus, orders and invoices stay strictly isolated per business." },
      { label: "Fastify API & Auth Layer", description: "High-throughput Node.js/Fastify REST backend with JWT session security, rate limiting and role-scoped tenant/master-admin routes." },
      { label: "Responsive PWA Counter UI", description: "React 19 + TypeScript Progressive Web App built for desktop counters, POS tablets and mobile browsers without requiring app-store installs." },
      { label: "Receipt & Reporting Engine", description: "Server- and browser-ready GST bill printing, PDF invoice generation and CSV/Excel menu import/export tooling." },
    ],
    process: [
      { title: "Counter Workflow Research", description: "Mapped real billing speeds, menu search shortcuts, GST rules and split-payment patterns used at busy cafés and food counters." },
      { title: "Multi-Tenant SaaS Foundation", description: "Built isolated restaurant accounts, master admin onboarding and 15-day trial / annual subscription controls." },
      { title: "Staging & Pre-Launch QA", description: "Validated POS billing speed, menu imports, GST receipts and mobile PWA layouts across devices in staging ahead of public launch." },
    ],
    security: [
      "Strict tenant-scoped database queries keeping every restaurant's menus, bills and sales reports isolated",
      "Password hashing with bcrypt, JWT session authentication, Helmet security headers and API rate limiting",
      "Separate master administrator controls distinct from restaurant operator accounts",
    ],
    decisions: [
      {
        title: "Browser-First Progressive Web App (PWA)",
        description: "Lets restaurants, cafés and bakeries run POS billing on existing laptops, tablets and smartphones without proprietary hardware lock-in.",
      },
      {
        title: "Native Multi-Tenant Subscription Architecture",
        description: "Supports transparent ₹1,999/year annual billing, 15-day free trial management and clean isolation across separate restaurant accounts.",
      },
    ],
  },
  "icds-learning-platform": {
    slug: "icds-learning-platform",
    title: "ICDS Learning Platform",
    subtitle: "Institute of Cosmetology & Dental Sciences",
    industry: "Medical & Clinical Education",
    category: "EdTech / LMS",
    status: "REAL PROJECT",
    statusNote:
      "Live production teaching and learning platform operated by the Institute of Cosmetology & Dental Sciences (ICDS) for online masterclasses and clinical training.",
    coverImage: "/images/projects/icds-cover.webp",
    coverAlt: "ICDS online teaching and learning platform desktop and mobile showcase",
    isPromotionalCover: false,
    externalUrl: "https://icds.drtanuraghav.in",
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/icds-desktop.webp",
        alt: "ICDS Learning Platform live desktop homepage",
        caption: "Live desktop landing page featuring featured masterclasses, course catalog navigation and student enrollment",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/icds-mobile.webp",
        alt: "ICDS Learning Platform live mobile homepage",
        caption: "Responsive mobile learning portal designed for clinicians and students browsing on phones",
      },
    ],
    relatedServices: [
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "Website Development", href: "/website-development" },
      { label: "E-commerce Development", href: "/ecommerce-development" },
    ],
    description:
      "Launched online teaching and learning platform for the Institute of Cosmetology & Dental Sciences (founded by Dr. Tanu Raghav), enabling dental and aesthetics professionals to browse courses, enroll online and learn through structured video masterclasses.",
    problem: [
      "Specialists wanting to deliver structured dental and cosmetology training online often struggle with generic third-party course platforms that limit branding, course layouts and payment flows.",
      "Prospective learners need a clear syllabus, instructor profile, course search and simple mobile-friendly enrollment before committing to a clinical masterclass.",
    ],
    solution: [
      "Built and launched a custom teaching and learning platform tailored to ICDS's clinical training programs and visual identity.",
      "Implemented course catalog pages, featured masterclass banners, online registration and payment flows, student account access and structured course content delivery.",
    ],
    features: [
      { title: "Course Catalog & Search", description: "Organized course listings covering prosthodontics, implantology, cosmetology and clinical masterclasses." },
      { title: "Pre-Recorded Video Masterclasses", description: "Dedicated learning experience for structured online clinical training modules." },
      { title: "Student Accounts & Enrollment", description: "Direct sign-up, login and online enrollment workflows built for desktop and mobile." },
      { title: "Instructor & Curriculum Pages", description: "Clear faculty credentials, FAQs, syllabus details and direct inquiry support." },
    ],
    architecture: [
      { label: "Application Server", description: "Node.js and Express web application with server-rendered views and Prisma ORM." },
      { label: "Database & Media", description: "MySQL 8.4 database with structured course storage and media management." },
      { label: "Production Deployment", description: "Containerized Docker deployment behind Traefik HTTPS on icds.drtanuraghav.in." },
    ],
    security: [
      "HTTPS encryption across all course and enrollment routes",
      "Protected student authentication and server-side session handling",
    ],
    technologies: ["Node.js", "Express", "Prisma", "MySQL", "Docker", "Traefik"],
    decisions: [
      { title: "Owned LMS Platform", description: "Built a dedicated platform on the institute's own domain so ICDS controls branding, pricing and student relationships directly." },
      { title: "Mobile-Ready Course Discovery", description: "Optimized course pages and enrollment buttons for working clinicians browsing between appointments." },
    ],
  },
  "aadya-vocational": {
    slug: "aadya-vocational",
    title: "Aadya Vocational (Tushaqsa)",
    subtitle: "Handcrafted Home Decor E-commerce Store",
    industry: "Handcrafted Home Decor & Lifestyle",
    category: "E-commerce",
    status: "REAL PROJECT",
    statusNote:
      "Live production e-commerce website operated by Aadya Vocational for the Tushaqsa handcrafted home decor and lifestyle brand.",
    coverImage: "/images/projects/aadya-vocational-cover.webp",
    coverAlt: "Aadya Vocational Tushaqsa handcrafted home decor e-commerce storefront",
    isPromotionalCover: false,
    externalUrl: "https://aadyavocational.com",
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/aadya-vocational-desktop.webp",
        alt: "Aadya Vocational Tushaqsa live desktop storefront",
        caption: "Live desktop storefront showcasing curated artisan home decor categories, search and seasonal drops",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/aadya-vocational-mobile.webp",
        alt: "Aadya Vocational Tushaqsa live mobile storefront",
        caption: "Mobile-first browsing experience with circular category navigation, search and quick cart access",
      },
    ],
    relatedServices: [
      { label: "E-commerce Development", href: "/ecommerce-development" },
      { label: "Website Development", href: "/website-development" },
      { label: "SEO Services", href: "/seo-services" },
    ],
    description:
      "Custom online store for Aadya Vocational's Tushaqsa brand, presenting handcrafted Indian home decor, dining accessories, bags, stationery and artisan pieces with responsive browsing, wishlist, cart and order tracking.",
    problem: [
      "Handcrafted decor brands rely heavily on photography and storytelling, which generic store themes often crowd with cluttered UI elements.",
      "The team needed an easy way to manage product categories, crop product imagery cleanly and publish new artisan collections without slowing down mobile shoppers.",
    ],
    solution: [
      "Built a custom React and Vite e-commerce storefront paired with a dedicated Node.js backend API and PostgreSQL database.",
      "Designed warm editorial category browsing (Home Decor, Dining, Bags and Stationery, Dolls, Aura & Essence), product search, wishlist, cart, order tracking and admin catalog management with image cropping.",
    ],
    features: [
      { title: "Visual Category & Collection Discovery", description: "Clean category bubbles, hero banners and new-drop highlights built around artisan photography." },
      { title: "Search, Wishlist & Shopping Cart", description: "Fast product lookup, saved favorites and straightforward checkout flows." },
      { title: "Order Tracking & Customer Accounts", description: "Self-service order tracking, return policies and account management." },
      { title: "Admin Catalog & Image Cropping", description: "Built-in catalog management tools with image cropping and automated sitemap generation." },
    ],
    architecture: [
      { label: "Frontend Storefront", description: "React 19, Vite, React Router and Tailwind CSS served via Nginx." },
      { label: "Backend API", description: "Dedicated Node.js API container handling products, orders and customer accounts." },
      { label: "Database & Deployment", description: "PostgreSQL database deployed via Docker Compose with HTTPS routing on aadyavocational.com." },
    ],
    security: [
      "HTML sanitization via DOMPurify on dynamic content",
      "HTTPS encryption across storefront and API endpoints",
    ],
    technologies: ["React 19", "Vite", "Tailwind CSS", "Node.js", "PostgreSQL", "Docker", "Nginx"],
    decisions: [
      { title: "Photography-First Storefront", description: "Kept navigation and typography restrained so handcrafted product photography leads the shopping experience." },
      { title: "Automated Sitemap & SEO Setup", description: "Added pre-build sitemap generation and structured metadata so collections stay discoverable." },
    ],
  },
  "dr-tanu-raghav": {
    slug: "dr-tanu-raghav",
    title: "Dr. Tanu Raghav Clinic",
    subtitle: "Dantveda Dental, Hair & Skin Clinic Website",
    industry: "Dental, Cosmetology & Healthcare",
    category: "Healthcare Website",
    status: "REAL PROJECT",
    statusNote:
      "Live production clinical website for Dr. Tanu Raghav (MDS Prosthodontist & Implantologist) at Dantveda Dental, Hair & Skin Clinic in Meerut.",
    coverImage: "/images/projects/dr-tanu-raghav-cover.webp",
    coverAlt: "Dr. Tanu Raghav Dantveda clinic live website on desktop and mobile",
    isPromotionalCover: false,
    externalUrl: "https://drtanuraghav.in",
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/dr-tanu-raghav-desktop.webp",
        alt: "Dr. Tanu Raghav live desktop website",
        caption: "Live desktop clinic homepage featuring appointment booking, clinic hours, address and treatment navigation",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/dr-tanu-raghav-mobile.webp",
        alt: "Dr. Tanu Raghav live mobile website",
        caption: "Mobile-friendly clinical layout with direct phone link, clinic timings and dual links to clinic and ICDS courses",
      },
    ],
    relatedServices: [
      { label: "Website Development", href: "/website-development" },
      { label: "SEO Services", href: "/seo-services" },
      { label: "Digital Marketing", href: "/digital-marketing" },
    ],
    description:
      "Official clinical website for Dr. Tanu Raghav (MDS Prosthodontist & Implantologist, Founder of ICDS), serving patients at Dantveda Dental, Hair & Skin Clinic in Meerut with treatment guides, gallery and direct appointment booking.",
    problem: [
      "Patients looking for specialized prosthodontic, dental implant, skin or hair care in Meerut needed a trustworthy website presenting Dr. Tanu Raghav's qualifications, treatments, clinic hours and direct booking options.",
      "The website also needed to bridge clinical patients and practitioners interested in ICDS training courses without confusing either audience.",
    ],
    solution: [
      "Built and deployed a clear, responsive healthcare website with dedicated sections for Dantveda Dental, Hair & Skin Clinic and links to the Institute of Cosmetology & Dental Sciences (ICDS).",
      "Included structured treatment menus, clinic timings, direct phone/appointment buttons, photo gallery and a built-in content manager for easy updates.",
    ],
    features: [
      { title: "Dental, Skin & Hair Treatment Guides", description: "Organized pages covering prosthodontics, implants, skin treatments and hair procedures." },
      { title: "Direct Appointment & Contact Flows", description: "Prominent clinic phone number, hours, location details and booking form." },
      { title: "Clinic & Institute Navigation", description: "Clear separation between patient clinic services and ICDS practitioner training." },
      { title: "Built-In Content Manager", description: "Admin interface allowing clinic staff to update gallery images, treatments and notices." },
    ],
    architecture: [
      { label: "Web Application", description: "PHP web platform with custom content manager and PHPMailer inquiry routing." },
      { label: "Database & Hosting", description: "MySQL 8.4 database running in Docker containers behind HTTPS on drtanuraghav.in." },
    ],
    security: [
      "HTTPS encryption across all clinical pages and inquiry forms",
      "Automated daily database backups on the host server",
    ],
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Docker"],
    decisions: [
      { title: "Immediate Appointment Visibility", description: "Placed clinic address, hours, phone number and appointment button directly in the header for mobile patients." },
      { title: "Dual Audience Routing", description: "Provided clean top-level links separating Dantveda Clinic services from ICDS professional courses." },
    ],
  },
  "greenkart-plants": {
    slug: "greenkart-plants",
    title: "GreenKart Plants",
    subtitle: "Plant & Gardening E-commerce Store",
    industry: "Horticulture & Gardening Retail",
    category: "E-commerce",
    status: "STAGING",
    statusNote:
      "Full-stack e-commerce storefront and admin backend deployed on staging infrastructure (public domain cutover pending DNS alignment). Screenshots are captured directly from the live application.",
    coverImage: "/images/projects/greenkart-cover.webp",
    coverAlt: "GreenKart Plants online store desktop and mobile storefront",
    isPromotionalCover: false,
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/greenkart-desktop.webp",
        alt: "GreenKart Plants desktop storefront",
        caption: "Desktop plant and gardening storefront with category navigation, search bar and seasonal hero banners",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/greenkart-mobile.webp",
        alt: "GreenKart Plants mobile storefront",
        caption: "Mobile storefront with category carousel, product search, wishlist and cart",
      },
    ],
    relatedServices: [
      { label: "E-commerce Development", href: "/ecommerce-development" },
      { label: "Website Development", href: "/website-development" },
      { label: "Digital Marketing", href: "/digital-marketing" },
    ],
    description:
      "Dedicated online store for live plants, seeds, pots, planters, organic fertilizers and gardening accessories, built with category browsing, search, coupons, cart checkout and an admin catalog dashboard.",
    problem: [
      "Plant and gardening retailers sell diverse items—from live saplings and seasonal seeds to ceramic planters and soil mixes—requiring clean category filtering and simple mobile ordering.",
      "The business needed flexible support for Cash on Delivery at launch while staying ready to enable Razorpay online payments.",
    ],
    solution: [
      "Engineered a full-stack workspace with a React/Vite storefront, Node.js/Express API and MySQL database.",
      "Implemented category navigation (Soil & Fertilizers, Pots & Planters, Gardening Accessories, Seeds, Outdoor & Decor), coupon discounts, wishlist, customer accounts, Cash on Delivery checkout and an admin management panel.",
    ],
    features: [
      { title: "Plant & Gardening Category Storefront", description: "Dedicated browsing for plants, seeds, planters, fertilizers and tools with quick search." },
      { title: "Cart, Wishlist & Coupon Engine", description: "Full shopping cart, saved wishlist items and configurable promo codes." },
      { title: "Flexible Checkout (COD + Razorpay Ready)", description: "Streamlined Cash on Delivery checkout architected for seamless Razorpay activation." },
      { title: "Admin Product & Order Panel", description: "Manage catalog inventory, pricing, banners and incoming customer orders." },
    ],
    architecture: [
      { label: "Client Storefront", description: "React + Vite + Tailwind CSS responsive e-commerce single-page application." },
      { label: "Server API", description: "Node.js REST API with automated Vitest unit test coverage." },
      { label: "Database & Deployment", description: "MySQL 8 database deployed via Docker Compose." },
    ],
    security: [
      "Role-separated customer and admin authentication",
      "Server-side coupon and order total validation",
    ],
    technologies: ["React", "TypeScript", "Vite", "Node.js", "MySQL", "Docker", "Vitest"],
    decisions: [
      { title: "Phased Payment Activation", description: "Designed checkout to launch reliably with Cash on Delivery while keeping Razorpay integration plug-and-play." },
      { title: "Visual Category Discovery", description: "Added visual category circles and quick search so home gardeners find seeds, soil and pots in seconds." },
    ],
  },
  "nims-medical-portal": {
    slug: "nims-medical-portal",
    title: "NIMS / Central Council of Electropathy",
    subtitle: "Institutional Medical Council Portal & CMS",
    industry: "Medical Education & Accreditation",
    category: "Institutional Portal & CMS",
    status: "STAGING",
    statusNote:
      "Deployed institutional portal and CMS undergoing final client content updates prior to public domain launch. Screenshots are captured directly from the deployed public portal interface.",
    coverImage: "/images/projects/nims-portal-cover.webp",
    coverAlt: "NIMS Central Council of Electropathy bilingual portal on desktop and mobile",
    isPromotionalCover: false,
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/nims-portal-desktop.webp",
        alt: "NIMS Central Council of Electropathy desktop portal",
        caption: "Bilingual institutional homepage with accessibility font controls, news ticker, circulars and registration links",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/nims-portal-mobile.webp",
        alt: "NIMS Central Council of Electropathy mobile portal",
        caption: "Mobile institutional layout providing clear access to notices, downloads and registration gateways",
      },
    ],
    relatedServices: [
      { label: "Website Development", href: "/website-development" },
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "SEO Services", href: "/seo-services" },
    ],
    description:
      "Bilingual institutional portal and custom CMS built for NIMS / Central Council of Electropathy featuring multi-level navigation, public circulars, downloadable PDF forms, a media library and separate registration gateways for students, doctors and colleges.",
    problem: [
      "Accreditation and council portals require structured public notices, downloadable PDF forms, accessibility controls and multi-department navigation that non-technical administrators can update daily.",
      "Applicant registration records and uploaded documents for students, doctors and colleges must stay strictly private and auditable.",
    ],
    solution: [
      "Built a full-featured Next.js, Prisma and PostgreSQL institutional portal with a dedicated admin CMS.",
      "Added bilingual header branding, accessibility font-size controls (A-/A/A+), announcement ticker, rich-text page editor (TipTap), downloadable PDF forms directory, media library and isolated private storage for applicant documents.",
    ],
    features: [
      { title: "Bilingual Institutional Header & Accessibility", description: "English/Hindi council branding, multi-level flyout navigation and built-in font-size controls." },
      { title: "Public Notices, Circulars & Ticker", description: "Admin-managed announcements ticker and categorized circulars/orders with PDF attachments." },
      { title: "Downloadable Forms & Media Library", description: "Categorized PDF forms portal with preview, direct download and centralized asset management." },
      { title: "Role Registration Gateways", description: "Separate portals and structured admin tables with CSV export for students, doctors and colleges." },
    ],
    architecture: [
      { label: "Web & CMS Platform", description: "Next.js App Router application with TipTap rich-text editor and drag-and-drop navigation management." },
      { label: "Database & Private Storage", description: "PostgreSQL with Prisma ORM; public media served separately from private authenticated applicant documents." },
    ],
    security: [
      "Private applicant documents stored outside public web roots and gated by authenticated role checks",
      "Role-separated admin, student and doctor login portals",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "TipTap", "Tailwind CSS", "Docker"],
    decisions: [
      { title: "Private vs Public Storage Separation", description: "Stored public forms and banners separately from confidential applicant uploads to prevent accidental public exposure." },
      { title: "Self-Service Institutional CMS", description: "Gave council staff direct control over notices, PDF forms, banners and navigation without developer involvement." },
    ],
  },
  "digitalclik-cms": {
    slug: "digitalclik-cms",
    title: "DigitalClik CMS",
    subtitle: "Database-Driven Agency Website & CMS",
    industry: "Digital Marketing & Agency Services",
    category: "Custom CMS & Web Platform",
    status: "STAGING",
    statusNote:
      "Complete custom agency website and PostgreSQL-backed CMS deployed on staging ahead of public domain switchover. Screenshots are captured directly from the live staging web interface.",
    coverImage: "/images/projects/digitalclik-cms-cover.webp",
    coverAlt: "DigitalClik CMS agency website on desktop and mobile",
    isPromotionalCover: false,
    desktopScreenshots: [
      {
        url: "/images/projects/screenshots/digitalclik-cms-desktop.webp",
        alt: "DigitalClik CMS desktop website",
        caption: "Responsive agency website driven by a custom PostgreSQL CMS with service showcases and lead capture",
      },
    ],
    mobileScreenshots: [
      {
        url: "/images/projects/screenshots/digitalclik-cms-mobile.webp",
        alt: "DigitalClik CMS mobile website",
        caption: "Mobile agency homepage optimized for fast reading and project inquiries",
      },
    ],
    relatedServices: [
      { label: "Website Development", href: "/website-development" },
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "SEO Services", href: "/seo-services" },
    ],
    description:
      "Database-driven agency website and custom CMS built for DigitalClik, combining a fast responsive public frontend with a hardened admin panel featuring rich-text editing, media library, lead inbox and role-based access control.",
    problem: [
      "Growing agencies need full control over service pages, portfolio entries, media assets and incoming leads without paying ongoing SaaS CMS fees or waiting on code deployments for copy edits.",
      "Admin panels managing client leads and website content require strong session security and clear audit trails.",
    ],
    solution: [
      "Built a dedicated React + Vite frontend backed by an Express API, Prisma ORM and PostgreSQL database.",
      "Implemented a TipTap rich-text CMS, S3-compatible media library, lead management inbox, RBAC roles (Super Admin, Admin, Editor) and refresh-token rotation with reuse detection.",
    ],
    features: [
      { title: "Dynamic Page & Service CMS", description: "Edit public pages, services and media blocks from an organized admin workspace." },
      { title: "TipTap Rich-Text & Media Library", description: "Visual formatting, drag-and-drop ordering and centralized image uploads." },
      { title: "Lead Management & Audit Logging", description: "Capture public website inquiries directly into the admin inbox with activity logs." },
      { title: "Hardened Auth & RBAC", description: "Short-lived access tokens, rotating refresh tokens and role-based access controls." },
    ],
    architecture: [
      { label: "Public & Admin Frontend", description: "React and Vite single-page application styled around DigitalClik's brand system." },
      { label: "API & Database", description: "Node.js/Express TypeScript backend with PostgreSQL, Prisma ORM and S3 storage." },
    ],
    security: [
      "15-minute access tokens with 7-day refresh token rotation and reuse detection",
      "Server-side RBAC (SUPER_ADMIN, ADMIN, EDITOR) and sanitized HTML rendering",
    ],
    technologies: ["React", "Vite", "TypeScript", "Express", "PostgreSQL", "Prisma", "TipTap", "Docker"],
    decisions: [
      { title: "Separate CMS from CRM", description: "Kept the public marketing website and CMS cleanly decoupled from the internal DigitalClik CRM so marketing updates never impact agency operations." },
      { title: "Built-In Security Hardening", description: "Implemented token rotation and audit logging from day one for safe multi-editor publishing." },
    ],
  },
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
    title: "DigitalClik CRM",
    subtitle: "Multi-Tenant Agency CRM & Operations",
    industry: "Digital Agencies & B2B Services",
    category: "Custom CRM & ERP",
    status: "REAL PROJECT",
    statusNote:
      "Live production multi-tenant agency CRM deployed at crm.digitalclik.in with PostgreSQL, Redis/BullMQ background worker and S3 storage. Showcase cover is illustrative to protect client workspace data.",
    coverImage: "/images/projects/digitalclik-cover.webp",
    coverAlt: "DigitalClik CRM unified agency management dashboard showcase",
    isPromotionalCover: true,
    externalUrl: "https://crm.digitalclik.in",
    relatedServices: [
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "CRM Development", href: "/crm-development" },
      { label: "ERP Development", href: "/erp-development" },
    ],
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
    industry: "Healthcare & Fertility Care",
    category: "Healthcare Website",
    status: "REAL PROJECT",
    statusNote:
      "Completed healthcare website developed for Dr. Ratna Saxena IVF & Infertility Center in Meerut with service guides and consultation booking.",
    coverImage: "/images/projects/ratna-ivf-cover.webp",
    coverAlt: "Homepage screenshot of Dr. Ratna Saxena IVF & Infertility Center website",
    isPromotionalCover: false,
    relatedServices: [
      { label: "Website Development", href: "/website-development" },
      { label: "SEO Services", href: "/seo-services" },
    ],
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
