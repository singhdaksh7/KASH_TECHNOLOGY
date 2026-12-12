/**
 * V6.0.1 integration tests against real PostgreSQL (TEST_DATABASE_URL, all migrations applied). Skipped otherwise.
 * Lead archival / classification / permanent deletion, analytics exclusion, delivery lifecycle (retry backoff, duplicate
 * prevention, webhook-confirmed delivery). The email transport is a stub: no real email is ever sent.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

const URL_ = process.env.TEST_DATABASE_URL;
const skip = URL_ ? false : "TEST_DATABASE_URL not set";
if (URL_) process.env.DATABASE_URL = URL_;
process.env.TOTP_ENCRYPTION_KEY ||= "v601-test-key";
process.env.NEXT_PUBLIC_SITE_URL = "https://kash-technology.com";
delete process.env.RESEND_API_KEY; delete process.env.RESEND_FROM_EMAIL; delete process.env.CONTACT_RECEIVER_EMAIL;

type Actor = { id: string; permissions: ReadonlySet<string>; isSuper: boolean };
const actor = (id: string, perms: string[], isSuper = false): Actor => ({ id, permissions: new Set(perms), isSuper });
const rejects = (p: Promise<unknown>, code: string) => assert.rejects(p, (e: { code?: string }) => e.code === code, `expected ${code}`);
const KEY = "re_" + "Q1w2E3r4T5y6U7i8O9p0".repeat(2);
const run = Math.random().toString(36).slice(2, 8);

test("V6.0.1 leads and email lifecycle", { skip }, async (t) => {
  const { prisma } = await import("../src/lib/db/prisma");
  const provider = await import("../src/lib/email/provider");
  const admin = await import("../src/lib/email/settings-admin");
  const delivery = await import("../src/lib/email/delivery");
  const mail = await import("../src/lib/email/lead-mail");
  const hook = await import("../src/lib/email/webhook");
  const crm = await import("../src/lib/crm/leads");
  const { persistLegacyContact } = await import("../src/lib/forms/legacy-contact");
  await prisma.emailSettings.deleteMany(); await prisma.emailDelivery.deleteMany();

  const boss = await prisma.user.create({ data: { email: `boss-${run}@t.local`, passwordHash: "x" } });
  const sup = actor(boss.id, [], true);
  const mgr = actor(boss.id, ["leads.view", "leads.edit", "leads.archive"]);
  const viewer = actor(boss.id, ["leads.view"]);
  const admin2 = actor(boss.id, ["leads.view", "leads.edit", "leads.archive"]); // ADMINISTRATOR-like: archive but no delete
  const emailMgr = actor(boss.id, ["email_settings.view", "email_settings.manage"]);

  const sent: Array<{ to: string; subject: string; replyTo?: string }> = [];
  let mode: "ok" | "429" | "401" = "ok";
  provider.setEmailTransportForTests(async (_k, p) => {
    if (mode === "429") return { data: null, error: { statusCode: 429, name: "rate_limit_exceeded", message: "slow" } };
    if (mode === "401") return { data: null, error: { statusCode: 401, name: "validation_error", message: `API key is invalid ${KEY}` } };
    sent.push(p); return { data: { id: `msg_${run}_${sent.length}` }, error: null };
  });
  await admin.setApiKey(emailMgr, { apiKey: KEY });
  await admin.saveSettings(emailMgr, { enabled: true, fromName: "KASH Technology", fromEmail: "noreply@kash-technology.com", internalRecipient: "team@kash-technology.com", replyToEmail: "team@kash-technology.com" });
  const req = () => new Request("https://kash-technology.com/api/contact", { method: "POST", headers: { referer: "https://kash-technology.com/contact" } });
  const contact = (n: string) => ({ fullName: n, email: `${n}@visitor.test`, phone: "+91 90000 00000", company: "Acme", serviceInterested: "Website Development", projectBudget: "₹2L", message: `Hello ${n} ${run}` });

  await t.test("archive / restore / classify: permission, state, audit, activity", async () => {
    const r = await persistLegacyContact(contact("arch"), req());
    const id = r.lead.id;
    await rejects(crm.archiveLead(viewer, id), "FORBIDDEN");
    await rejects(crm.classifyLead(viewer, id, "TEST"), "FORBIDDEN");
    await crm.archiveLead(mgr, id);
    assert.ok((await prisma.lead.findUniqueOrThrow({ where: { id } })).archivedAt);
    const active = await prisma.lead.findMany({ where: crm.buildLeadWhere({}, boss.id) });
    assert.ok(!active.some((l) => l.id === id), "archived lead hidden from the default list");
    const arch = await prisma.lead.findMany({ where: crm.buildLeadWhere({ view: "archived" }, boss.id) });
    assert.ok(arch.some((l) => l.id === id), "archived view shows it");
    await crm.restoreLead(mgr, id);
    assert.equal((await prisma.lead.findUniqueOrThrow({ where: { id } })).archivedAt, null);
    await crm.classifyLead(mgr, id, "SPAM");
    assert.equal((await prisma.lead.findUniqueOrThrow({ where: { id } })).classification, "SPAM");
    const actions = (await prisma.auditLog.findMany({ where: { entityId: id } })).map((a) => a.action);
    for (const a of ["lead.archive", "lead.restore", "lead.classify"]) assert.ok(actions.includes(a), a);
    const acts = (await prisma.leadActivity.findMany({ where: { leadId: id } })).map((a) => a.type);
    for (const a of ["ARCHIVED", "RESTORED", "CLASSIFIED"]) assert.ok(acts.includes(a), a);
  });

  await t.test("status and classification filters", async () => {
    const a = await persistLegacyContact(contact("filt-a"), req()), b = await persistLegacyContact(contact("filt-b"), req());
    await crm.changeLeadStatus(mgr, a.lead.id, "CONTACTED");
    await crm.classifyLead(mgr, b.lead.id, "TEST");
    const byStatus = await prisma.lead.findMany({ where: crm.buildLeadWhere({ status: ["CONTACTED"] }, boss.id) });
    assert.ok(byStatus.some((l) => l.id === a.lead.id) && !byStatus.some((l) => l.id === b.lead.id));
    const tests = await prisma.lead.findMany({ where: crm.buildLeadWhere({ classification: ["TEST"] }, boss.id) });
    assert.ok(tests.some((l) => l.id === b.lead.id) && !tests.some((l) => l.id === a.lead.id));
  });

  await t.test("permanent delete: needs leads.delete, archived lead and exact confirmation; audit survives; submissions keep data", async () => {
    const r = await persistLegacyContact(contact("del"), req());
    const id = r.lead.id;
    await rejects(crm.deleteLeadPermanently(admin2, id, id), "FORBIDDEN");           // archive permission is not enough
    await rejects(crm.deleteLeadPermanently(sup, id, id), "CONFLICT");               // must be archived first
    await crm.archiveLead(mgr, id);
    await rejects(crm.deleteLeadPermanently(sup, id, "wrong"), "CONFIRMATION_REQUIRED");
    assert.ok(await prisma.lead.findUnique({ where: { id } }), "still there after rejected attempts");
    const before = await prisma.lead.count();
    await crm.deleteLeadPermanently(sup, id, id);
    assert.equal(await prisma.lead.count(), before - 1);
    assert.equal(await prisma.emailDelivery.count({ where: { entityType: "Lead", entityId: id } }), 0);
    const audit = await prisma.auditLog.findMany({ where: { entityId: id, action: "lead.delete_permanent" } });
    assert.equal(audit.length, 1, "deletion audit entry outlives the lead");
    assert.ok((await prisma.auditLog.count({ where: { entityId: id } })) >= 3, "earlier audit trail preserved");
  });

  await t.test("analytics exclusion: test and spam enquiries are not counted in business reporting", async () => {
    const { countCrmEnquiriesInRange } = await import("../src/lib/server/google-analytics-api");
    const day = new Date().toISOString().slice(0, 10);
    const range = { startDate: day, endDate: day } as Parameters<typeof countCrmEnquiriesInRange>[0];
    const before = await countCrmEnquiriesInRange(range);
    const x = await persistLegacyContact(contact("ana-genuine"), req());
    assert.equal(await countCrmEnquiriesInRange(range), before + 1, "a genuine enquiry counts");
    const y = await persistLegacyContact(contact("ana-test"), req());
    assert.equal(await countCrmEnquiriesInRange(range), before + 2);
    await crm.classifyLead(mgr, y.lead.id, "TEST");
    assert.equal(await countCrmEnquiriesInRange(range), before + 1, "marking it test removes it from reporting");
    await crm.classifyLead(mgr, y.lead.id, "SPAM");
    assert.equal(await countCrmEnquiriesInRange(range), before + 1, "spam is excluded too");
    await crm.classifyLead(mgr, y.lead.id, "GENUINE");
    assert.equal(await countCrmEnquiriesInRange(range), before + 2, "and it is reversible");
    void x;
  });

  await t.test("customer enquiry: saved + internal + confirmation accepted; duplicate prevention", async () => {
    sent.length = 0;
    const r = await persistLegacyContact(contact("flow"), req());
    const rows = await prisma.emailDelivery.findMany({ where: { entityId: r.lead.id } });
    assert.equal(rows.length, 2); assert.ok(rows.every((x) => x.status === "SENT" && x.providerMessageId));
    assert.equal(sent.length, 2);
    const internal = sent.find((s) => s.to === "team@kash-technology.com");
    assert.ok(internal && internal.replyTo === "flow@visitor.test", "internal mail is replyable to the customer");
    const again = await mail.notifyLead({ type: "Lead", id: r.lead.id }, mail.leadToMailData(await prisma.lead.findUniqueOrThrow({ where: { id: r.lead.id } })));
    assert.ok(again.internal?.duplicate && again.confirmation?.duplicate);
    assert.equal(sent.length, 2, "no second send");
  });

  await t.test("transient failure: lead saved, FAILED with backoff, retried by worker only when due, then accepted once", async () => {
    sent.length = 0; mode = "429";
    const r = await persistLegacyContact(contact("retry"), req());
    assert.ok(await prisma.lead.findUnique({ where: { id: r.lead.id } }), "temporary email failure never loses the lead");
    let rows = await prisma.emailDelivery.findMany({ where: { entityId: r.lead.id } });
    assert.ok(rows.every((x) => x.status === "FAILED" && x.errorCode === "RATE_LIMITED" && x.nextRetryAt && x.attempts === 1));
    const first = rows[0].nextRetryAt!.getTime() - rows[0].updatedAt.getTime();
    assert.ok(first > 30_000 && first < 120_000, "first backoff is about 1 minute");
    mode = "ok";
    assert.deepEqual(await mail.processEmailRetries(new Date()), { retried: 0, sent: 0, failed: 0, dropped: 0 }, "not due yet");
    const later = new Date(Date.now() + 61_000);
    const out = await mail.processEmailRetries(later);
    assert.equal(out.sent, 2);
    rows = await prisma.emailDelivery.findMany({ where: { entityId: r.lead.id } });
    assert.ok(rows.every((x) => x.status === "SENT" && x.attempts === 2 && x.nextRetryAt === null));
    assert.equal(sent.length, 2);
    assert.deepEqual(await mail.processEmailRetries(new Date(Date.now() + 3600_000)), { retried: 0, sent: 0, failed: 0, dropped: 0 }, "nothing left to retry");
  });

  await t.test("permanent failures are not auto-retried; backoff grows and is bounded", async () => {
    mode = "401";
    const r = await persistLegacyContact(contact("badkey"), req());
    const rows = await prisma.emailDelivery.findMany({ where: { entityId: r.lead.id } });
    assert.ok(rows.every((x) => x.status === "FAILED" && x.errorCode === "INVALID_API_KEY" && x.nextRetryAt === null));
    assert.ok(!JSON.stringify(rows).includes(KEY), "no secret in delivery log");
    mode = "ok";
    const d = (n: number) => delivery.nextRetryAt(n, "TIMEOUT", new Date(0))!.getTime();
    assert.deepEqual([d(1), d(2), d(3), d(4)], [60_000, 300_000, 1_800_000, 7_200_000]);
    assert.equal(delivery.nextRetryAt(delivery.MAX_ATTEMPTS, "TIMEOUT"), null);
    assert.equal(delivery.nextRetryAt(1, "INVALID_API_KEY"), null);
  });

  await t.test("worker never retries test/spam/archived leads", async () => {
    mode = "429";
    const r = await persistLegacyContact(contact("quiet"), req());
    mode = "ok"; sent.length = 0;
    await crm.classifyLead(mgr, r.lead.id, "TEST");
    const out = await mail.processEmailRetries(new Date(Date.now() + 61_000));
    assert.equal(out.sent, 0); assert.equal(sent.length, 0); assert.ok(out.dropped >= 2);
  });

  await t.test("webhook: signature required; SENT→DELIVERED only from a signed event; BOUNCED recorded; never downgraded", async () => {
    const r = await persistLegacyContact(contact("hook"), req());
    const row = (await prisma.emailDelivery.findMany({ where: { entityId: r.lead.id, templateKey: "lead_confirmation" } }))[0];
    assert.equal(row.status, "SENT");
    const secret = "whsec_" + Buffer.from("test-secret-" + run).toString("base64");
    const body = JSON.stringify({ type: "email.delivered", created_at: new Date().toISOString(), data: { email_id: row.providerMessageId } });
    const ts = String(Math.floor(Date.now() / 1000)), id = "msg_evt_1";
    const sig = "v1," + createHmac("sha256", Buffer.from(secret.slice(6), "base64")).update(`${id}.${ts}.${body}`).digest("base64");
    assert.equal(hook.verifySvixSignature(secret, { id, timestamp: ts, signature: sig }, body), true);
    assert.equal(hook.verifySvixSignature(secret, { id, timestamp: ts, signature: sig }, body + " "), false, "tampered body");
    assert.equal(hook.verifySvixSignature(secret, { id, timestamp: String(Number(ts) - 3600), signature: sig }, body), false, "stale timestamp");
    assert.equal(hook.verifySvixSignature("whsec_" + Buffer.from("other").toString("base64"), { id, timestamp: ts, signature: sig }, body), false, "wrong secret");
    assert.equal((await prisma.emailDelivery.findUniqueOrThrow({ where: { id: row.id } })).status, "SENT", "unverified events change nothing");
    assert.deepEqual(await hook.applyResendEvent(JSON.parse(body)), { applied: true });
    const d = await prisma.emailDelivery.findUniqueOrThrow({ where: { id: row.id } });
    assert.equal(d.status, "DELIVERED"); assert.ok(d.deliveredAt);
    assert.equal((await hook.applyResendEvent(JSON.parse(body))).applied, false, "duplicate event is a no-op");
    await hook.applyResendEvent({ type: "email.bounced", data: { email_id: row.providerMessageId! } });
    assert.equal((await prisma.emailDelivery.findUniqueOrThrow({ where: { id: row.id } })).status, "BOUNCED");
    await hook.applyResendEvent(JSON.parse(body));
    assert.equal((await prisma.emailDelivery.findUniqueOrThrow({ where: { id: row.id } })).status, "BOUNCED", "no downgrade after bounce");
  });

  provider.setEmailTransportForTests(null);
  await prisma.$disconnect();
});
