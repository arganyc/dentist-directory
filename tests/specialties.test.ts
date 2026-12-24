import assert from "node:assert/strict";
import test from "node:test";

import { allSpecialties, slugify } from "../src/lib/dentists.ts";
import { specialtyBreadcrumbJsonLd, specialtyMetaDescription } from "../src/lib/city-seo.ts";
import {
  findSpecialtyBySlug,
  findSpecialtyByValue,
  isSpecialtyLaunchMetro,
  SPECIALTY_DEFS,
  SPECIALTY_LAUNCH_METROS,
  SPECIALTY_MIN_LISTINGS,
  specialtyContextLines,
  specialtyFaqs,
  specialtyPagePath,
  type SpecialtyPageStats,
} from "../src/lib/specialties.ts";

test("registry covers exactly the specialty values stored in the data", () => {
  // allSpecialties is the codebase's list of the values the dentists
  // table stores (verified exhaustive against the live dataset on
  // 2026-12-23: national counts sum to the full dataset size). The
  // registry must cover each value exactly once — no invented
  // specialties (there is no Emergency / Cosmetic / Implants value in
  // the data) and none missing.
  assert.equal(SPECIALTY_DEFS.length, allSpecialties.length);
  for (const value of allSpecialties) {
    assert.ok(findSpecialtyByValue(value), `missing def for ${value}`);
  }
  const slugs = SPECIALTY_DEFS.map((d) => d.slug);
  assert.equal(new Set(slugs).size, slugs.length, "slugs must be unique");
});

test("slugs are the slugified stored values and round-trip", () => {
  for (const def of SPECIALTY_DEFS) {
    assert.equal(def.slug, slugify(def.value), def.value);
    assert.equal(findSpecialtyBySlug(def.slug), def);
  }
  assert.equal(findSpecialtyBySlug("emergency"), undefined);
  assert.equal(findSpecialtyBySlug("cosmetic-dentistry"), undefined);
  assert.equal(findSpecialtyBySlug("dental-implants"), undefined);
  assert.equal(findSpecialtyBySlug(""), undefined);
});

test("launch metros are exactly the five WP-4 metros", () => {
  assert.equal(SPECIALTY_LAUNCH_METROS.length, 5);
  assert.equal(isSpecialtyLaunchMetro("DC", "washington"), true);
  assert.equal(isSpecialtyLaunchMetro("TX", "houston"), true);
  assert.equal(isSpecialtyLaunchMetro("IL", "chicago"), true);
  assert.equal(isSpecialtyLaunchMetro("FL", "miami"), true);
  assert.equal(isSpecialtyLaunchMetro("TX", "dallas"), true);
  assert.equal(isSpecialtyLaunchMetro("tx", "houston"), true, "state code is case-insensitive");
  // Same state, non-launch city; same city name, wrong state.
  assert.equal(isSpecialtyLaunchMetro("TX", "austin"), false);
  assert.equal(isSpecialtyLaunchMetro("MO", "washington"), false);
  assert.equal(isSpecialtyLaunchMetro("FL", "orlando"), false);
  assert.equal(isSpecialtyLaunchMetro("NY", "new-york"), false);
});

test("depth gate is the plan's >=10 listings", () => {
  assert.equal(SPECIALTY_MIN_LISTINGS, 10);
});

test("specialty page paths follow /dentists/[state]/[city]/[specialty]", () => {
  assert.equal(
    specialtyPagePath("IL", "Chicago", "Orthodontics"),
    "/dentists/illinois/chicago/orthodontics"
  );
  assert.equal(
    specialtyPagePath("FL", "Miami", "Pediatric Dentistry"),
    "/dentists/florida/miami/pediatric-dentistry"
  );
  assert.equal(
    specialtyPagePath("DC", "Washington", "Oral Surgery"),
    "/dentists/district-of-columbia/washington/oral-surgery"
  );
});

const chicagoOrthoStats: SpecialtyPageStats = {
  count: 21,
  cityTotal: 1040,
  acceptingCount: 9,
  topRated: { name: "Example Orthodontics", rating: 4.8, reviewCount: 187 },
};

test("context lines print only the supplied real numbers", () => {
  const def = findSpecialtyBySlug("orthodontics")!;
  const lines = specialtyContextLines(def, "Chicago", "IL", chicagoOrthoStats);
  assert.equal(lines.length, 3);
  assert.match(lines[0], /21 orthodontists are listed in Chicago, IL/);
  assert.match(lines[0], /2% of the 1,040 dentist listings/);
  assert.match(lines[1], /9 of them are marked as accepting new patients/);
  assert.match(lines[2], /Example Orthodontics/);
  assert.match(lines[2], /4\.8 out of 5 from 187 reviews/);
});

test("context lines omit accepting/top-rated lines when the data has none", () => {
  const def = findSpecialtyBySlug("endodontics")!;
  const lines = specialtyContextLines(def, "Dallas", "TX", {
    count: 4,
    cityTotal: 198,
    acceptingCount: 0,
    topRated: null,
  });
  assert.equal(lines.length, 1);
  assert.match(lines[0], /4 endodontists are listed in Dallas, TX/);
});

test("FAQs are 4-5, data-only, and never invent prices, services or availability promises", () => {
  const def = findSpecialtyBySlug("orthodontics")!;
  const faqs = specialtyFaqs(def, "Chicago", "IL", chicagoOrthoStats);
  assert.equal(faqs.length, 5);
  assert.match(faqs[0].question, /How many orthodontists are listed in Chicago\?/);
  assert.match(faqs[0].answer, /lists 21 orthodontists in Chicago, IL, out of 1,040/);
  assert.match(faqs[1].answer, /9 of the 21 orthodontists/);
  assert.match(faqs[3].answer, /Example Orthodontics/);
  assert.match(faqs[2].question, /How do I choose an orthodontist in Chicago\?/);
  assert.match(faqs[4].question, /I am an orthodontist in Chicago\. How do I claim my listing\?/);
  const allText = faqs.map((f) => `${f.question} ${f.answer}`).join(" ");
  for (const banned of ["$", "cost", "price", "insurance", "emergency", "same-day", "guarantee"]) {
    assert.ok(!allText.toLowerCase().includes(banned), `FAQ text must not mention "${banned}"`);
  }
});

test("FAQs drop to 4 without a top-rated listing and state the zero-accepting case plainly", () => {
  const def = findSpecialtyBySlug("pediatric-dentistry")!;
  const faqs = specialtyFaqs(def, "Dallas", "TX", {
    count: 1,
    cityTotal: 198,
    acceptingCount: 0,
    topRated: null,
  });
  assert.equal(faqs.length, 4);
  assert.match(faqs[1].answer, /None of the pediatric dentists listed in Dallas/);
  assert.match(faqs[2].question, /How do I choose a pediatric dentist in Dallas\?/);
});

test("meta description stays within the site's 160-character convention", () => {
  const withCount = specialtyMetaDescription("Orthodontists", "Chicago", "IL", 21);
  assert.ok(withCount.length <= 160, withCount);
  assert.match(withCount, /Compare 21 orthodontists in Chicago, IL/);
  const withoutCount = specialtyMetaDescription("Periodontists", "Washington", "DC");
  assert.ok(withoutCount.length <= 160, withoutCount);
});

test("breadcrumb schema is Home -> State -> City -> Specialty with the city linked", () => {
  const ld = specialtyBreadcrumbJsonLd({ stateCode: "IL", city: "Chicago", label: "Orthodontists" });
  const items = ld.itemListElement as { name: string; item?: string }[];
  assert.equal(items.length, 4);
  assert.equal(items[0].name, "Home");
  assert.equal(items[1].name, "Dentists in Illinois");
  assert.equal(items[2].name, "Dentists in Chicago, IL");
  assert.equal(items[2].item, "https://www.usdentistsdirectory.com/dentists/illinois/chicago");
  assert.equal(items[3].name, "Orthodontists in Chicago, IL");
  assert.equal(items[3].item, undefined, "current page carries no item URL");
});
