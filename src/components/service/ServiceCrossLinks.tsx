import Link from "next/link";
import { Container } from "@/components/ui/Container";

const SERVICES = [
  ["Website development", "/website-development"],
  ["Mobile apps", "/mobile-app-development"],
  ["Custom software", "/custom-software-development"],
  ["ERP", "/erp-development"],
  ["CRM", "/crm-development"],
  ["AI and automation", "/ai-automation"],
  ["Video editing", "/video-editing"],
  ["Social media", "/social-media-management"],
  ["Digital marketing", "/digital-marketing"],
  ["SEO", "/seo-services"],
] as const;

const AREAS = [
  ["Delhi NCR", "/delhi-ncr"], ["Noida", "/noida"], ["Greater Noida", "/greater-noida"], ["Ghaziabad", "/ghaziabad"],
  ["Meerut", "/meerut"], ["Baghpat", "/baghpat"], ["Baraut", "/baraut"], ["Western UP", "/western-up"],
] as const;

const DEV_PAGES = ["/ai-automation","/api-integration","/business-automation","/crm-development","/custom-software-development","/ecommerce-development","/erp-development","/mobile-app-development","/saas-development"];
const CASES = [["SchoolSync, a multi-tenant school ERP", "/work/schoolsync"], ["Exora, a cryptocurrency trading exchange", "/work/exora"], ["BSC Crypto Launchpad, automated contracts", "/work/crypto-launchpad"]] as const;

/** Internal links kept on every service page: other services and the areas KASH serves. */
export function ServiceCrossLinks({ current }: { current?: string }) {
  return (
    <section className="bg-[#FFF9F4] py-16 lg:py-20 border-t border-[#E8E5E2]" aria-label="More services and areas">
      <Container className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="v6-display text-2xl">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {SERVICES.filter(([, h]) => h !== current).map(([l, h]) => (
              <li key={h}><Link href={h} className="inline-block rounded-full border border-[#0B0B0F]/20 px-4 py-2 text-sm hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="v6-display text-2xl">Where we work</h2>
          <p className="mt-2 text-sm text-[#4B5563]">Based in Baghpat, working with businesses across Delhi NCR, Western UP and beyond.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {AREAS.map(([l, h]) => (
              <li key={h}><Link href={h} className="inline-block rounded-full border border-[#0B0B0F]/20 px-4 py-2 text-sm hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
      </Container>
      {current && DEV_PAGES.includes(current) && (
        <Container className="mt-12">
          <h2 className="v6-display text-2xl">Case studies</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-base">
            {CASES.map(([l, h]) => (<li key={h}><Link href={h} className="underline decoration-[#FF5A00] decoration-2 underline-offset-8 hover:text-[#FF5A00]">{l}</Link></li>))}
          </ul>
        </Container>
      )}
    </section>
  );
}
