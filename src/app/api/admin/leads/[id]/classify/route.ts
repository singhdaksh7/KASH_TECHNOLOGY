import { z } from "zod";
import { admin, body } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { actorFromSession } from "@/lib/rbac/actor";
import * as l from "@/lib/crm/leads";

/** Mark an enquiry GENUINE, TEST or SPAM. TEST and SPAM are excluded from business analytics. Requires `leads.archive`; audited. */
export const PATCH = admin<{ id: string }>(null, async ({ request, session, params }) => {
  const { classification } = await body(request, z.object({ classification: z.enum(["GENUINE", "TEST", "SPAM"]) }));
  await l.classifyLead(actorFromSession(session), params.id, classification);
  return ok({ id: params.id, classification });
});
