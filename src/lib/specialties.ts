/**
 * Specialty layer for the directory (WP-4, Local Ranking Plan Phase 3).
 *
 * The dentists table stores exactly one specialty string per listing.
 * The complete set of stored values is the eight in `allSpecialties`
 * (./dentists) — verified against the live dataset on 2026-12-23: the
 * national counts of the eight values sum to the full dataset size
 * (120,131), so no other specialty strings exist. In particular there
 * is NO "Emergency", "Cosmetic" or "Implants" specialty in the data:
 * those search terms cannot be served by a specialty-filtered page and
 * this module does not invent them. (Emergency intent is covered by the
 * city hubs' authored emergency sections from WP-1.)
 *
 * This module maps each stored value to its search-language URL slug
 * and practitioner labels, defines the launch gates (launch metros +
 * minimum listings), and builds the data-derived FAQ / local-context
 * copy for specialty x city pages. Every number the builders print
 * comes from the caller-supplied counts computed from the live data;
 * nothing here estimates, prices, or rates anything itself.
 *
 * Pure functions only (no server-only imports), following ./blog-seo,
 * ./city-seo and ./city-normalization, so it can be unit-tested
 * directly.
 */
import { slugify, stateNameByCode, type Specialty } from "./dentists";
import type { CityFaq } from "./city-content";

export type SpecialtyDef = {
  /** Exact specialty string as stored in the dentists table. */
  value: Specialty;
  /** Search-language URL slug (the final segment of the page path). */
  slug: string;
  /** Plural practitioner label: "Orthodontists". */
  label: string;
  /** Singular practitioner label: "Orthodontist". */
  singular: string;
};

/**
 * Stored value -> search-language slug and labels. The slugs are the
 * slugified stored values; they are spelled out here so the mapping is
 * reviewed data, not a runtime guess.
 */
export const SPECIALTY_DEFS: SpecialtyDef[] = [
  { value: "General Dentistry", slug: "general-dentistry", label: "General Dentists", singular: "General Dentist" },
  { value: "Orthodontics", slug: "orthodontics", label: "Orthodontists", singular: "Orthodontist" },
  { value: "Pediatric Dentistry", slug: "pediatric-dentistry", label: "Pediatric Dentists", singular: "Pediatric Dentist" },
  { value: "Endodontics", slug: "endodontics", label: "Endodontists", singular: "Endodontist" },
  { value: "Periodontics", slug: "periodontics", label: "Periodontists", singular: "Periodontist" },
  { value: "Oral Surgery", slug: "oral-surgery", label: "Oral Surgeons", singular: "Oral Surgeon" },
  { value: "Prosthodontics", slug: "prosthodontics", label: "Prosthodontists", singular: "Prosthodontist" },
  { value: "Dental Public Health", slug: "dental-public-health", label: "Dental Public Health Dentists", singular: "Dental Public Health Dentist" },
];

export function findSpecialtyBySlug(slug: string): SpecialtyDef | undefined {
  return SPECIALTY_DEFS.find((d) => d.slug === slug);
}

export function findSpecialtyByValue(value: string): SpecialtyDef | undefined {
  return SPECIALTY_DEFS.find((d) => d.value === value);
}

/**
 * General Dentistry is the one stored specialty that does NOT get its
 * own page: it is the large majority of every city's listings, so its
 * intent is the city hub page itself. The specialty route
 * permanent-redirects the general-dentistry URL to the city page.
 */
export const GENERAL_DENTISTRY = SPECIALTY_DEFS[0];

/** A specialty x city page exists only at or above this many listings. */
export const SPECIALTY_MIN_LISTINGS = 10;

/**
 * WP-4 launch metros (the WP-1 pilot metros plus the two metros holding
 * measured low-difficulty specialty terms, Miami and Dallas). Specialty
 * pages 404 outside these canonical cities in this package; widening
 * the launch is adding entries here once indexation evidence supports
 * it — the same pilot pattern WP-3 used for profile enrichment.
 * Matched on state code + WP-2 canonical city slug.
 */
export const SPECIALTY_LAUNCH_METROS: { stateCode: string; citySlug: string }[] = [
  { stateCode: "DC", citySlug: "washington" },
  { stateCode: "TX", citySlug: "houston" },
  { stateCode: "IL", citySlug: "chicago" },
  { stateCode: "FL", citySlug: "miami" },
  { stateCode: "TX", citySlug: "dallas" },
];

export function isSpecialtyLaunchMetro(stateCode: string, citySlug: string): boolean {
  return SPECIALTY_LAUNCH_METROS.some(
    (m) => m.stateCode === stateCode.toUpperCase() && m.citySlug === citySlug
  );
}

/** Canonical public path of a specialty x city page. */
export function specialtyPagePath(stateCode: string, city: string, specialtyValue: string): string {
  const def = findSpecialtyByValue(specialtyValue);
  const specialtySlug = def ? def.slug : slugify(specialtyValue);
  return `/dentists/${slugify(stateNameByCode(stateCode))}/${slugify(city)}/${specialtySlug}`;
}

export type SpecialtyPageStats = {
  /** Listings for this specialty in this canonical city. */
  count: number;
  /** All listings in the canonical city. */
  cityTotal: number;
  /** Of `count`, how many are marked accepting new patients. */
  acceptingCount: number;
  /** Highest stored rating in the set, when any listing has reviews. */
  topRated: { name: string; rating: number; reviewCount: number } | null;
};

/** "a periodontist" / "an orthodontist" — for the FAQ templates. */
function indefiniteArticle(noun: string): string {
  return /^[aeiou]/i.test(noun) ? "an" : "a";
}

function labelLower(label: string): string {
  // Practitioner labels are common nouns ("Pediatric Dentists",
  // "Oral Surgeons"), so mid-sentence they lowercase in full.
  return label.toLowerCase();
}

function sharePercent(count: number, cityTotal: number): number {
  if (cityTotal <= 0) return 0;
  return Math.round((count / cityTotal) * 100);
}

/**
 * Short factual lines for the page's local-context section. Every line
 * is conditional on the underlying field existing, in the WP-3 style.
 */
export function specialtyContextLines(
  def: SpecialtyDef,
  city: string,
  stateCode: string,
  stats: SpecialtyPageStats
): string[] {
  const lines: string[] = [];
  const share = sharePercent(stats.count, stats.cityTotal);
  lines.push(
    `${stats.count.toLocaleString()} ${labelLower(def.label)} are listed in ${city}, ${stateCode} — ${share}% of the ${stats.cityTotal.toLocaleString()} dentist listings in the city.`
  );
  if (stats.acceptingCount > 0) {
    lines.push(
      `${stats.acceptingCount.toLocaleString()} of them ${stats.acceptingCount === 1 ? "is" : "are"} marked as accepting new patients.`
    );
  }
  if (stats.topRated) {
    lines.push(
      `The highest-rated ${def.singular.toLowerCase()} listed in ${city} is ${stats.topRated.name}, at ${stats.topRated.rating.toFixed(1)} out of 5 from ${stats.topRated.reviewCount.toLocaleString()} reviews.`
    );
  }
  return lines;
}

/**
 * Data-generated FAQs for a specialty x city page (4–5, WP-1 hub
 * style). Answers use only the supplied counts and directory mechanics
 * — no prices, no treatment claims, no availability promises.
 */
export function specialtyFaqs(
  def: SpecialtyDef,
  city: string,
  stateCode: string,
  stats: SpecialtyPageStats
): CityFaq[] {
  const label = labelLower(def.label);
  const faqs: CityFaq[] = [
    {
      question: `How many ${label} are listed in ${city}?`,
      answer: `US Dentists Directory lists ${stats.count.toLocaleString()} ${label} in ${city}, ${stateCode}, out of ${stats.cityTotal.toLocaleString()} dentist listings in the city in total. Each listing shows the practice name, address and phone number, and claimed listings can add more detail.`,
    },
    {
      question: `Are any ${label} in ${city} accepting new patients?`,
      answer:
        stats.acceptingCount > 0
          ? `${stats.acceptingCount.toLocaleString()} of the ${stats.count.toLocaleString()} ${label} listed in ${city} ${stats.acceptingCount === 1 ? "is" : "are"} currently marked as accepting new patients. Availability changes, so call the practice directly to confirm before you visit.`
          : `None of the ${label} listed in ${city} are currently marked as accepting new patients. Markings change as practices update their listings, so it is still worth calling a practice directly to ask.`,
    },
    {
      question: `How do I choose ${indefiniteArticle(def.singular)} ${def.singular.toLowerCase()} in ${city}?`,
      answer: `Start with the listings on this page and compare practice location, the contact details shown, and anything the practice has added to its profile. Then call the office, describe the treatment you need, and ask whether they handle cases like yours and when they could see you.`,
    },
  ];
  if (stats.topRated) {
    faqs.push({
      question: `Which ${def.singular.toLowerCase()} in ${city} has the highest rating on this directory?`,
      answer: `${stats.topRated.name} holds the highest stored rating among the ${label} listed in ${city}: ${stats.topRated.rating.toFixed(1)} out of 5 from ${stats.topRated.reviewCount.toLocaleString()} reviews. The full listing shows the practice's address and phone number.`,
    });
  }
  faqs.push({
    question: `I am ${indefiniteArticle(def.singular)} ${def.singular.toLowerCase()} in ${city}. How do I claim my listing?`,
    answer: `Use the claim form linked from your listing on this page. US Dentists Directory verifies the request before updating practice information. Claiming and verifying your listing lets you make sure your address and phone number are shown accurately to ${city} patients.`,
  });
  return faqs;
}
