import { admin, HttpError } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { rateLimit } from "@/lib/server/rate-limit";
import { testGoogleAnalyticsConnections } from "@/lib/server/google-analytics-api";

export const POST = admin("settings.manage", async ({ session }) => {
  if (!rateLimit(`analytics-test:${session.userId}`, 10, 5 * 60_000)) {
    throw new HttpError(429, "RATE_LIMITED", "Too many connection tests. Please wait a few minutes.");
  }
  return ok(await testGoogleAnalyticsConnections());
});
