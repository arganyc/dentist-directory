import assert from "node:assert/strict";
import test from "node:test";

import {
  cityBreadcrumbJsonLd,
  cityItemListJsonLd,
  cityMetaDescription,
  cityPagePath,
  profileBreadcrumbJsonLd,
  SITE_URL,
  statePagePath,
} from "../src/lib/city-seo.ts";
import { getCityContent } from "../src/lib/city-content.ts";
import type { Dentist } from "../src/lib/dentists.ts";

test("schema host is the canonical www host", () => {
  assert.equal(SITE_URL, "https://www.usdentistsdirectory.com");
});

test("city paths use canonical state and city slugs", () => {
  assert.equal(statePagePath("IL"), "/dentists/illinois");
  assert.equal(cityPagePath("IL", "Chicago"), "/dentists/illinois/chicago");
  assert.equal(cityPagePath("DC", "Washington"), "/dentists/district-of-columbia/washington");
  assert.equal(cityPagePath("TX", "Houston"), "/dentists/texas/houston");
});

test("generated city meta descriptions stay within 160 characters", () => {
  for (const total of [undefined, 1, 1040, 120131]) {
    const description = cityMetaDescription("Chicago", "IL", total);
    assert.ok(description.length <= 160, `${description.length} chars`);
    assert.match(description, /Chicago, IL/);
  }
});

test("city breadcrumb is Home -> State -> City with www item URLs", () => {
  const ld = cityBreadcrumbJsonLd({ stateCode: "TX", city: "Houston" }) as {
    itemListElement: { position: number; name: string; item?: string }[];
  };
  assert.equal(ld.itemListElement.length, 3);
  assert.equal(ld.itemListElement[0].item, "https://www.usdentistsdirectory.com/");
  assert.equal(ld.itemListElement[1].item, "https://www.usdentistsdirectory.com/dentists/texas");
  assert.equal(ld.itemListElement[2].item, undefined);
});

test("profile breadcrumb is Home -> State -> City -> Profile", () => {
  const ld = profileBreadcrumbJsonLd(dentistFixture()) as unknown as {
    itemListElement: { position: number; name: string; item?: string }[];
  };
  assert.ok(ld);
  assert.equal(ld.itemListElement.length, 4);
  assert.equal(
    ld.itemListElement[2].item,
    "https://www.usdentistsdirectory.com/dentists/illinois/chicago"
  );
  assert.equal(ld.itemListElement[3].name, "Example Dentist");
});

test("city ItemList positions continue across pages and use www URLs", () => {
  const dentists = [dentistFixture(), dentistFixture({ id: "2", slug: "second-2" })];
  const ld = cityItemListJsonLd({
    stateCode: "IL",
    city: "Chicago",
    dentists,
    total: 1040,
    startPosition: 21,
  }) as { numberOfItems: number; itemListElement: { position: number; url: string }[] };
  assert.equal(ld.numberOfItems, 1040);
  assert.equal(ld.itemListElement[0].position, 21);
  assert.equal(ld.itemListElement[1].position, 22);
  assert.ok(ld.itemListElement[0].url.startsWith("https://www.usdentistsdirectory.com/dentists/"));
});

test("pilot city content is published with filled slots (WP-1)", () => {
  // WP-1: the three pilot entries are published with authored content —
  // no TODO placeholders may remain in any rendered field.
  for (const [stateSlug, citySlug] of [
    ["district-of-columbia", "washington"],
    ["texas", "houston"],
    ["illinois", "chicago"],
  ] as const) {
    const entry = getCityContent(stateSlug, citySlug);
    assert.ok(entry, `${stateSlug}/${citySlug} should be published`);
    assert.ok(entry.metaDescription.length <= 160);
    assert.ok(entry.faqs.length >= 3);
    const rendered = JSON.stringify(entry);
    assert.ok(!rendered.includes("TODO"), `${stateSlug}/${citySlug} still has TODO slots`);
  }
});

function dentistFixture(overrides: Partial<Dentist> = {}): Dentist {
  return {
    id: "1234567890",
    slug: "example-dentist-1234567890",
    name: "Example Dentist",
    credentials: "DDS",
    specialty: "General Dentistry",
    practiceName: "Example Dental",
    address: {
      street: "123 Main St",
      city: "Chicago",
      state: "Illinois",
      stateCode: "IL",
      zip: "60601",
    },
    phone: "312-555-0100",
    email: "",
    website: "",
    rating: 0,
    reviewCount: 0,
    acceptingNewPatients: false,
    yearsExperience: 0,
    bio: "",
    education: [],
    languages: [],
    insurance: [],
    hours: [],
    isPremium: false,
    ...overrides,
  };
}
