import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  directoryStats,
  FALLBACK_COVERAGE,
  NOT_INCLUDED_PREFIX,
  planFeatureLabel,
  PRACTICE_PLANS,
} from "../src/lib/practice-plans.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("free Basic plan includes none of the paid extras", () => {
  const basic = PRACTICE_PLANS.find((p) => p.name === "Basic");
  assert.ok(basic);
  const paidOnly = /featured|lead|photo|analytics|premium|spotlight/i;
  for (const f of basic.features.filter((f) => f.included)) {
    assert.doesNotMatch(f.text, paidOnly, `Basic should not include "${f.text}"`);
  }
});

test("a feature a plan lacks says so in words, not only with an icon", () => {
  assert.equal(
    planFeatureLabel({ included: false, text: "Featured placement" }),
    "Not included: Featured placement"
  );
  assert.equal(planFeatureLabel({ included: true, text: "Lead form" }), "Lead form");
  const page = read("src/app/pricing/page.tsx");
  assert.match(page, /sr-only">\{NOT_INCLUDED_PREFIX\}/);
  assert.equal(NOT_INCLUDED_PREFIX, "Not included: ");
});

test("paid plans keep their Stripe links and the free plan goes to /claim", () => {
  for (const p of PRACTICE_PLANS) {
    if (p.name === "Basic") {
      assert.equal(p.monthlyLink, "/claim");
      assert.equal(p.annualLink, "/claim");
    } else {
      assert.match(p.monthlyLink, /^https:\/\/buy\.stripe\.com\//);
      assert.match(p.annualLink, /^https:\/\/buy\.stripe\.com\//);
    }
  }
});

test("For Dentists stats come from directory counts, with no rating claim", () => {
  const stats = directoryStats({ dentists: 119_566, cities: 9_812, states: 51 });
  assert.deepEqual(
    stats.map((s) => s.value),
    ["119,566", "9,812", "51", "1 day"]
  );
  assert.equal(stats[2].label, "States + DC");
  assert.ok(stats.every((s) => !/★|rating/i.test(`${s.value} ${s.label}`)));

  const fallback = directoryStats(FALLBACK_COVERAGE);
  assert.deepEqual(fallback.map((s) => s.value), ["119,566", "1 day"]);

  const page = read("src/app/for-dentists/page.tsx");
  assert.doesNotMatch(page, /"20\+"|4\.8★|industry-leading|single biggest predictor/);
});

test("claim page shows no made-up search volume", () => {
  const page = read("src/app/claim/page.tsx");
  assert.doesNotMatch(page, /syntheticMonthlySearches|patients searched for dentists/);
});

test("claim form keeps its thank-you screen", () => {
  const form = read("src/app/claim/ClaimForm.tsx");
  assert.match(form, /status === "success"/);
  assert.match(form, /Submission received/);
});
