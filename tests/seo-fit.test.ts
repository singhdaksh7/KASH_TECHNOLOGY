import test from "node:test";
import assert from "node:assert/strict";
import { fitMetaDescription, fitMetaTitle } from "../src/lib/seo/fit";

test("fitMetaDescription leaves short text untouched and normalises whitespace", () => {
  assert.equal(fitMetaDescription("  Short   text. "), "Short text.");
  assert.equal(fitMetaDescription(undefined), undefined);
});
test("fitMetaDescription never exceeds the limit and does not cut mid-word", () => {
  const long = "KASH Technology builds websites, mobile apps and business software for growing companies across Delhi NCR and Western UP with a focus on reliability and long-term ownership of the code.";
  const out = fitMetaDescription(long)!;
  assert.ok(out.length <= 160, String(out.length));
  assert.ok(out.endsWith("…"));
  assert.ok(long.startsWith(out.slice(0, -1)));
  assert.ok(!/\s…$/.test(out));
});
test("fitMetaDescription prefers ending on a full sentence", () => {
  const t = "First sentence that is reasonably long to pass the minimum threshold for a good description here. " + "Second sentence goes on and on and on and on and on and on and on and on and on.";
  assert.equal(fitMetaDescription(t), "First sentence that is reasonably long to pass the minimum threshold for a good description here.");
});

test("fitMetaTitle keeps the brand and stays within 60 characters", () => {
  assert.equal(fitMetaTitle("Short title"), "Short title | KASH Technology");
  const out = fitMetaTitle("Why Custom Software Outperforms Off-the-Shelf Packages for Growing Businesses in Delhi NCR");
  assert.ok(out.length <= 60, String(out.length));
  assert.ok(out.endsWith(" | KASH Technology"));
  assert.ok(out.includes("…"));
});

test("fitMetaTitle prefers cutting at a separator over an ellipsis", () => {
  assert.equal(fitMetaTitle("ICDS Learning Platform — Institute of Child Development Services"), "ICDS Learning Platform | KASH Technology");
  assert.equal(fitMetaTitle("Aadya Vocational (Tushaqsa): Skill Training Institute Website and Admissions Portal"), "Aadya Vocational (Tushaqsa) | KASH Technology");
});
