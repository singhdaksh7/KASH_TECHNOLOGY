import Link from "next/link";
import { Container } from "@/components/ui/Container";

const BUILD_SERVICES = [
  {
    title: "Website Development",
    slug: "/website-development",
    description:
      "Custom business websites, WordPress setups, responsive web design and SEO-friendly websites built to represent your brand online.",
    features: [
      "Business, corporate, custom and WordPress websites",
      "Mobile-responsive design across phones, tablets and desktops",
      "SEO-friendly structure and fast loading pages",
      "Direct consultation, launch setup and ongoing maintenance",
    ],
  },
  {
    title: "E-commerce Development",
    slug: "/ecommerce-development",
    description:
      "Online stores with organized product catalogs, shopping carts, order tracking and secure payment integration.",
    features: [
      "Clean category browsing and product search",
      "Shopping cart, coupons and mobile-friendly checkout",
      "UPI, card and Cash on Delivery payment options",
      "Admin catalog and order management dashboard",
    ],
  },
  {
    title: "Custom Business Software",
    slug: "/custom-software-development",
    description:
      "Internal tools and custom platforms designed around your team's real workflow so you can move past messy spreadsheets.",
    features: [
      "Role-based logins for staff, managers and admins",
      "Well-structured PostgreSQL databases",
      "Clear activity history and exports",
      "Full source code ownership",
    ],
  },
  {
    title: "Mobile App Development",
    slug: "/mobile-app-development",
    description:
      "Practical Android and iOS apps for customers, delivery riders, drivers and on-site staff using React Native.",
    features: [
      "Shared codebase for Android and iOS",
      "Smooth forms and offline-friendly field workflows",
      "Push notifications and live status updates",
      "Play Store and App Store release support",
    ],
  },
  {
    title: "ERP & CRM Systems",
    slug: "/erp-development",
    description:
      "All-in-one operational software for leads, client billing, inventory tracking, staff shifts and daily reporting.",
    features: [
      "Lead tracking and follow-up reminders",
      "Invoicing, payments and expense records",
      "Stock and shift reconciliation workflows",
      "Simple dashboards for business owners",
    ],
  },
  {
    title: "AI & Workflow Automation",
    slug: "/ai-automation",
    description:
      "Helpful automation that cuts down repetitive work such as reading documents, routing inquiries and syncing tools.",
    features: [
      "Connecting your website, CRM and messaging tools",
      "Document and invoice data extraction",
      "Automated alerts and scheduled summaries",
      "Practical AI helpers trained on your business info",
    ],
  },
];

const CREATE_SERVICES = [
  {
    title: "Branding & Visual Identity",
    slug: "/branding",
    description:
      "Cohesive visual identities including logos, color palettes, typography and practical guidelines for web and print.",
    features: [
      "Logo design and brand guidelines",
      "Typography and color systems",
      "Business cards, decks and print templates",
      "Editable source files handed over to you",
    ],
  },
  {
    title: "Video Editing & Motion",
    slug: "/video-editing",
    description:
      "Clean, engaging product walkthroughs, reels, ads and company videos edited for YouTube, Instagram and websites.",
    features: [
      "Short-form reels and ad edits",
      "Product demos and explainer videos",
      "Color correction and clean audio",
      "Motion graphics and lower thirds",
    ],
  },
  {
    title: "Content & Creative Design",
    slug: "/content-creation",
    description:
      "Social media graphics, ad creatives and clear website copy written to explain what your business actually offers.",
    features: [
      "Static and motion ad creatives",
      "Monthly social graphic sets",
      "Website and landing page copywriting",
      "Product showcase visuals",
    ],
  },
];

const GROW_SERVICES = [
  {
    title: "SEO Services",
    slug: "/seo-services",
    description:
      "Practical search optimization covering page structure, local search visibility, clean metadata and helpful content.",
    features: [
      "Technical site and speed health checks",
      "Local SEO for city and regional searches",
      "Structured page titles, headings and schema",
      "Clear monthly search progress updates",
    ],
  },
  {
    title: "Social Media Management",
    slug: "/social-media-management",
    description:
      "Consistent, well-planned publishing across Instagram, LinkedIn and Facebook that keeps your brand active and trustworthy.",
    features: [
      "Monthly content calendar and planning",
      "Branded posts, carousels and reels",
      "Profile optimization and consistency",
      "Simple monthly reach and engagement reports",
    ],
  },
  {
    title: "Digital Marketing & Lead Generation",
    slug: "/lead-generation",
    description:
      "Focused Google and Meta advertising paired with clear landing pages designed to bring in relevant customer inquiries.",
    features: [
      "Google Search and Meta ad setup",
      "Dedicated landing pages for campaigns",
      "Direct lead tracking into email or CRM",
      "Transparent reporting on spend and inquiries",
    ],
  },
];

const GROUPS = [
  { id: "build", title: "Build", intro: "Websites, apps and software that run your business.", items: BUILD_SERVICES, dark: false },
  { id: "create", title: "Create", intro: "Brand, design and video that make you easy to trust.", items: CREATE_SERVICES, dark: true },
  { id: "grow", title: "Grow", intro: "Search and marketing that bring in the right enquiries.", items: GROW_SERVICES, dark: false },
];

export function ServicesPage() {
  return (
    <div className="bg-[#FFF9F4] text-[#0B0B0F] pt-[73px]">
      <section className="py-16 lg:py-28">
        <Container>
          <h1 className="v6-display max-w-5xl text-[clamp(2.5rem,6.4vw,5.6rem)]">
            Everything you need to build and grow your business online.
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[#4B5563]">
            From business websites and custom software to branding, video and digital marketing, delivered by one coordinated team.
          </p>
          <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="text-base font-semibold underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">{g.title}</a>
            ))}
          </nav>
        </Container>
      </section>

      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} className={`py-20 lg:py-28 ${g.dark ? "bg-[#0B0B0F] text-[#FFF9F4]" : g.id === "build" ? "bg-white border-y border-[#E8E5E2]" : ""}`}>
          <Container>
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="v6-display text-[clamp(3rem,7vw,6rem)] text-[#FF5A00] lg:sticky lg:top-28">{g.title}</h2>
                <p className={`mt-4 max-w-xs text-lg leading-relaxed ${g.dark ? "text-[#FFF9F4]/70" : "text-[#4B5563]"}`}>{g.intro}</p>
              </div>
              <ul className={`lg:col-span-8 border-t ${g.dark ? "border-white/15" : "border-[#0B0B0F]/15"}`}>
                {g.items.map((svc) => (
                  <li key={svc.slug} className={`border-b ${g.dark ? "border-white/15" : "border-[#0B0B0F]/15"}`}>
                    <Link href={svc.slug} prefetch={false} className="group grid gap-x-8 gap-y-3 py-8 outline-none focus-visible:bg-[#FF5A00]/10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                      <span>
                        <span className="v6-display block text-2xl sm:text-3xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FF5A00]">{svc.title}</span>
                        <span className={`mt-3 block text-base leading-relaxed ${g.dark ? "text-[#FFF9F4]/70" : "text-[#4B5563]"}`}>{svc.description}</span>
                      </span>
                      <ul className={`space-y-1.5 text-[15px] ${g.dark ? "text-[#FFF9F4]/80" : "text-[#0B0B0F]/85"}`}>
                        {svc.features.map((f) => (<li key={f} className="border-l-2 border-[#FF5A00] pl-3 leading-snug">{f}</li>))}
                      </ul>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-[#FF5A00] py-20 lg:py-28 text-[#0B0B0F]">
        <Container>
          <h2 className="v6-display max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">Not sure where to start?</h2>
          <p className="mt-5 max-w-xl text-lg text-[#0B0B0F]/80">Tell us what you are trying to achieve and we will suggest a practical scope, timeline and cost estimate.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contact" className="inline-flex items-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0B0B0F]">Request a quote</Link>
            <Link href="/portfolio" className="text-base font-semibold underline decoration-2 underline-offset-8 hover:text-white">View our work</Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
