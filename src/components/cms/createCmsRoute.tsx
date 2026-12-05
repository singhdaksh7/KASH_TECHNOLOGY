import { cache } from "react";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { cms, getSettings } from "@/lib/cms";
import type { PageType } from "@/lib/cms/types";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildPageSchemas } from "@/lib/seo/schema";
import { normalizePath } from "@/lib/seo/url";
import { JsonLd } from "./JsonLd";

interface CmsRouteOptions<P> {
  /** Route path, e.g. "/website-development" or "/" . */
  path: string;
  pageType: PageType;
  /** The existing, approved page implementation. Rendered whenever no published CMS page exists. */
  Fallback: ComponentType<P>;
  /** The existing static metadata (kept as the second SEO tier). */
  metadata?: Metadata;
  /** Set true when the Fallback component already emits its own page-level JsonLd schemas. */
  hasOwnSchema?: boolean;
}

/**
 * Progressive-migration wrapper for existing static routes.
 *
 *   published CMS page for this path  → CmsPageRenderer + CMS SEO + schema
 *   otherwise                         → the untouched existing implementation + existing metadata
 *
 * With no CMS configured the adapter makes no network call, so the route stays fully static.
 */
export function createCmsRoute<P extends object = object>({
  path,
  pageType,
  Fallback,
  metadata,
  hasOwnSchema = false,
}: CmsRouteOptions<P>) {
  const slug = path === "/" ? "" : path.replace(/^\//, "");
  const normalizedPath = normalizePath(path);

  const load = cache(async () => {
    const page = pageType === "home" ? await cms.getHomePage() : await cms.getPageBySlug(slug);
    // Only honour a CMS page of a compatible type (a "page" can't hijack a service route by accident).
    return page && page.status === "published" ? page : null;
  });

  async function generateMetadata(): Promise<Metadata> {
    const [page, settings] = await Promise.all([load(), getSettings()]);
    if (!page) {
      return buildMetadata({ path: normalizedPath, fallback: metadata, settings });
    }
    // A page that wraps the built-in implementation keeps the approved route metadata unless SEO was edited in the CMS.
    const builtIn = page.sections.some((s) => s.type === "builtIn" && s.enabled);
    return buildMetadata({
      path: normalizedPath,
      seo: builtIn ? page.seo : page.seo ?? { title: page.title },
      fallback: metadata,
      settings,
    });
  }

  // Next passes `params`/`searchParams` to pages; forwarding those Promises into client Fallbacks forces dynamic rendering,
  // so the approved implementations are rendered without them (they never read route props).
  async function Page() {
    const props = {} as P;
    const [page, settings] = await Promise.all([load(), getSettings()]);
    if (!page) {
      if (hasOwnSchema || normalizedPath === "/") return <Fallback {...props} />;
      const fallbackTitle =
        typeof metadata?.title === "string"
          ? metadata.title.replace(/\s*\|\s*KASH Technology$/i, "").trim()
          : metadata?.title && typeof metadata.title === "object" && "absolute" in metadata.title && typeof metadata.title.absolute === "string"
            ? metadata.title.absolute.replace(/\s*\|\s*KASH Technology$/i, "").trim()
            : slug || settings.siteName;
      const syntheticPage = {
        id: `route-${slug || "home"}`,
        slug: slug || "home",
        title: fallbackTitle,
        pageType,
        status: "published" as const,
        sections: [],
        seo: { description: typeof metadata?.description === "string" ? metadata.description : undefined },
      };
      const schemas = buildPageSchemas(syntheticPage, normalizedPath, settings);
      return (
        <>
          {schemas.length > 0 && <JsonLd data={schemas} />}
          <Fallback {...props} />
        </>
      );
    }
    // A published page whose only content is the built-in block renders the approved implementation + page-level JSON-LD.
    if (
      page.sections.length > 0 &&
      page.sections.every((s) => s.type === "builtIn" || !s.enabled) &&
      page.sections.some((s) => s.type === "builtIn" && s.enabled)
    ) {
      if (hasOwnSchema || normalizedPath === "/") return <Fallback {...props} />;
      const schemas = buildPageSchemas(page, normalizedPath, settings);
      return (
        <>
          {schemas.length > 0 && <JsonLd data={schemas} />}
          <Fallback {...props} />
        </>
      );
    }
    const { CmsPageRenderer } = await import("./CmsPageRenderer");
    return (
      <>
        <JsonLd data={buildPageSchemas(page, normalizedPath, settings)} />
        <CmsPageRenderer page={page} legacy={<Fallback {...props} />} />
      </>
    );
  }

  return { generateMetadata, Page };
}
