import type { EmailDeliveryStatus } from "@/lib/admin-client/types";

/**
 * Honest wording for the delivery lifecycle. "Accepted" only means the email provider took the message;
 * it is never reported as delivered. DELIVERED and BOUNCED are set only from provider webhook events.
 */
export const EMAIL_STATUS_LABEL: Record<EmailDeliveryStatus, string> = {
  QUEUED: "Pending",
  SENT: "Accepted by provider",
  DELIVERED: "Delivered",
  BOUNCED: "Bounced",
  FAILED: "Failed",
  SKIPPED: "Skipped",
};
export const EMAIL_STATUS_TONE: Record<EmailDeliveryStatus, "good" | "ok" | "bad" | "muted"> = { QUEUED: "muted", SENT: "ok", DELIVERED: "good", BOUNCED: "bad", FAILED: "bad", SKIPPED: "muted" };
export const EMAIL_STATUS_CLASS: Record<"good" | "ok" | "bad" | "muted", string> = { good: "text-green-700", ok: "text-blue-700", bad: "text-red-600", muted: "text-stone-500" };
