import { cache } from "react";
import { cmsCached } from "./cache";
import { prisma } from "@/lib/db/prisma";
import { getShowcaseSettings } from "@/lib/server/showcase-admin";

export interface PublicShowcaseReview {
  id: string;
  clientName: string;
  companyName: string | null;
  location: string | null;
  country: string;
  countryCode: string;
  photoUrl: string | null;
  fullReview: string;
  shortReview: string | null;
  rating: number | null;
  source: string;
  reviewDate: string | null;
}

export interface PublicShowcaseClient {
  id: string;
  name: string;
  logoUrl: string | null;
  country: string;
  countryCode: string;
  websiteUrl: string | null;
  showInMarquee: boolean;
}

export interface PublicShowcaseSettings {
  tickerEnabled: boolean;
  tickerSpeed: number;
  tickerDirection: string;
  tickerPauseHover: boolean;
  showCountryFlags: boolean;
  showStarRatings: boolean;
  showPhotographs: boolean;
  marqueeEnabled: boolean;
  marqueeSpeed: number;
  marqueeHeading: string;
  marqueeGrayscale: boolean;
}

export interface PublicShowcaseData {
  settings: PublicShowcaseSettings | null;
  reviews: PublicShowcaseReview[];
  clients: PublicShowcaseClient[];
}

const loadShowcaseCached = cmsCached(
  ["public-showcase-v1"],
  async (): Promise<PublicShowcaseData> => {
    if (!process.env.DATABASE_URL?.trim()) {
      return { settings: null, reviews: [], clients: [] };
    }
    try {
      const [settings, reviews, clients] = await Promise.all([
        getShowcaseSettings(),
        prisma.clientReview.findMany({
          where: {
            isPublished: true,
            isApproved: true,
            showInTicker: true,
          },
          orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
          select: {
            id: true,
            clientName: true,
            companyName: true,
            location: true,
            country: true,
            countryCode: true,
            photoUrl: true,
            fullReview: true,
            shortReview: true,
            rating: true,
            source: true,
            reviewDate: true,
          },
        }),
        prisma.client.findMany({
          where: {
            isApproved: true,
            isArchived: false,
            showInMarquee: true,
          },
          orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
          select: {
            id: true,
            name: true,
            logoUrl: true,
            country: true,
            countryCode: true,
            websiteUrl: true,
            showInMarquee: true,
          },
        }),
      ]);

      return {
        settings: settings
          ? {
              tickerEnabled: settings.tickerEnabled,
              tickerSpeed: settings.tickerSpeed,
              tickerDirection: settings.tickerDirection,
              tickerPauseHover: settings.tickerPauseHover,
              showCountryFlags: settings.showCountryFlags,
              showStarRatings: settings.showStarRatings,
              showPhotographs: settings.showPhotographs,
              marqueeEnabled: settings.marqueeEnabled,
              marqueeSpeed: settings.marqueeSpeed,
              marqueeHeading: settings.marqueeHeading,
              marqueeGrayscale: settings.marqueeGrayscale,
            }
          : null,
        reviews: reviews.map((r) => ({
          ...r,
          reviewDate: r.reviewDate ? r.reviewDate.toISOString() : null,
        })),
        clients,
      };
    } catch (error) {
      console.error("Public showcase loader error:", error);
      return {
        settings: null,
        reviews: [],
        clients: [],
      };
    }
  },
  60,
  ["showcase"]
);

/** Request-deduplicated + cross-request cached public showcase data (reviews + client marquee). */
export const getPublicShowcaseData = cache(async (): Promise<PublicShowcaseData> => {
  return loadShowcaseCached();
});
