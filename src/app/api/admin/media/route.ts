import { prisma } from "@/lib/db/prisma";
import { admin, HttpError } from "@/lib/server/api";
import { ok } from "@/lib/server/http";
import { audit } from "@/lib/server/audit";
import { storage } from "@/lib/storage/local";
import { toMediaItem, usageCounts } from "@/lib/server/dto-media";
import { rateLimit } from "@/lib/server/rate-limit";
import { readUpload } from "@/lib/server/read-upload";

export const GET = admin("media.view", async () => {
  const rows = await prisma.mediaAsset.findMany({ where: { deletedAt: null }, orderBy: { createdAt: "desc" }, take: 500 });
  const usage = await usageCounts(rows.map((r) => r.publicUrl));
  return ok(rows.map((r) => toMediaItem(r, usage.get(r.publicUrl) ?? 0)));
});

export const POST = admin("media.upload", async ({ request, session }) => {
  if (!rateLimit(`upload:${session.userId}`, 40, 10 * 60_000)) throw new HttpError(429, "RATE_LIMITED", "Too many uploads. Try again shortly.");
  const u = await readUpload(request);
  const stored = await storage.upload({ key: u.key, body: u.buf, mimeType: u.mime });
  const row = await prisma.mediaAsset.create({
    data: {
      filename: u.filename, mimeType: u.mime, size: u.buf.length, width: u.dims?.width, height: u.dims?.height,
      alt: u.text("alt"), title: u.text("title") ?? u.filename.replace(/\.[^.]+$/, ""), caption: u.text("caption"),
      storageKey: stored.key, publicUrl: stored.publicUrl, createdById: session.userId,
    },
  });
  await audit({ actorId: session.userId, action: "media.upload", entity: "MediaAsset", entityId: row.id, metadata: { mime: u.mime, size: u.buf.length } });
  return ok(toMediaItem(row), 201);
});
