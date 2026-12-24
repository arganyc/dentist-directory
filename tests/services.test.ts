import assert from "node:assert/strict";
import test from "node:test";

import {
  serviceBreadcrumbJsonLd,
  serviceMetaDescription,
} from "../src/lib/city-seo.ts";
import {
  findServiceBySlug,
  parseClaimServices,
  SERVICE_DEFS,
  SERVICE_MIN_LISTINGS,
  serviceContextLines,
  serviceFaqs,
  serviceLabels,
  servicePagePath,
  type ServicePageStats,
} from "../src/lib/services.ts";
import { SPECIALTY_DEFS, SPECIALTY_MIN_LISTINGS } from "../src/lib/specialties.ts";

test("taxonomy covers the WP-5 service intents, each exactly once", () => {
  // The service intents the Local Ranking Plan measured or the claim
  // form is specified to offer. Slugs are the search-language URL
  // segment for the future service x city pages.
  const expected = [
    "emergency-dentistry",
    "dental-implants",
    "cosmetic-dentistry",
    "clear-aligners",
    "teeth-whitening",
    "veneers",
    "dentures",
    "root-canal",
    "wisdom-tooth-removal",
    "sedation-dentistry",
    "tmj-treatment",
    "family-dentistry",
  ];
  assert.deepEqual(
    SERVICE_DEFS.map((d) => d.slug),
    expected
  );
  for (const def of SERVICE_DEFS) {
    assert.match(def.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(def.label.length > 0);
    assert.ok(def.pageLabel.length > 0);
    assert.equal(findServiceBySlug(def.slug), def);
  }
});

test("service slugs never collide with specialty slugs", () => {
  // The fourth URL segment resolves specialty first, then service;
  // the namespaces must stay disjoint so no segment is ambiguous.
  const specialtySlugs = new Set(SPECIALTY_DEFS.map((d) => d.slug));
  for (const def of SERVICE_DEFS) {
    assert.ok(!specialtySlugs.has(def.slug), `collision on ${def.slug}`);
  }
});

test("the service gate is the WP-4 specialty gate", () => {
  assert.equal(SERVICE_MIN_LISTINGS, SPECIALTY_MIN_LISTINGS);
  assert.equal(SERVICE_MIN_LISTINGS, 10);
});

test("parseClaimServices treats the field as optional", () => {
  assert.deepEqual(parseClaimServices(undefined), []);
  assert.deepEqual(parseClaimServices(null), []);
  assert.deepEqual(parseClaimServices([]), []);
});

test("parseClaimServices validates, dedupes and orders by taxonomy", () => {
  assert.deepEqual(
    parseClaimServices(["dentures", "emergency-dentistry", "dentures", " veneers "]),
    ["emergency-dentistry", "veneers", "dentures"]
  );
  assert.throws(() => parseClaimServices("emergency-dentistry"), /list/);
  assert.throws(() => parseClaimServices(["emergency-dentistry", "braces"]), /Unknown service/);
  assert.throws(() => parseClaimServices([42]), /list/);
});

test("serviceLabels returns taxonomy-ordered labels for known slugs only", () => {
  assert.deepEqual(serviceLabels(["dentures", "emergency-dentistry", "nonsense"]), [
    "Emergency Dentistry",
    "Dentures",
  ]);
  assert.deepEqual(serviceLabels([]), []);
});

test("servicePagePath builds the canonical service URL", () => {
  assert.equal(
    servicePagePath("IL", "Chicago", "emergency-dentistry"),
    "/dentists/illinois/chicago/emergency-dentistry"
  );
  assert.equal(
    servicePagePath("FL", "Miami", "dental-implants"),
    "/dentists/florida/miami/dental-implants"
  );
});

const STATS: ServicePageStats = {
  count: 14,
  acceptingCount: 9,
  topRated: { name: "River North Dental", rating: 4.8, reviewCount: 212 },
};

test("service context lines report only the supplied claimed counts", () => {
  const def = findServiceBySlug("emergency-dentistry")!;
  const lines = serviceContextLines(def, "Chicago", "IL", STATS);
  assert.ok(lines[0].includes("14 claimed listings"));
  assert.ok(lines[0].includes("selected this service"));
  assert.ok(lines.some((l) => l.includes("9 of them are marked as accepting new patients")));
  assert.ok(lines.some((l) => l.includes("River North Dental")));
  // The emergency safety line appears for emergency dentistry only.
  assert.ok(lines.some((l) => l.includes("breathing or swallowing")));
  const implants = findServiceBySlug("dental-implants")!;
  const implantLines = serviceContextLines(implants, "Miami", "FL", STATS);
  assert.ok(!implantLines.some((l) => l.includes("breathing or swallowing")));
});

test("service FAQs are honest about the list being claimed practices", () => {
  const def = findServiceBySlug("dental-implants")!;
  const faqs = serviceFaqs(def, "Miami", "FL", STATS);
  assert.equal(faqs.length, 5);
  // First answer discloses the basis of the list.
  assert.ok(faqs[0].answer.includes("claimed practices"));
  assert.ok(faqs[0].answer.includes("may offer"));
  // The claim FAQ states the go-live gate.
  const claimFaq = faqs[faqs.length - 1];
  assert.ok(claimFaq.answer.includes(String(SERVICE_MIN_LISTINGS)));
  // No invented prices, figures or promises anywhere in the copy.
  const allText = [...faqs.map((f) => `${f.question} ${f.answer}`), ...serviceContextLines(def, "Miami", "FL", STATS)].join(" ");
  assert.ok(!allText.includes("$"), "no prices");
  assert.ok(!/24\/7|same-day|guarantee|best in/i.test(allText), "no promises or superlatives");
});

test("service meta descriptions stay within 160 characters", () => {
  for (const def of SERVICE_DEFS) {
    for (const count of [undefined, 10, 1234]) {
      const desc = serviceMetaDescription(def.pageLabel, "Winston-Salem", "NC", count);
      assert.ok(desc.length <= 160, `${def.slug}/${count}: ${desc.length} chars`);
    }
  }
});

test("service breadcrumb is Home -> State -> City -> Service", () => {
  const ld = serviceBreadcrumbJsonLd({
    stateCode: "IL",
    city: "Chicago",
    pageLabel: "Emergency Dentists",
  }) as { itemListElement: { name: string; item?: string }[] };
  assert.deepEqual(
    ld.itemListElement.map((i) => i.name),
    ["Home", "Dentists in Illinois", "Dentists in Chicago, IL", "Emergency Dentists in Chicago, IL"]
  );
  assert.equal(ld.itemListElement[2].item, "https://www.usdentistsdirectory.com/dentists/illinois/chicago");
  assert.equal(ld.itemListElement[3].item, undefined);
});
