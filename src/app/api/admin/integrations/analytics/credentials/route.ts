import { admin, HttpError } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { actorFromSession } from "@/lib/rbac/actor";
import {
  removeGoogleServiceAccount,
  saveGoogleServiceAccount,
  serviceAccountInputSchema,
} from "@/lib/server/analytics-settings";

export const POST = admin("settings.manage", async ({ session, request }) => {
  const body = serviceAccountInputSchema.parse(await request.json());
  try {
    return ok(await saveGoogleServiceAccount(actorFromSession(session), body.serviceAccountJson));
  } catch (err) {
    throw new HttpError(
      400,
      "INVALID_SERVICE_ACCOUNT",
      err instanceof Error ? err.message : "Invalid Google Service Account JSON.",
    );
  }
});

export const DELETE = admin("settings.manage", async ({ session }) => {
  return ok(await removeGoogleServiceAccount(actorFromSession(session)));
});
