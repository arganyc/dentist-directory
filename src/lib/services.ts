/**
 * Services layer for the directory (WP-5, Local Ranking Plan Phase 3
 * follow-on to WP-4).
 *
 * WP-4 established that the dentists table stores exactly one specialty
 * string per listing (the eight values in `allSpecialties` /
 * ./specialties) and that the highest-value search terms in the plan —
 * emergency dentistry, dental implants, cosmetic dentistry — are
 * SERVICE intents, not stored specialties. No services field existed
 * anywhere in the data model, so those pages could not be built
 * truthfully from the data the directory holds.
 *
 * WP-5 creates the services data at its only truthful source: the
 * practice itself. The claim form offers an optional services
 * multi-select from the taxonomy below; the selections are stored with
 * the claim and, on approval, copied onto the dentist record
 * (dentists.services). A claimed profile then displays the services it
 * selected, and a service x city page
 * (/dentists/[state]/[city]/[service]) exists once enough CLAIMED
 * listings in a canonical city have selected that service (see
 * SERVICE_MIN_LISTINGS). Until a service x city combination reaches
 * the gate it 404s and stays out of the sitemap — at WP-5 launch the
 * claimed-with-services dataset is empty, so no service pages exist
 * yet by design.
 *
 * This module is the single source of truth for the taxonomy: the
 * claim form renders its checkboxes from SERVICE_DEFS, the claim API
 * validates submissions against it, profile pages label the stored
 * slugs from it, and the service pages build their copy from it.
 *
 * Pre-checking: NOTHING is pre-checked in the claim form, not even
 * where a stored specialty looks close (Endodontics and root canal
 * therapy, Pediatric Dentistry and family dentistry). The stored
 * specialty is an NPI taxonomy label, not the practice's attestation
 * of what it offers patients today; only the claimant's own selection
 * is truthful services data, so the form starts empty for everyone.
 *
 * Slug namespace: service slugs are disjoint from the eight specialty
 * slugs in ./specialties (asserted in tests/services.test.ts), so the
 * shared fourth URL segment resolves specialty first, then service,
 * with no collisions.
 *
 * Pure functions only (no server-only imports), following
 * ./specialties, ./city-seo and ./city-normalization, so it can be
 * unit-tested directly and imported by the client claim form.
 */
import { slugify, stateNameByCode } from "./dentists";
import type { CityFaq } from "./city-content";

export type ServiceDef = {
  /** Search-language URL slug (final segment of the service page path). */
  slug: string;
  /** Service name as the practice sees it in the claim form. */
  label: string;
  /**
   * Phrase used in the service page title/H1 before "in [City]":
   * "Emergency Dentists in Chicago", "Dental Implants in Miami".
   */
  pageLabel: string;
};

/**
 * The services taxonomy. These are the service intents the Local
 * Ranking Plan measured demand for (emergency, implants, cosmetic)
 * plus the standard high-intent services a general or specialist
 * practice routinely offers. A service belongs here only if a practice
 * can truthfully attest "we offer this" in a claim — procedures are
 * named the way patients search for them.
 */
export const SERVICE_DEFS: ServiceDef[] = [
  { slug: "emergency-dentistry", label: "Emergency Dentistry", pageLabel: "Emergency Dentists" },
  { slug: "dental-implants", label: "Dental Implants", pageLabel: "Dental Implants" },
  { slug: "cosmetic-dentistry", label: "Cosmetic Dentistry", pageLabel: "Cosmetic Dentists" },
  // Invisalign is a registered trademark of Align Technology, Inc.;
  // the label names it descriptively, the way patients search.
  { slug: "clear-aligners", label: "Clear Aligners (Invisalign®)", pageLabel: "Clear Aligners" },
  { slug: "teeth-whitening", label: "Teeth Whitening", pageLabel: "Teeth Whitening" },
  { slug: "veneers", label: "Veneers", pageLabel: "Veneers" },
  { slug: "dentures", label: "Dentures", pageLabel: "Dentures" },
  { slug: "root-canal", label: "Root Canal Therapy", pageLabel: "Root Canal Therapy" },
  { slug: "wisdom-tooth-removal", label: "Wisdom Tooth Removal", pageLabel: "Wisdom Tooth Removal" },
  { slug: "sedation-dentistry", label: "Sedation Dentistry", pageLabel: "Sedation Dentists" },
  { slug: "tmj-treatment", label: "TMJ Treatment", pageLabel: "TMJ Treatment" },
  { slug: "family-dentistry", label: "Family Dentistry", pageLabel: "Family Dentists" },
];

export function findServiceBySlug(slug: string): ServiceDef | undefined {
  return SERVICE_DEFS.find((d) => d.slug === slug);
}

/**
 * A service x city page exists only at or above this many CLAIMED
 * listings in the canonical city that selected the service — the same
 * depth gate WP-4 applies to specialty pages (SPECIALTY_MIN_LISTINGS),
 * applied to the claimed-with-services set.
 */
export const SERVICE_MIN_LISTINGS = 10;

/** Canonical public path of a service x city page. */
export function servicePagePath(stateCode: string, city: string, serviceSlug: string): string {
  return `/dentists/${slugify(stateNameByCode(stateCode))}/${slugify(city)}/${serviceSlug}`;
}

/**
 * Validate the services field of a claim submission. The field is
 * OPTIONAL: absent/null means the claimant selected nothing and is
 * never an error. When present it must be an array of known taxonomy
 * slugs; unknown values are rejected so a tampered or stale form can
 * never write non-taxonomy strings into the directory's services data.
 * Returns the selected slugs de-duplicated, in taxonomy order.
 * Throws Error with a client-safe message, matching claim-extras.
 */
export function parseClaimServices(input: unknown): string[] {
  if (input === undefined || input === null) return [];
  if (!Array.isArray(input)) {
    throw new Error("Services must be a list of services offered");
  }
  const seen = new Set<string>();
  for (const item of input) {
    if (typeof item !== "string") {
      throw new Error("Services must be a list of services offered");
    }
    const slug = item.trim();
    if (!slug) continue;
    if (!findServiceBySlug(slug)) {
      throw new Error(`Unknown service: ${slug}`);
    }
    seen.add(slug);
  }
  return SERVICE_DEFS.filter((d) => seen.has(d.slug)).map((d) => d.slug);
}

/** Display labels for stored service slugs, in taxonomy order. */
export function serviceLabels(slugs: readonly string[]): string[] {
  const wanted = new Set(slugs);
  return SERVICE_DEFS.filter((d) => wanted.has(d.slug)).map((d) => d.label);
}

export type ServicePageStats = {
  /** Claimed listings in this canonical city that selected the service. */
  count: number;
  /** Of `count`, how many are marked accepting new patients. */
  acceptingCount: number;
  /** Highest stored rating in the set, when any listing has reviews. */
  topRated: { name: string; rating: number; reviewCount: number } | null;
};

/**
 * Short factual lines for a service page's local-context section.
 * Every number comes from the caller-supplied counts of claimed
 * listings that selected the service; the copy says exactly that and
 * nothing more — no availability promises, no treatment claims.
 */
export function serviceContextLines(
  def: ServiceDef,
  city: string,
  stateCode: string,
  stats: ServicePageStats
): string[] {
  const lines: string[] = [];
  lines.push(
    `${stats.count.toLocaleString()} claimed ${stats.count === 1 ? "listing" : "listings"} in ${city}, ${stateCode} ${stats.count === 1 ? "says" : "say"} the practice offers ${def.label.toLowerCase()}. Each of these practices claimed its listing on US Dentists Directory and selected this service itself.`
  );
  if (stats.acceptingCount > 0) {
    lines.push(
      `${stats.acceptingCount.toLocaleString()} of them ${stats.acceptingCount === 1 ? "is" : "are"} marked as accepting new patients.`
    );
  }
  if (stats.topRated) {
    lines.push(
      `The highest-rated of them listed in ${city} is ${stats.topRated.name}, at ${stats.topRated.rating.toFixed(1)} out of 5 from ${stats.topRated.reviewCount.toLocaleString()} reviews.`
    );
  }
  if (def.slug === "emergency-dentistry") {
    lines.push(
      `Dental emergencies cannot wait on online forms — call the practice directly. If you have swelling that affects breathing or swallowing, seek emergency medical care.`
    );
  }
  return lines;
}

/**
 * Data-generated FAQs for a service x city page (4–5, WP-1 hub style).
 * Answers use only the supplied counts and directory mechanics — no
 * prices, no treatment claims, no availability promises. The first
 * answer is deliberately explicit that the page lists claimed
 * practices that selected the service, so the page never implies it
 * is a complete census of everyone offering the service in the city.
 */
export function serviceFaqs(
  def: ServiceDef,
  city: string,
  stateCode: string,
  stats: ServicePageStats
): CityFaq[] {
  const lower = def.label.toLowerCase();
  const faqs: CityFaq[] = [
    {
      question: `Which dentists in ${city} offer ${lower}?`,
      answer: `This page lists the ${stats.count.toLocaleString()} claimed practices in ${city}, ${stateCode} that selected ${lower} when they claimed their listing on US Dentists Directory. Other dentists in ${city} may offer ${lower} without having claimed or updated a listing — if a listing does not mention the service, call the practice and ask.`,
    },
    {
      question: `Are any of these ${city} practices accepting new patients?`,
      answer:
        stats.acceptingCount > 0
          ? `${stats.acceptingCount.toLocaleString()} of the ${stats.count.toLocaleString()} claimed practices listed here ${stats.acceptingCount === 1 ? "is" : "are"} currently marked as accepting new patients. Availability changes, so call the practice directly to confirm before you visit.`
          : `None of the claimed practices listed here are currently marked as accepting new patients. Markings change as practices update their listings, so it is still worth calling a practice directly to ask.`,
    },
    {
      question: `How much does ${lower} cost in ${city}?`,
      answer: `US Dentists Directory does not publish treatment prices: the cost of ${lower} depends on your individual case, and only the practice can estimate it after examining you. Call a practice from this page, describe your situation, and ask what an evaluation appointment involves and what it costs.`,
    },
    {
      question: `How do I choose a practice for ${lower} in ${city}?`,
      answer: `Start with the listings on this page and compare practice location, the contact details shown, and anything the practice has added to its profile. Then call the office, describe the treatment you need, and ask whether they handle cases like yours and when they could see you.`,
    },
    {
      question: `My practice offers ${lower} in ${city}. How do I get listed here?`,
      answer: `Claim your listing from your profile page on US Dentists Directory and select ${lower} in the services section of the claim form. This page lists claimed practices that selected the service, and it appears once ${SERVICE_MIN_LISTINGS} claimed practices in ${city} have selected ${lower}.`,
    },
  ];
  return faqs;
}
