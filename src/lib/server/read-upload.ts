import crypto from "crypto";
import { HttpError } from "@/lib/server/api";
import { ALLOWED, imageSize, safeBaseName, sniffMime } from "@/lib/storage/validate";

export async function readUpload(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) throw new HttpError(400, "VALIDATION_ERROR", "A file is required");
  const buf = Buffer.from(await file.arrayBuffer());
  const sniffed = sniffMime(buf);
  const rule = sniffed ? ALLOWED[sniffed] : undefined;
  if (!sniffed || !rule) throw new HttpError(415, "UNSUPPORTED_MEDIA_TYPE", "Allowed: JPEG, PNG, WebP, GIF, PDF, MP4, WebM");
  if (file.type && file.type !== sniffed && !(file.type === "application/octet-stream")) throw new HttpError(415, "UNSUPPORTED_MEDIA_TYPE", "File content does not match its declared type");
  if (buf.length > rule.maxBytes) throw new HttpError(413, "TOO_LARGE", `File exceeds the ${Math.round(rule.maxBytes / 1048576)} MB limit for this type`);
  const dims = rule.kind === "image" ? imageSize(buf, sniffed) : null;
  const d = new Date();
  const key = `${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomBytes(6).toString("hex")}-${safeBaseName(file.name)}.${rule.ext}`;
  return { buf, mime: sniffed, key, dims, filename: file.name.slice(0, 200), text: (k: string) => (typeof form?.get(k) === "string" ? String(form?.get(k)).slice(0, 500) : undefined) };
}
