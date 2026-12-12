import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Metadata for static legal pages. Next replaces (not merges) `openGraph`, so the page-specific title, description and URL
 * are set here together with the site image, instead of inheriting the site-wide Open Graph title from the root layout.
 */
export function legalMetadata(path: string, name: string, description: string): Metadata {
  const title = `${name} | ${SITE_CONFIG.companyName}`;
  const url = `${SITE_CONFIG.websiteUrl}${path}`;
  const image = { url: `${SITE_CONFIG.websiteUrl}/images/logo/kash-logo-emblem.jpg`, width: 1200, height: 630, alt: `${SITE_CONFIG.companyName} — ${SITE_CONFIG.tagline}` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", url, title, description, siteName: SITE_CONFIG.companyName, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
