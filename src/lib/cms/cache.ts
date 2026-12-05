import { unstable_cache } from "next/cache";

export const CMS_CACHE_TAG = "cms";

/**
 * Wraps an async public CMS reader in Next.js cross-request Data Cache (tagged with `cms`,
 * immediately invalidated via `refreshPublicSite()` when admin publishes/edits content).
 * Falls back cleanly to a direct invocation outside a Next.js runtime (unit tests / CLI scripts).
 */
export function cmsCached<Args extends unknown[], Result>(
  keyParts: string[],
  fn: (...args: Args) => Promise<Result>,
  revalidateSeconds = 60,
  extraTags: string[] = [],
): (...args: Args) => Promise<Result> {
  const tags = [CMS_CACHE_TAG, ...extraTags];
  const cachedFn = unstable_cache(fn, keyParts, {
    revalidate: revalidateSeconds,
    tags,
  });

  return async (...args: Args): Promise<Result> => {
    try {
      return await cachedFn(...args);
    } catch (err) {
      // Outside Next.js request/build context (e.g. tsx --test or seed script), unstable_cache throws
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("incrementalCache") || msg.includes("staticGenerationAsyncStorage")) {
        return fn(...args);
      }
      throw err;
    }
  };
}
