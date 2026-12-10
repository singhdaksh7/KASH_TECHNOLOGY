import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { KashLogo } from "@/components/branding/KashLogo";
import { FALLBACK_FOOTER } from "@/lib/cms/fallback-content";
import { safeHref } from "@/lib/cms/url-safety";
import type { FooterConfig } from "@/lib/cms/types";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CookiePreferencesButton } from "@/components/analytics/CookieConsentBanner";

interface FooterProps {
  /** CMS footer config. Omitted → approved static footer (FALLBACK_FOOTER). */
  config?: FooterConfig;
}

const ICON_PLATFORMS = ["linkedin", "github", "instagram", "youtube"] as const;
type IconPlatform = (typeof ICON_PLATFORMS)[number];
const ICON_LABEL: Record<IconPlatform, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  youtube: "YouTube",
};
const isIconPlatform = (p: string): p is IconPlatform =>
  (ICON_PLATFORMS as readonly string[]).includes(p);

export function Footer({ config = FALLBACK_FOOTER }: FooterProps) {
  return (
    <footer id="site-footer" className="relative overflow-hidden bg-[#0B0B0F] pt-20 pb-24 sm:pb-16 text-[#FFF9F4]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-[#FF5A00]/15 blur-[140px]" />
      <Container className="relative">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
          <Link href="/contact" prefetch={false} className="inline-flex items-center rounded-full bg-[#FF5A00] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D]">
            Start a project
          </Link>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
            {config.email && <li><a href={`mailto:${config.email}`} className="break-all hover:text-[#FF8A3D] transition-colors">{config.email}</a></li>}
            {config.phone && <li><a href={`tel:${config.phone.replace(/[^\d+]/g, "")}`} className="hover:text-[#FF8A3D] transition-colors">{config.phone}</a></li>}
            {config.whatsapp && safeHref(config.whatsapp) && <li><a href={safeHref(config.whatsapp)!} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF8A3D] transition-colors">WhatsApp</a></li>}
          </ul>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/15 pt-12 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-5">
            <div className="inline-block rounded-md bg-[#FFF9F4] px-4 py-2.5">
              <KashLogo variant="footer" />
            </div>
            <p className="max-w-xs text-[15px] leading-relaxed text-[#FFF9F4]/65">
              Websites, mobile apps, business software and digital marketing, built by one team in Baghpat for clients across India and abroad.
            </p>
            <div className="flex items-center gap-2.5">
              {config.social
                .filter((s) => isIconPlatform(s.platform) && safeHref(s.href))
                .map((s) => (
                  <a key={s.platform} href={safeHref(s.href)!} target="_blank" rel="noopener noreferrer" aria-label={ICON_LABEL[s.platform as IconPlatform]}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FFF9F4] transition-colors hover:border-[#FF8A3D] hover:text-[#FF8A3D]">
                    <SocialIcon name={s.platform as IconPlatform} className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </div>

          <div className="lg:col-span-2">
          <nav aria-label="Services">
            <h2 className="text-sm text-[#FFF9F4]/50">Services</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><Link href="/website-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Websites</Link></li>
              <li><Link href="/mobile-app-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Mobile apps</Link></li>
              <li><Link href="/custom-software-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Custom software</Link></li>
              <li><Link href="/ecommerce-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Online stores</Link></li>
              <li><Link href="/erp-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">ERP software</Link></li>
              <li><Link href="/crm-development" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">CRM software</Link></li>
              <li><Link href="/ai-automation" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">AI and automation</Link></li>
              <li><Link href="/branding" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Branding and design</Link></li>
              <li><Link href="/content-creation" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Content creation</Link></li>
              <li><Link href="/video-editing" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Video editing</Link></li>
              <li><Link href="/social-media-management" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Social media</Link></li>
              <li><Link href="/digital-marketing" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Digital marketing</Link></li>
              <li><Link href="/seo-services" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">SEO services</Link></li>
            </ul>
          </nav>
          </div>
          <div className="lg:col-span-2">
          <nav aria-label="Company">
            <h2 className="text-sm text-[#FFF9F4]/50">Company</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><Link href="/about" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">About</Link></li>
              <li><Link href="/services" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">All services</Link></li>
              <li><Link href="/solutions" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Industry solutions</Link></li>
              <li><Link href="/insights" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Insights</Link></li>
              <li><Link href="/contact" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Contact</Link></li>
            </ul>
          </nav>
          </div>
          <div className="lg:col-span-2">
          <nav aria-label="Selected work">
            <h2 className="text-sm text-[#FFF9F4]/50">Selected work</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><Link href="/portfolio" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">All projects</Link></li>
              <li><Link href="/work/icds-learning-platform" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">ICDS Learning Platform</Link></li>
              <li><Link href="/work/digitalclik" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">DigitalClik</Link></li>
              <li><Link href="/work/dr-tanu-raghav" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Dr. Tanu Raghav</Link></li>
              <li><Link href="/work/greenkart-plants" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">Green Cart Plants</Link></li>
            </ul>
          </nav>
          </div>
          <div className="lg:col-span-2">
          <nav aria-label="Our own products">
            <h2 className="text-sm text-[#FFF9F4]/50">Our own products</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><Link href="/work/restroclik" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">RestroClik</Link></li>
              <li><a href="https://restroclik.in" target="_blank" rel="noopener" className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">restroclik.in</a></li>
              <li><Link href="/work/fuelops" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">FuelOps</Link></li>
              <li><Link href="/work/schoolsync" prefetch={false} className="text-[#FFF9F4]/90 hover:text-[#FF8A3D] transition-colors">SchoolSync</Link></li>
            </ul>
          </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-[#FFF9F4]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{config.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" prefetch={false} className="hover:text-[#FF8A3D] transition-colors">Privacy policy</Link>
            <Link href="/terms" prefetch={false} className="hover:text-[#FF8A3D] transition-colors">Terms of service</Link>
            <CookiePreferencesButton className="cursor-pointer hover:text-[#FF8A3D] transition-colors" />
            <Link href="/sitemap.xml" prefetch={false} className="hover:text-[#FF8A3D] transition-colors">Sitemap</Link>
          </div>
        </div>
      </Container>
      <p aria-hidden="true" className="v6-display pointer-events-none mt-6 select-none whitespace-nowrap text-center text-[clamp(5rem,23vw,24rem)] leading-[0.8] text-[#FFF9F4]/[0.06]">
        KASH
      </p>
    </footer>
  );
}
