import { createHmac, timingSafeEqual } from "node:crypto";
import type { EmailDeliveryStatus } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";

/**
 * Resend delivery webhooks (Svix signing): the ONLY source of DELIVERED / BOUNCED. Provider acceptance (SENT) is never upgraded
 * without a signed event. Secret: RESEND_WEBHOOK_SECRET ("whsec_…"), environment only; the endpoint is disabled without it.
 */
const TOLERANCE_S = 5 * 60;

export function verifySvixSignature(secret: string, headers: { id: string | null; timestamp: string | null; signature: string | null }, rawBody: string, nowS = Math.floor(Date.now() / 1000)): boolean {
  const { id, timestamp, signature } = headers;
  if (!secret || !id || !timestamp || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(nowS - ts) > TOLERANCE_S) return false;
  const key = Buffer.from(secret.startsWith("whsec_") ? secret.slice(6) : secret, "base64");
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${rawBody}`).digest();
  return signature.split(" ").some((part) => {
    const [version, sig] = part.split(",");
    if (version !== "v1" || !sig) return false;
    const given = Buffer.from(sig, "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

type ResendEvent = { type?: string; created_at?: string; data?: { email_id?: string } };
const NEXT: Record<string, { status: EmailDeliveryStatus; from: EmailDeliveryStatus[] }> = {
  "email.delivered": { status: "DELIVERED", from: ["QUEUED", "SENT"] },
  "email.bounced": { status: "BOUNCED", from: ["QUEUED", "SENT", "DELIVERED"] },
};

/** Applies one verified event. Idempotent and monotonic (a late "sent" or duplicate event never downgrades a status). */
export async function applyResendEvent(evt: ResendEvent): Promise<{ applied: boolean; reason?: string }> {
  const rule = evt.type ? NEXT[evt.type] : undefined;
  const messageId = evt.data?.email_id;
  if (!rule || !messageId) return { applied: false, reason: "ignored" };
  const at = evt.created_at && !Number.isNaN(Date.parse(evt.created_at)) ? new Date(evt.created_at) : new Date();
  const r = await prisma.emailDelivery.updateMany({
    where: { providerMessageId: messageId, status: { in: rule.from } },
    data: rule.status === "DELIVERED"
      ? { status: "DELIVERED", deliveredAt: at, errorCode: null, errorMessage: null }
      : { status: "BOUNCED", errorCode: "BOUNCED", errorMessage: "The recipient's mail server rejected the message (bounced).", nextRetryAt: null },
  });
  return r.count ? { applied: true } : { applied: false, reason: "no matching delivery or already final" };
}
