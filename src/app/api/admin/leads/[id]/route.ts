import { z } from "zod";
import { admin, body } from "@/lib/server/api";
import { actorFromSession } from "@/lib/rbac/actor";
import { deleteLeadPermanently } from "@/lib/crm/leads";
import { ok } from "@/lib/server/http";
import { HttpError } from "@/lib/server/api";
import { toLeadDetail } from "@/lib/server/dto-leads";

/** One lead with notes, related tasks and the activity timeline. */
export const GET = admin<{ id: string }>("leads.view", async ({ params }) => {
  try { return ok(await toLeadDetail(params.id)); } catch { throw new HttpError(404, "NOT_FOUND", "Lead not found"); }
});

/** Permanent deletion: needs `leads.delete`, the lead must already be archived, and `confirm` must equal the lead id. Audited. */
export const DELETE = admin<{ id: string }>(null, async ({ request, session, params }) => {
  const { confirm } = await body(request, z.object({ confirm: z.string().min(1) }));
  return ok(await deleteLeadPermanently(actorFromSession(session), params.id, confirm));
});
