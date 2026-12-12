import { NextResponse } from "next/server";
import { applyResendEvent, verifySvixSignature } from "@/lib/email/webhook";

export const dynamic = "force-dynamic";

/** POST /api/webhooks/resend — signed Resend events (email.delivered, email.bounced). 404 until RESEND_WEBHOOK_SECRET is set. */
export async function POST(request: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return new NextResponse(null, { status: 404 });
  const raw = await request.text();
  const ok = verifySvixSignature(secret, { id: request.headers.get("svix-id"), timestamp: request.headers.get("svix-timestamp"), signature: request.headers.get("svix-signature") }, raw);
  if (!ok) return NextResponse.json({ success: false }, { status: 401 });
  try {
    const result = await applyResendEvent(JSON.parse(raw));
    return NextResponse.json({ success: true, ...result });
  } catch (e) {
    console.error("[webhook] resend event failed:", e instanceof Error ? e.message : "unknown");
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
