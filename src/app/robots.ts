import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { isStagingEnvironmentServer } from '@/lib/analytics/config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.websiteUrl).replace(/\/+$/, '');

  // Staging and preview environments are always excluded from search indexing
  if (isStagingEnvironmentServer()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Public site stays open. Admin, API and draft preview are excluded
      // (preview pages additionally send noindex via metadata).
      disallow: ['/api/', '/admin', '/admin/', '/preview'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
