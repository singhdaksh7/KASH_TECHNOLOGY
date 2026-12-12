import { z } from "zod";
import { admin, body } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { actorFromSession } from "@/lib/rbac/actor";
import * as l from "@/lib/crm/leads";

/** Archive (archived: true) or restore (archived: false). Requires `leads.archive`; audited. */
export const PATCH = admin<{ id: string }>(null, async ({ request, session, params }) => {
  const { archived } = await body(request, z.object({ archived: z.boolean() }));
  const actor = actorFromSession(session);
  await (archived ? l.archiveLead(actor, params.id) : l.restoreLead(actor, params.id));
  return ok({ id: params.id, archived });
});
