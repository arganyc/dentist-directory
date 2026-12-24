import assert from "node:assert/strict";
import test from "node:test";

import type { Dentist } from "../src/lib/dentists.ts";
import {
  isPilotProfileState,
  pilotProfileCity,
  profileFaqs,
  profileLocalContextLines,
  type ProfileLocalContext,
} from "../src/lib/profile-enrichment.ts";
import { cityFaqJsonLd } from "../src/lib/city-seo.ts";

test("pilot metros are exactly DC Washington, Houston, Chicago", () => {
  assert.equal(pilotProfileCity("DC", "washington")?.citySlug, "washington");
  assert.equal(pilotProfileCity("TX", "houston")?.citySlug, "houston");
  assert.equal(pilotProfileCity("IL", "chicago")?.citySlug, "chicago");
  // Same state, different city: not a pilot.
  assert.equal(pilotProfileCity("TX", "dallas"), undefined);
  assert.equal(pilotProfileCity("IL", "springfield"), undefined);
  // Same city name, wrong state: not a pilot.
  assert.equal(pilotProfileCity("MO", "washington"), undefined);
  assert.equal(pilotProfileCity(undefined, "houston"), undefined);
  assert.equal(pilotProfileCity("TX", undefined), undefined);
});

test("pilot state pre-gate covers only DC, TX, IL", () => {
  for (const code of ["DC", "TX", "IL", "dc", "tx", "il"]) {
    assert.equal(isPilotProfileState(code), true, code);
  }
  for (const code of ["FL", "CA", "VA", "", undefined]) {
    assert.equal(isPilotProfileState(code), false, String(code));
  }
});

test("local context lines use only the counts and fields provided", () => {
  const d = dentistFixture({ acceptingNewPatients: true, yearsExperience: 12 });
  const lines = profileLocalContextLines(d, contextFixture());
  assert.equal(lines.length, 3);
  assert.match(lines[0], /one of 1,040 dentists listed in Chicago, IL/);
  assert.match(lines[0], /one of 812 listed under General Dentistry/);
  assert.match(lines[1], /12\+ years in practice/);
  assert.match(lines[2], /accepting new patients/);
});

test("local context lines omit missing data instead of inventing it", () => {
  const d = dentistFixture(); // accepting=false, years=0
  const lines = profileLocalContextLines(d, contextFixture({ specialtyTotal: 1 }));
  assert.equal(lines.length, 1);
  assert.match(lines[0], /the only listing under General Dentistry in the city/);
  const noCounts = profileLocalContextLines(d, contextFixture({ cityTotal: 0, specialtyTotal: 0 }));
  assert.equal(noCounts.length, 0);
});

test("FAQs answer from listed fields: location, specialty, contact, accepting, claim", () => {
  const d = dentistFixture({ acceptingNewPatients: true });
  const faqs = profileFaqs(d, contextFixture());
  assert.equal(faqs.length, 5);
  assert.match(faqs[0].answer, /123 Main St, Chicago, IL 60601/);
  assert.match(faqs[1].answer, /one of 812 General Dentistry listings/);
  assert.match(faqs[2].answer, /312-555-0100/);
  assert.match(faqs[2].answer, /accepting new patients/);
  assert.match(faqs[3].answer, /According to this listing, yes/);
  assert.match(faqs[4].question, /Is this your practice\?/);
  assert.match(faqs[4].answer, /claim the listing free/);
});

test("FAQs degrade honestly: no phone drops contact, not-accepting is stated, claimed flips the claim answer", () => {
  const d = dentistFixture({ phone: "", isClaimed: true });
  const faqs = profileFaqs(d, contextFixture());
  assert.equal(faqs.length, 4);
  assert.ok(!faqs.some((f) => f.question.includes("make an appointment")));
  const accepting = faqs.find((f) => f.question.includes("accepting new patients"));
  assert.match(accepting!.answer, /does not currently show/);
  const claim = faqs[faqs.length - 1];
  assert.match(claim.question, /Has this listing been claimed\?/);
  assert.match(claim.answer, /has been claimed/);
});

test("FAQ answers never invent ratings, reviews, hours or booking", () => {
  const d = dentistFixture({ rating: 5, reviewCount: 25 });
  const rendered = JSON.stringify(profileFaqs(d, contextFixture())).toLowerCase();
  for (const banned of ["rating", "review", "stars", "open until", "book online", "insurance"]) {
    assert.ok(!rendered.includes(banned), `FAQ must not mention ${banned}`);
  }
});

test("profile FAQs feed the shared FAQPage schema builder", () => {
  const faqs = profileFaqs(dentistFixture(), contextFixture());
  const ld = cityFaqJsonLd(faqs) as {
    "@type": string;
    mainEntity: { "@type": string; name: string; acceptedAnswer: { text: string } }[];
  };
  assert.equal(ld["@type"], "FAQPage");
  assert.equal(ld.mainEntity.length, faqs.length);
  assert.equal(ld.mainEntity[0].name, faqs[0].question);
  assert.equal(ld.mainEntity[0].acceptedAnswer.text, faqs[0].answer);
});

function contextFixture(overrides: Partial<ProfileLocalContext> = {}): ProfileLocalContext {
  return {
    canonicalCity: "Chicago",
    canonicalCitySlug: "chicago",
    cityTotal: 1040,
    specialtyTotal: 812,
    otherCities: [{ name: "Springfield", total: 40 }],
    ...overrides,
  };
}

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
