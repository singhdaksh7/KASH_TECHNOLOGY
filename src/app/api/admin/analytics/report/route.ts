import { admin, HttpError } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { rateLimit } from "@/lib/server/rate-limit";
import {
  getAnalyticsDashboardReport,
  resolveDateRange,
} from "@/lib/server/google-analytics-api";

export const GET = admin("seo.view", async ({ session, request }) => {
  if (!rateLimit(`analytics-report:${session.userId}`, 60, 5 * 60_000)) {
    throw new HttpError(429, "RATE_LIMITED", "Too many analytics refresh requests. Please retry shortly.");
  }
  const url = new URL(request.url);
  const preset = url.searchParams.get("range");
  const start = url.searchParams.get("start");
  const end = url.searchParams.get("end");
  const skipCache = url.searchParams.get("refresh") === "1";

  const range = resolveDateRange(preset, start, end);
  return ok(await getAnalyticsDashboardReport(range, { skipCache }));
});
