// Admin-only, offline import. No scraping or public write endpoint.
// Run: node --loader ./tests/ts-extension-loader.mjs scripts/import-website-testimonials.mjs approved.json --confirm-permission
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { validateWebsiteTestimonial } from "../src/lib/website-testimonials.ts";

const input = process.argv[2];
if (!input || process.argv[3] !== "--confirm-permission") {
  throw new Error("Provide an approved JSON file and --confirm-permission after checking republishing rights");
}
const target = new URL("../src/data/website-testimonials.json", import.meta.url);
if (resolve(input) === resolve(target.pathname)) throw new Error("Input must be a separate review file");
const incoming = JSON.parse(readFileSync(input, "utf8"));
if (!Array.isArray(incoming) || incoming.length === 0 || incoming.length > 20) throw new Error("Import 1–20 testimonials at a time");
const approved = incoming.map(validateWebsiteTestimonial);
const existing = JSON.parse(readFileSync(target, "utf8")).map(validateWebsiteTestimonial);
const key = (row) => JSON.stringify([row.dentistId, row.sourceUrl, row.author, row.body]);
const merged = new Map(existing.map((row) => [key(row), row]));
for (const row of approved) merged.set(key(row), row);
writeFileSync(target, `${JSON.stringify([...merged.values()], null, 2)}\n`);
console.log(`Validated ${approved.length} testimonials. Review the data-file diff, commit, and deploy to publish. No live database or emails changed.`);
