/**
 * Keeps a meta description within the length search engines display (≈160 characters) without cutting mid-word.
 * Prefers ending on a full sentence; otherwise trims at a word boundary and adds an ellipsis.
 */
export function fitMetaDescription(text: string | undefined | null, max = 160): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max);
  const sentence = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  if (sentence >= 70) return slice.slice(0, sentence + 1);
  const cut = clean.slice(0, max - 1);
  const word = cut.lastIndexOf(" ");
  return `${cut.slice(0, word > 70 ? word : cut.length).replace(/[\s,;:–—-]+$/, "")}…`;
}

/** Fits "<title> | <brand>" within ~60 characters by shortening the title (never the brand) at a word boundary. */
export function fitMetaTitle(title: string, brand = "KASH Technology", max = 60): string {
  const suffix = ` | ${brand}`;
  const clean = title.replace(/\s+/g, " ").trim();
  if (clean.length + suffix.length <= max) return clean + suffix;
  const room = max - suffix.length - 1;
  // Prefer ending on a natural separator ("Name — tagline") so the title stays a clean phrase.
  const head = clean.slice(0, room + 1);
  const seps = [" — ", " – ", ": ", " | ", " - "].map((x) => head.lastIndexOf(x)).filter((i) => i >= 15);
  if (seps.length) return `${clean.slice(0, Math.max(...seps)).replace(/[\s,;:–—-]+$/, "")}${suffix}`;
  const cut = clean.slice(0, room);
  const word = cut.lastIndexOf(" ");
  return `${(word > 20 ? cut.slice(0, word) : cut).replace(/[\s,;:–—-]+$/, "")}…${suffix}`;
}
