import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { approvedWebsiteTestimonials, validateWebsiteTestimonial, testimonialSource } from "../src/lib/website-testimonials.ts";
import { claimExtrasNotes } from "../src/lib/claim-extras.ts";

const fixture = () => ({ dentistId: "demo-only", author: "Example author", body: "Example testimonial text", sourceUrl: "https://example.org/testimonials", permissionConfirmed: true, permissionReference: "test fixture only", approved: true });

test("approved testimonial preserves source text and attribution without fabricated rating", () => {
  const result = validateWebsiteTestimonial(fixture());
  assert.equal(result.body, fixture().body);
  assert.equal(result.author, fixture().author);
  assert.equal(result.sourceUrl, fixture().sourceUrl);
  assert.equal("rating" in result, false);
  assert.equal("date" in result, false);
});
test("only permission-confirmed admin-approved records for the selected listing render", () => {
  assert.equal(approvedWebsiteTestimonials([fixture(), {...fixture(), approved: false}, {...fixture(), permissionConfirmed: false}, {...fixture(), dentistId: "another"}], "demo-only").length, 1);
});
test("invalid sources, dates, missing evidence and oversized text are rejected", () => {
  for (const sourceUrl of ["javascript:alert(1)", "http://example.org", "https://user:pass@example.org", "https://www.google.com/maps/reviews"]) {
    assert.throws(() => validateWebsiteTestimonial({...fixture(), sourceUrl}));
  }
  assert.throws(() => validateWebsiteTestimonial({...fixture(), date: "2026-02-30"}));
  assert.throws(() => validateWebsiteTestimonial({...fixture(), permissionReference: ""}));
  assert.throws(() => validateWebsiteTestimonial({...fixture(), body: "x".repeat(4001)}));
});
test("website source must match the practice domain", () => {
  assert.equal(testimonialSource("https://www.example.org/reviews", "https://example.org"), "https://www.example.org/reviews");
  assert.throws(() => testimonialSource("https://other.org/reviews", "https://example.org"));
});
test("claim preferences preserve explicit yes/no and older clients do not assume yes", () => {
  assert.deepEqual(claimExtrasNotes({}), []);
  assert.match(claimExtrasNotes({acceptingNewPatients: true})[0], /yes.*pending admin review/);
  assert.match(claimExtrasNotes({acceptingNewPatients: false})[0], /no.*pending admin review/);
  assert.throws(() => claimExtrasNotes({acceptingNewPatients: "true"}));
});
test("testimonial claim requires permission and stores a pending submission", () => {
  const input = {testimonialAuthor: "Example author", testimonialText: "Example quote", testimonialSource: "https://example.org/reviews", testimonialPermission: true};
  assert.match(claimExtrasNotes(input, "https://example.org")[0], /pending admin review; not published/);
  assert.throws(() => claimExtrasNotes({...input, testimonialPermission: false}, "https://example.org"));
  assert.throws(() => claimExtrasNotes(input));
});
test("public display is separate and form preferences are editable", () => {
  const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const page = read("src/app/dentists/[slug]/page.tsx");
  assert.match(page, /From the practice’s website/);
  assert.match(page, /do not affect its rating/);
  assert.match(page, /View original testimonial/);
  assert.doesNotMatch(page, /dangerouslySetInnerHTML=\{\{ __html: testimonial/);
  assert.match(read("src/app/claim/ClaimForm.tsx"), /name="acceptingNewPatients" defaultChecked/);
  assert.match(read("src/app/api/claim/route.ts"), /claimExtrasNotes\(obj, input.website\)/);
  assert.ok(Array.isArray(JSON.parse(read("src/data/website-testimonials.json"))));
});

test("offline import requires approval, deduplicates and never writes on invalid input", () => {
  const root = mkdtempSync(join(tmpdir(), "testimonial-import-test-"));
  try {
    for (const folder of ["scripts", "src/lib", "src/data"]) mkdirSync(join(root, folder), {recursive: true});
    for (const path of ["scripts/import-website-testimonials.mjs", "src/lib/website-testimonials.ts", "src/data/website-testimonials.json"]) {
      copyFileSync(new URL(`../${path}`, import.meta.url), join(root, path));
    }
    const target = join(root, "src/data/website-testimonials.json");
    writeFileSync(target, "[]\n");
    const input = join(root, "approved.json");
    writeFileSync(input, JSON.stringify([fixture()]));
    const run = (confirm: boolean) => spawnSync(process.execPath, [join(root, "scripts/import-website-testimonials.mjs"), input, ...(confirm ? ["--confirm-permission"] : [])], {encoding: "utf8"});
    assert.notEqual(run(false).status, 0);
    assert.deepEqual(JSON.parse(readFileSync(target, "utf8")), []);
    assert.equal(run(true).status, 0);
    assert.equal(run(true).status, 0);
    assert.equal(JSON.parse(readFileSync(target, "utf8")).length, 1);
    const before = readFileSync(target, "utf8");
    writeFileSync(input, JSON.stringify([{...fixture(), approved: false}]));
    assert.notEqual(run(true).status, 0);
    assert.equal(readFileSync(target, "utf8"), before);
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
});
