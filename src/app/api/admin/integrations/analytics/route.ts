import { admin, refreshPublicSite } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { actorFromSession } from "@/lib/rbac/actor";
import {
  analyticsSettingsInputSchema,
  saveAdminAnalyticsSettings,
  viewAdminAnalyticsSettings,
} from "@/lib/server/analytics-settings";

export const GET = admin("settings.view", async ({ session }) => {
  return ok(await viewAdminAnalyticsSettings(actorFromSession(session)));
});

export const PUT = admin("settings.manage", async ({ session, request }) => {
  const body = analyticsSettingsInputSchema.parse(await request.json());
  const updated = await saveAdminAnalyticsSettings(actorFromSession(session), body);
  refreshPublicSite();
  return ok(updated);
});
