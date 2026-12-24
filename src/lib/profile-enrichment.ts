/**
 * Profile enrichment for the WP-3 pilot metros (Washington DC, Houston,
 * Chicago): data-derived local context and FAQs for dentist profiles.
 *
 * The Discovered-Not-Indexed investigation (2026-12-23) found profiles
 * carry ~300 words of mostly shared template text and a single
 * fill-in-the-blanks sentence. This module builds the pilot profiles'
 * extra sections from the listing's own real data only — its position
 * in the canonical city dataset (WP-2), its listed specialty, address,
 * phone, accepting-new-patients flag and claim status. Nothing here
 * invents statistics, ratings, reviews, services, hours or credentials:
 * every number is a count computed from the dentists table by
 * ./dentists-data, and every statement is conditional on the field
 * actually being present.
 *
 * Pure functions only (no server-only imports), following ./city-seo,
 * so the builders can be unit-tested directly. Rollout beyond the pilot
 * is a one-line change: add the metro to PILOT_PROFILE_CITIES.
 */
import { stateNameByCode, type Dentist } from "./dentists";
import type { CityFaq } from "./city-content";

export type PilotProfileCity = {
  stateCode: string;
  stateSlug: string;
  citySlug: string;
};

/**
 * The WP-3 pilot metros, keyed by canonical (WP-2) state code + city
 * slug. Profiles render enrichment only when their canonical city is in
 * this list; claimed profiles anywhere keep their existing rendering.
 */
export const PILOT_PROFILE_CITIES: PilotProfileCity[] = [
  { stateCode: "DC", stateSlug: "district-of-columbia", citySlug: "washington" },
  { stateCode: "TX", stateSlug: "texas", citySlug: "houston" },
  { stateCode: "IL", stateSlug: "illinois", citySlug: "chicago" },
];

const PILOT_STATES = new Set(PILOT_PROFILE_CITIES.map((c) => c.stateCode));

/** Cheap pre-gate so non-pilot states never trigger enrichment queries. */
export function isPilotProfileState(stateCode: string | undefined): boolean {
  return !!stateCode && PILOT_STATES.has(stateCode.toUpperCase());
}

export function pilotProfileCity(
  stateCode: string | undefined,
  canonicalCitySlug: string | undefined
): PilotProfileCity | undefined {
  if (!stateCode || !canonicalCitySlug) return undefined;
  return PILOT_PROFILE_CITIES.find(
    (c) => c.stateCode === stateCode.toUpperCase() && c.citySlug === canonicalCitySlug
  );
}

/**
 * Local dataset position for one profile, assembled by
 * getProfileLocalContext in ./dentists-data from real queries.
 */
export type ProfileLocalContext = {
  /** Canonical (WP-2) display name of the profile's city. */
  canonicalCity: string;
  /** Canonical city slug, e.g. "washington". */
  canonicalCitySlug: string;
  /** Total listings in the canonical city. */
  cityTotal: number;
  /** Listings in the canonical city with this profile's specialty. */
  specialtyTotal: number;
  /** Other canonical cities in the state, largest first. */
  otherCities: { name: string; total: number }[];
};

function displaySubject(d: Dentist): string {
  return d.practiceName && d.practiceName !== d.name ? d.practiceName : d.name;
}

function fullName(d: Dentist): string {
  return `${d.name}${d.credentials ? `, ${d.credentials}` : ""}`;
}

/**
 * Prose lines for the "About this listing in [City]" module. Each line
 * is present only when the data behind it exists.
 */
export function profileLocalContextLines(d: Dentist, ctx: ProfileLocalContext): string[] {
  const city = ctx.canonicalCity;
  const stateCode = d.address.stateCode;
  const lines: string[] = [];

  if (ctx.cityTotal > 0) {
    let line = `${d.name} is one of ${ctx.cityTotal.toLocaleString()} dentists listed in ${city}, ${stateCode}`;
    if (ctx.specialtyTotal === 1) {
      line += `, and the only listing under ${d.specialty} in the city`;
    } else if (ctx.specialtyTotal > 1) {
      line += `, and one of ${ctx.specialtyTotal.toLocaleString()} listed under ${d.specialty}`;
    }
    lines.push(`${line}.`);
  }

  if (d.yearsExperience > 0) {
    lines.push(
      `The listing records ${d.yearsExperience}+ years in practice for ${d.name}.`
    );
  }

  if (d.acceptingNewPatients) {
    lines.push(`This listing currently shows ${displaySubject(d)} as accepting new patients.`);
  }

  return lines;
}

/**
 * Data-generated FAQs for a pilot profile (3–5 depending on which
 * fields exist). Rendered on the page and emitted as FAQPage schema
 * via cityFaqJsonLd in ./city-seo. Answers use only listed fields;
 * the contact answer never promises online booking the listing does
 * not support, and the claim answer mirrors the verified claim flow.
 */
export function profileFaqs(d: Dentist, ctx: ProfileLocalContext): CityFaq[] {
  const city = ctx.canonicalCity;
  const stateCode = d.address.stateCode;
  const stateName = stateNameByCode(stateCode);
  const subject = displaySubject(d);
  const faqs: CityFaq[] = [];

  // Location — street only when the listing carries one.
  const where = d.address.street
    ? `at ${d.address.street}, ${city}, ${stateCode}${d.address.zip ? ` ${d.address.zip}` : ""}`
    : `in ${city}, ${stateCode}${d.address.zip ? ` (ZIP ${d.address.zip})` : ""}`;
  faqs.push({
    question: `Where is ${subject} located?`,
    answer: `${subject} is listed ${where}. The address shown is the one recorded for this listing in US Dentists Directory.`,
  });

  // Specialty and local position.
  faqs.push({
    question: `What kind of dentist is ${d.name}?`,
    answer:
      ctx.specialtyTotal === 1
        ? `${fullName(d)} is listed as a ${d.specialty} provider in ${city}, ${stateCode} — currently the only ${d.specialty} listing in the city directory.`
        : `${fullName(d)} is listed as a ${d.specialty} provider in ${city}, ${stateCode}, one of ${ctx.specialtyTotal.toLocaleString()} ${d.specialty} listings in the city.`,
  });

  // Contact — only when the listing carries a phone number.
  if (d.phone) {
    faqs.push({
      question: `How do I make an appointment with ${subject}?`,
      answer: `Call ${subject} at ${d.phone} to ask about appointments.${
        d.acceptingNewPatients
          ? " This listing currently shows the practice as accepting new patients."
          : " Calling ahead is the best way to confirm current availability."
      }`,
    });
  }

  // Accepting new patients — the listing's own flag, stated either way.
  faqs.push({
    question: `Is ${subject} accepting new patients?`,
    answer: d.acceptingNewPatients
      ? `According to this listing, yes — ${subject} is shown as accepting new patients. Call the office to confirm before your visit, as availability can change.`
      : `This listing does not currently show ${subject} as accepting new patients. That status can change, so calling the office directly is the best way to check.`,
  });

  // Claim status.
  faqs.push(
    d.isClaimed
      ? {
          question: "Has this listing been claimed?",
          answer: `Yes. This listing has been claimed, which means the practice has completed the US Dentists Directory claim step for this ${city} listing.`,
        }
      : {
          question: "Is this your practice?",
          answer: `This listing has not been claimed yet. If you are ${d.name} or manage this practice, you can claim the listing free from this page — US Dentists Directory verifies each request before updating practice information, so patients see accurate details for ${city}, ${stateName}.`,
        }
  );

  return faqs;
}
