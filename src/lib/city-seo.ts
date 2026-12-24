/**
 * SEO helpers for the directory's city layer: canonical paths, generated
 * meta descriptions, and JSON-LD builders for city listing pages and
 * dentist profiles.
 *
 * Pure functions only (no server-only imports), following the pattern of
 * ./blog-seo so the helpers can be unit-tested directly. All schema URLs
 * use the canonical www host, matching layout metadataBase, the sitemaps,
 * and robots.txt.
 */
import { slugify, stateNameByCode, type Dentist } from "./dentists";
import type { CityFaq } from "./city-content";

export const SITE_URL = "https://www.usdentistsdirectory.com";

export function statePagePath(stateCode: string): string {
  return `/dentists/${slugify(stateNameByCode(stateCode))}`;
}

export function cityPagePath(stateCode: string, city: string): string {
  return `${statePagePath(stateCode)}/${slugify(city)}`;
}

/**
 * Generated meta description for a city page without authored hub content.
 * Kept at or under 160 characters, the site's blog convention
 * (tests/blog-seo.test.ts).
 */
export function cityMetaDescription(city: string, stateCode: string, total?: number): string {
  if (typeof total === "number" && total > 0) {
    return `Compare ${total.toLocaleString()} dentists in ${city}, ${stateCode}. Browse specialties, contact details and reviews, or claim your practice listing free.`;
  }
  return `Find a dentist in ${city}, ${stateCode}. Browse local dentist listings with specialties and contact details, or claim your practice listing free.`;
}

type BreadcrumbItem = { name: string; path?: string };

function breadcrumbListJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: `${SITE_URL}${item.path}` } : {}),
    })),
  };
}

/** Home -> State -> City, for city listing pages. */
export function cityBreadcrumbJsonLd(args: {
  stateCode: string;
  city: string;
}): Record<string, unknown> {
  const stateName = stateNameByCode(args.stateCode);
  return breadcrumbListJsonLd([
    { name: "Home", path: "/" },
    { name: `Dentists in ${stateName}`, path: statePagePath(args.stateCode) },
    { name: `Dentists in ${args.city}, ${args.stateCode}` },
  ]);
}

/** Home -> State -> City -> Profile, for dentist profile pages. */
export function profileBreadcrumbJsonLd(d: Dentist): Record<string, unknown> | null {
  const city = d.address.city;
  const stateCode = d.address.stateCode;
  if (!city || !stateCode) return null;
  const stateName = stateNameByCode(stateCode);
  return breadcrumbListJsonLd([
    { name: "Home", path: "/" },
    { name: `Dentists in ${stateName}`, path: statePagePath(stateCode) },
    { name: `Dentists in ${city}, ${stateCode}`, path: cityPagePath(stateCode, city) },
    { name: d.name },
  ]);
}

/** ItemList of the dentist profiles shown on one city listing page. */
export function cityItemListJsonLd(args: {
  stateCode: string;
  city: string;
  dentists: Dentist[];
  total: number;
  /** 1-based position of the first dentist on this page. */
  startPosition: number;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Dentists in ${args.city}, ${args.stateCode}`,
    url: `${SITE_URL}${cityPagePath(args.stateCode, args.city)}`,
    numberOfItems: args.total,
    itemListElement: args.dentists.map((d, index) => ({
      "@type": "ListItem",
      position: args.startPosition + index,
      url: `${SITE_URL}/dentists/${d.slug}`,
      name: d.practiceName || d.name,
    })),
  };
}

/**
 * Generated meta description for a specialty x city page (WP-4). Kept
 * at or under 160 characters, the site's blog convention.
 */
export function specialtyMetaDescription(
  label: string,
  city: string,
  stateCode: string,
  count?: number
): string {
  const lower = label.toLowerCase();
  if (typeof count === "number" && count > 0) {
    return `Compare ${count.toLocaleString()} ${lower} in ${city}, ${stateCode}. Browse practice addresses and phone numbers, or claim your own listing free.`;
  }
  return `Find ${lower} in ${city}, ${stateCode}. Browse local listings with practice addresses and phone numbers, or claim your own listing free.`;
}

/** Home -> State -> City -> Specialty, for specialty x city pages (WP-4). */
export function specialtyBreadcrumbJsonLd(args: {
  stateCode: string;
  city: string;
  label: string;
}): Record<string, unknown> {
  const stateName = stateNameByCode(args.stateCode);
  return breadcrumbListJsonLd([
    { name: "Home", path: "/" },
    { name: `Dentists in ${stateName}`, path: statePagePath(args.stateCode) },
    {
      name: `Dentists in ${args.city}, ${args.stateCode}`,
      path: cityPagePath(args.stateCode, args.city),
    },
    { name: `${args.label} in ${args.city}, ${args.stateCode}` },
  ]);
}

/** ItemList of the dentist profiles shown on one specialty x city page. */
export function specialtyItemListJsonLd(args: {
  stateCode: string;
  city: string;
  label: string;
  path: string;
  dentists: Dentist[];
  total: number;
  /** 1-based position of the first dentist on this page. */
  startPosition: number;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${args.label} in ${args.city}, ${args.stateCode}`,
    url: `${SITE_URL}${args.path}`,
    numberOfItems: args.total,
    itemListElement: args.dentists.map((d, index) => ({
      "@type": "ListItem",
      position: args.startPosition + index,
      url: `${SITE_URL}/dentists/${d.slug}`,
      name: d.practiceName || d.name,
    })),
  };
}

/**
 * Generated meta description for a service x city page (WP-5). Kept
 * at or under 160 characters, the site's blog convention. The count
 * is the number of claimed listings that selected the service, and the
 * copy says so — the page is not a census of every provider.
 */
export function serviceMetaDescription(
  pageLabel: string,
  city: string,
  stateCode: string,
  count?: number
): string {
  if (typeof count === "number" && count > 0) {
    return `Compare ${count.toLocaleString()} claimed practices offering ${pageLabel.toLowerCase()} in ${city}, ${stateCode}. Browse addresses and phone numbers, or claim your listing free.`;
  }
  return `Find ${pageLabel.toLowerCase()} in ${city}, ${stateCode}. Browse claimed local listings with practice addresses and phone numbers, or claim your own listing free.`;
}

/** Home -> State -> City -> Service, for service x city pages (WP-5). */
export function serviceBreadcrumbJsonLd(args: {
  stateCode: string;
  city: string;
  pageLabel: string;
}): Record<string, unknown> {
  const stateName = stateNameByCode(args.stateCode);
  return breadcrumbListJsonLd([
    { name: "Home", path: "/" },
    { name: `Dentists in ${stateName}`, path: statePagePath(args.stateCode) },
    {
      name: `Dentists in ${args.city}, ${args.stateCode}`,
      path: cityPagePath(args.stateCode, args.city),
    },
    { name: `${args.pageLabel} in ${args.city}, ${args.stateCode}` },
  ]);
}

/** ItemList of the dentist profiles shown on one service x city page. */
export function serviceItemListJsonLd(args: {
  stateCode: string;
  city: string;
  pageLabel: string;
  path: string;
  dentists: Dentist[];
  total: number;
  /** 1-based position of the first dentist on this page. */
  startPosition: number;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${args.pageLabel} in ${args.city}, ${args.stateCode}`,
    url: `${SITE_URL}${args.path}`,
    numberOfItems: args.total,
    itemListElement: args.dentists.map((d, index) => ({
      "@type": "ListItem",
      position: args.startPosition + index,
      url: `${SITE_URL}/dentists/${d.slug}`,
      name: d.practiceName || d.name,
    })),
  };
}

/** FAQPage schema for a city hub's authored FAQs. */
export function cityFaqJsonLd(faqs: CityFaq[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
