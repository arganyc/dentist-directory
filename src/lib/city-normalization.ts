/**
 * City normalisation for the directory layer (WP-2, plan item 1.2).
 *
 * The dentists table stores raw NPI city strings, so one real city often
 * exists as several spellings: "Los Angeles" and "Losangeles", "Fort Worth"
 * and "Ft Worth", "St. Paul" and "Saint Paul", plus outright misspellings
 * ("San Jjose", "Castrol Valley") and truncations ("Coaling"). Before WP-2
 * each spelling was its own city page, its own sitemap decision, and its own
 * slice of crawl budget — and punctuation variants ("Ft. Carson",
 * "Coeur D'Alene") were not even reachable, because the city page resolved
 * slugs back to names by exact string match.
 *
 * This module groups raw city strings into canonical cities:
 *
 * - `normalizedCityKey` folds case, punctuation, spacing and a small set of
 *   whole-token abbreviations (Ft -> Fort, Mt -> Mount, St -> Saint,
 *   W -> West, Hts -> Heights, Twp -> Township, ...) into one comparison
 *   key. Strings that differ only in those ways share a key.
 * - `CITY_ALIASES` covers what key folding cannot: misspellings,
 *   truncations and garbage suffixes found in the live data. Every entry
 *   was generated from the actual per-state city inventory on 2026-12-23,
 *   hand-reviewed against real US place names (a variant that is a
 *   distinct real city — Chico vs Chino, Prescott vs Prescott Valley,
 *   Charles Town vs Charleston — is never aliased), and verified against
 *   live listing counts (variant counts were 0–6 against a dominant
 *   canonical city in every case). The value is the canonical city's
 *   merge key, i.e. `normalizedCityKey` of its canonical name.
 * - `groupCityRows` applies both to (raw city, count) rows and picks the
 *   canonical display name: the variant with the most listings, then the
 *   longest form, then alphabetical — deterministic for a given dataset.
 *
 * Pure functions only (no server-only imports), following ./blog-seo and
 * ./city-seo, so the grouping can be unit-tested directly.
 */
import { slugify } from "./dentists";

/**
 * Whole-token abbreviations expanded before comparison. Tokens only: "St"
 * in "St. Louis" expands, the "st" inside "Sterling" never can. Expanding
 * is grouping-only — display names always keep a real raw spelling.
 */
const TOKEN_EXPANSIONS: Record<string, string> = {
  w: "west",
  e: "east",
  n: "north",
  s: "south",
  so: "south",
  mt: "mount",
  ft: "fort",
  st: "saint",
  ste: "sainte",
  bch: "beach",
  mtn: "mountain",
  hts: "heights",
  twp: "township",
};

/**
 * Comparison key for a city name or slug: slugify, split into tokens,
 * expand abbreviations, concatenate. "Los Angeles", "Losangeles" and
 * "los-angeles" all produce "losangeles".
 */
export function normalizedCityKey(cityNameOrSlug: string): string {
  return slugify(cityNameOrSlug)
    .split("-")
    .filter(Boolean)
    .map((token) => TOKEN_EXPANSIONS[token] ?? token)
    .join("");
}

/**
 * Reviewed misspelling/truncation aliases, keyed by
 * `${stateCode}:${variantSlug}`, valued by the canonical city's merge key
 * (the trailing comment names the canonical city's slug). Generated from
 * the 2026-12-23 live inventory; see the module header for the review
 * rules. Additions need the same evidence: the variant exists in the data,
 * it is not a distinct real city, and its listings belong to the canonical
 * city.
 */
export const CITY_ALIASES: Record<string, string> = {
  "AL:montogmery": "montgomery", // -> montgomery
  "AL:vestavia": "vestaviahills", // -> vestavia-hills
  "AZ:lake-havasu": "lakehavasucity", // -> lake-havasu-city
  "AZ:suprise": "surprise", // -> surprise
  "CA:bakersfield-and-vicinity": "bakersfield", // -> bakersfield
  "CA:castrol-valley": "castrovalley", // -> castro-valley
  "CA:coaling": "coalinga", // -> coalinga
  "CA:la": "losangeles", // -> los-angeles
  "CA:la-canada": "lacanadaflintridge", // -> la-canada-flintridge
  "CA:san-jjose": "sanjose", // -> san-jose
  "DE:willmington": "wilmington", // -> wilmington
  "FL:bredenton": "bradenton", // -> bradenton
  "FL:gainsville": "gainesville", // -> gainesville
  "GA:fort-benning-ga": "fortbenning", // -> fort-benning
  "HI:hionolulu": "honolulu", // -> honolulu
  "HI:honolul": "honolulu", // -> honolulu
  "IN:terra-haute": "terrehaute", // -> terre-haute
  "KS:wichtia": "wichita", // -> wichita
  "KS:witchita": "wichita", // -> wichita
  "KY:louisviile": "louisville", // -> louisville
  "LA:berksdale-afb": "barksdaleafb", // -> barksdale-afb
  "MD:baltiomre": "baltimore", // -> baltimore
  "MD:ellicott": "ellicottcity", // -> ellicott-city
  "MD:riverdale": "riverdalepark", // -> riverdale-park
  "MN:inver-grove": "invergroveheights", // -> inver-grove-heights
  "MN:mineapolis": "minneapolis", // -> minneapolis
  "MN:mound-view": "moundsview", // -> mounds-view
  "MO:weldon-springs": "weldonspring", // -> weldon-spring
  "MS:gulport": "gulfport", // -> gulfport
  "MS:hattisburg": "hattiesburg", // -> hattiesburg
  "NC:charlottte": "charlotte", // -> charlotte
  "NE:llincoln": "lincoln", // -> lincoln
  "NJ:evenel": "avenel", // -> avenel
  "NM:cub": "cuba", // -> cuba
  "NY:buffap": "buffalo", // -> buffalo
  "NY:new-yrok": "newyork", // -> new-york
  "NY:ny": "newyork", // -> new-york
  "OH:centerville-finance": "centerville", // -> centerville
  "OH:cicinnati": "cincinnati", // -> cincinnati
  "OH:oberln": "oberlin", // -> oberlin
  "OK:midwest-city-ok-73110": "midwestcity", // -> midwest-city
  "OK:okalahoma-city": "oklahomacity", // -> oklahoma-city
  "PA:hazelton": "hazleton", // -> hazleton
  "PA:phila": "philadelphia", // -> philadelphia
  "TN:koxville": "knoxville", // -> knoxville
  "TX:hosuton": "houston", // -> houston
  "TX:jbsa-lackland-afb": "jbsalackland", // -> jbsa-lackland
  "TX:kingwod": "kingwood", // -> kingwood
  "TX:lackland": "jbsalackland", // -> jbsa-lackland
  "TX:lackland-a-f-b": "jbsalackland", // -> jbsa-lackland
  "TX:lackland-afb": "jbsalackland", // -> jbsa-lackland
  "TX:san-antoniot": "sanantonio", // -> san-antonio
  "UT:cottonwoods-heights": "cottonwoodheights", // -> cottonwood-heights
  "UT:lehl": "lehi", // -> lehi
  "UT:west-valley": "westvalleycity", // -> west-valley-city
  "VA:arlongton": "arlington", // -> arlington
  "VA:norfok": "norfolk", // -> norfolk
  "VA:purcellveill": "purcellville", // -> purcellville
  "WA:jblm": "jointbaselewismcchord", // -> joint-base-lewis-mcchord
  "WA:puyllup": "puyallup", // -> puyallup
  "WA:seatlle": "seattle", // -> seattle
};

/**
 * The merge key identifying one canonical city inside a state: the
 * reviewed alias target when the city's slug is a known misspelling or
 * truncation, otherwise its normalized key. Accepts a raw city name or a
 * URL slug — slugify makes the two indistinguishable to the key.
 */
export function cityMergeKey(stateCode: string, cityNameOrSlug: string): string {
  const slug = slugify(cityNameOrSlug);
  return CITY_ALIASES[`${stateCode.toUpperCase()}:${slug}`] ?? normalizedCityKey(slug);
}

export type CityRow = { city: string; total: number };

export type CanonicalCity = {
  /** Merge key shared by every raw variant in the group. */
  mergeKey: string;
  /** Canonical display name: the raw spelling with the most listings. */
  displayName: string;
  /** Canonical URL slug, slugify(displayName). */
  canonicalSlug: string;
  /** Every raw city string in the group, as stored in the data. */
  variants: string[];
  /** Summed listing count across all variants. */
  total: number;
};

/**
 * Group one state's (raw city, count) rows into canonical cities.
 * Display-name choice is deterministic: most listings, then longest
 * spelling, then alphabetical.
 */
export function groupCityRows(stateCode: string, rows: CityRow[]): CanonicalCity[] {
  const groups = new Map<string, CityRow[]>();
  for (const row of rows) {
    if (!row.city) continue;
    const mergeKey = cityMergeKey(stateCode, row.city);
    const bucket = groups.get(mergeKey);
    if (bucket) bucket.push(row);
    else groups.set(mergeKey, [row]);
  }

  const cities: CanonicalCity[] = [];
  for (const [mergeKey, bucket] of groups) {
    const ranked = [...bucket].sort(
      (a, b) => b.total - a.total || b.city.length - a.city.length || a.city.localeCompare(b.city)
    );
    const displayName = ranked[0].city;
    cities.push({
      mergeKey,
      displayName,
      canonicalSlug: slugify(displayName),
      variants: bucket.map((r) => r.city),
      total: bucket.reduce((sum, r) => sum + r.total, 0),
    });
  }
  return cities;
}

/**
 * Find the canonical city for a requested URL slug within a state's
 * grouped cities: by canonical slug, by any variant's slug, or by merge
 * key (which also resolves correctly-spelled forms that happen to have
 * no raw row of their own, e.g. /dentists/minnesota/saint-paul when only
 * "St Paul" rows exist).
 */
export function findCityBySlug(
  stateCode: string,
  cities: CanonicalCity[],
  slug: string
): CanonicalCity | undefined {
  const byCanonical = cities.find((c) => c.canonicalSlug === slug);
  if (byCanonical) return byCanonical;
  const byVariant = cities.find((c) => c.variants.some((v) => slugify(v) === slug));
  if (byVariant) return byVariant;
  const mergeKey = cityMergeKey(stateCode, slug);
  return cities.find((c) => c.mergeKey === mergeKey);
}
