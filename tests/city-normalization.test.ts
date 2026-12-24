import assert from "node:assert/strict";
import test from "node:test";

import {
  cityMergeKey,
  findCityBySlug,
  groupCityRows,
  normalizedCityKey,
} from "../src/lib/city-normalization.ts";

test("normalized key folds spacing, punctuation and case", () => {
  assert.equal(normalizedCityKey("Los Angeles"), normalizedCityKey("Losangeles"));
  assert.equal(normalizedCityKey("los-angeles"), normalizedCityKey("Los Angeles"));
  assert.equal(normalizedCityKey("Coeur D'Alene"), normalizedCityKey("Coeur D Alene"));
  assert.equal(normalizedCityKey("O'Fallon"), normalizedCityKey("O Fallon"));
});

test("normalized key expands whole-token abbreviations", () => {
  assert.equal(normalizedCityKey("Ft Worth"), normalizedCityKey("Fort Worth"));
  assert.equal(normalizedCityKey("Ft. Carson"), normalizedCityKey("Fort Carson"));
  assert.equal(normalizedCityKey("St. Paul"), normalizedCityKey("Saint Paul"));
  assert.equal(normalizedCityKey("Mt. Vernon"), normalizedCityKey("Mount Vernon"));
  assert.equal(normalizedCityKey("W Sacramento"), normalizedCityKey("West Sacramento"));
  assert.equal(normalizedCityKey("N Little Rock"), normalizedCityKey("North Little Rock"));
  assert.equal(normalizedCityKey("Stone Mtn."), normalizedCityKey("Stone Mountain"));
  assert.equal(normalizedCityKey("Arlington Hts"), normalizedCityKey("Arlington Heights"));
  assert.equal(normalizedCityKey("Shelby Twp"), normalizedCityKey("Shelby Township"));
  assert.equal(normalizedCityKey("Ft Walton Bch"), normalizedCityKey("Fort Walton Beach"));
  assert.equal(normalizedCityKey("So Burlington"), normalizedCityKey("South Burlington"));
});

test("distinct real cities keep distinct keys", () => {
  assert.notEqual(normalizedCityKey("Chico"), normalizedCityKey("Chino"));
  assert.notEqual(normalizedCityKey("Sonoma"), normalizedCityKey("Sonora"));
  assert.notEqual(normalizedCityKey("Prescott"), normalizedCityKey("Prescott Valley"));
  assert.notEqual(normalizedCityKey("Miami"), normalizedCityKey("Miami Beach"));
  assert.notEqual(normalizedCityKey("East Hartford"), normalizedCityKey("West Hartford"));
  assert.notEqual(normalizedCityKey("Charles Town"), normalizedCityKey("Charleston"));
  assert.notEqual(normalizedCityKey("Clinton"), normalizedCityKey("Clinton Township"));
  assert.notEqual(normalizedCityKey("North Attleboro"), normalizedCityKey("South Attleboro"));
});

test("reviewed aliases resolve misspellings and truncations to the canonical key", () => {
  assert.equal(cityMergeKey("CA", "Castrol Valley"), cityMergeKey("CA", "Castro Valley"));
  assert.equal(cityMergeKey("CA", "castrol-valley"), cityMergeKey("CA", "castro-valley"));
  assert.equal(cityMergeKey("CA", "San Jjose"), cityMergeKey("CA", "San Jose"));
  assert.equal(cityMergeKey("CA", "Coaling"), cityMergeKey("CA", "Coalinga"));
  assert.equal(cityMergeKey("CA", "La"), cityMergeKey("CA", "Los Angeles"));
  assert.equal(cityMergeKey("CA", "Bakersfield (and Vicinity)"), cityMergeKey("CA", "Bakersfield"));
  assert.equal(cityMergeKey("HI", "Honolul"), cityMergeKey("HI", "Honolulu"));
  assert.equal(cityMergeKey("NY", "Ny"), cityMergeKey("NY", "New York"));
  assert.equal(cityMergeKey("TX", "Lackland Afb"), cityMergeKey("TX", "Jbsa Lackland"));
  assert.equal(cityMergeKey("TX", "Lackland"), cityMergeKey("TX", "Jbsa Lackland Afb"));
  assert.equal(cityMergeKey("WA", "Jblm"), cityMergeKey("WA", "Joint Base Lewis McChord"));
});

test("aliases are scoped to their state", () => {
  // "La" is only an alias for Los Angeles in CA data; anywhere else it is
  // just its own key.
  assert.notEqual(cityMergeKey("TX", "La"), cityMergeKey("CA", "Los Angeles"));
  assert.equal(cityMergeKey("TX", "La"), normalizedCityKey("La"));
});

test("groupCityRows merges variants and sums their listings", () => {
  const groups = groupCityRows("CA", [
    { city: "Los Angeles", total: 1021 },
    { city: "Losangeles", total: 1 },
    { city: "La", total: 2 },
    { city: "Chico", total: 40 },
    { city: "Chino", total: 25 },
  ]);
  assert.equal(groups.length, 3);
  const la = groups.find((g) => g.canonicalSlug === "los-angeles");
  assert.ok(la);
  assert.equal(la.total, 1024);
  assert.equal(la.displayName, "Los Angeles");
  assert.deepEqual(new Set(la.variants), new Set(["Los Angeles", "Losangeles", "La"]));
});

test("groupCityRows merges punctuation variants that share a slug", () => {
  const groups = groupCityRows("CO", [
    { city: "Fort Carson", total: 5 },
    { city: "Ft Carson", total: 3 },
    { city: "Ft. Carson", total: 2 },
  ]);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].total, 10);
  assert.equal(groups[0].displayName, "Fort Carson");
  assert.equal(groups[0].canonicalSlug, "fort-carson");
});

test("groupCityRows display name prefers the highest-count spelling", () => {
  const groups = groupCityRows("MN", [
    { city: "Saint Paul", total: 324 },
    { city: "St Paul", total: 9 },
    { city: "St. Paul", total: 3 },
  ]);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].displayName, "Saint Paul");
  assert.equal(groups[0].total, 336);
});

test("findCityBySlug resolves canonical, variant and key forms", () => {
  const cities = groupCityRows("MN", [
    { city: "St Paul", total: 12 },
    { city: "Minneapolis", total: 666 },
  ]);
  assert.equal(findCityBySlug("MN", cities, "st-paul")?.displayName, "St Paul");
  // A correctly spelled form with no raw row of its own still resolves
  // through the merge key.
  assert.equal(findCityBySlug("MN", cities, "saint-paul")?.displayName, "St Paul");
  assert.equal(findCityBySlug("MN", cities, "minneapolis")?.displayName, "Minneapolis");
  assert.equal(findCityBySlug("MN", cities, "rochester"), undefined);
});
