import type { BlogPost } from "./blog";
import { toIsoDate } from "./blog-content";

export const SITE_URL = "https://www.usdentistsdirectory.com";
export const SITE_NAME_SUFFIX = " | SmileFinder";
export const DEFAULT_BLOG_IMAGE = "/blog/images/nationwide-dental-directory-hero.webp";
/** Every hero in public/blog/images is 1600x900 (16:9). */
export const BLOG_IMAGE_WIDTH = 1600;
export const BLOG_IMAGE_HEIGHT = 900;

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

/**
 * Title tag for a post. Uses `seoTitle` when set, and drops the layout's
 * site-name suffix when the full tag would run past ~60 characters, so
 * search results show the topic rather than a cut-off brand.
 */
export function blogTitleTag(post: Pick<BlogPost, "title" | "seoTitle">): string | { absolute: string } {
  const base = (post.seoTitle ?? post.title).trim();
  if ((base + SITE_NAME_SUFFIX).length <= MAX_TITLE) return base;
  return { absolute: base };
}

/** Meta description, trimmed on a word boundary to 160 characters at most. */
export function blogMetaDescription(description: string): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= MAX_DESCRIPTION) return clean;
  const cut = clean.slice(0, MAX_DESCRIPTION - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 100 ? lastSpace : cut.length).replace(/[,;:.\s]+$/, "")}…`;
}

export function blogImage(post: Pick<BlogPost, "image">): string {
  return post.image ?? DEFAULT_BLOG_IMAGE;
}

export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

const ORGANIZATION_AUTHORS = new Set(["UsDentistsDirectory Editorial Team", "UsDentistsDirectory.com"]);

export function isOrganizationAuthor(author: string): boolean {
  return ORGANIZATION_AUTHORS.has(author) || /\b(team|editorial|staff)\b/i.test(author);
}

/** BlogPosting + BreadcrumbList (+ FAQPage) JSON-LD for a post page. */
export function blogJsonLd(post: BlogPost): Record<string, unknown>[] {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const published = toIsoDate(post.date);
  const modified = toIsoDate(post.updatedDate) ?? published;
  const org = {
    "@type": "Organization",
    name: "UsDentistsDirectory.com",
    url: SITE_URL,
  };
  const graph: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title.slice(0, 110),
      description: blogMetaDescription(post.description),
      image: {
        "@type": "ImageObject",
        url: absoluteUrl(blogImage(post)),
        width: BLOG_IMAGE_WIDTH,
        height: BLOG_IMAGE_HEIGHT,
      },
      author: isOrganizationAuthor(post.author)
        ? { "@type": "Organization", name: post.author, url: SITE_URL }
        : { "@type": "Person", name: post.author },
      publisher: org,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      datePublished: published,
      dateModified: modified,
      articleSection: post.category,
      inLanguage: "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faqs?.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  return graph;
}

const STOP_TOKENS = new Set([
  "a", "an", "the", "and", "or", "for", "to", "of", "in", "vs", "near", "me", "how", "what", "is",
  "your", "you", "guide", "complete", "best", "dentist", "dentists", "dental",
  "dc", "va", "md", "ny", "nyc", "ca", "tx", "fl", "il", "ma", "nj", "pa", "co", "az", "nv", "ut",
  "wa", "or", "mn", "wi", "mi", "oh", "in", "tn", "la", "al", "nc", "mo", "ok", "ne", "ga",
]);

function slugTokens(slug: string): Set<string> {
  return new Set(
    slug.split("-").filter((t) => t.length > 1 && !STOP_TOKENS.has(t) && !GENERIC_TOKENS.has(t)),
  );
}

const GENERIC_TOKENS = new Set([
  "treatment", "cost", "costs", "signs", "symptoms", "care", "explained", "expect", "options",
  "tips", "process", "vs", "versus", "near", "about", "when", "why", "does", "can",
]);

const tokenWeights = new WeakMap<BlogPost[], Map<string, number>>();

/** Rarer words count for more, so "abscess" outweighs "tooth". */
function weightsFor(all: BlogPost[]): Map<string, number> {
  let weights = tokenWeights.get(all);
  if (weights) return weights;
  const df = new Map<string, number>();
  for (const p of all) for (const t of slugTokens(p.slug)) df.set(t, (df.get(t) ?? 0) + 1);
  weights = new Map();
  for (const [t, n] of df) weights.set(t, Math.log((all.length + 1) / n));
  tokenWeights.set(all, weights);
  return weights;
}

/**
 * Related posts: shared topic words in the slug count most (rarer words
 * weigh more), then the same category. Gives each post several in-context
 * links instead of the same two for a whole category.
 */
export function relatedBlogPosts(post: BlogPost, all: BlogPost[], limit = 4): BlogPost[] {
  const curated = (CURATED_RELATED[post.slug] ?? [])
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));
  if (curated.length >= limit) return curated.slice(0, limit);
  const weights = weightsFor(all);
  const myState = stateCodeOf(post.slug);
  const mine = slugTokens(post.slug);
  const scored = all
    .filter((p) => p.slug !== post.slug)
    .map((p, index) => {
      let score = 0;
      for (const t of slugTokens(p.slug)) if (mine.has(t)) score += weights.get(t) ?? 0;
      if (p.category === post.category) score += 0.75;
      if (myState && stateCodeOf(p.slug) === myState) score += 1;
      return { p, score, index };
    })
    .filter((r) => r.score > 0 && !curated.includes(r.p))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit - curated.length)
    .map((r) => r.p);
  return [...curated, ...scored];
}

function stateCodeOf(slug: string): string | undefined {
  const m = slug.match(/-(dc|va|md)$/);
  return m?.[1];
}

/** Hand-picked links for posts where slug words alone pick poorly. */
const CURATED_RELATED: Record<string, string[]> = {
  "does-medicare-cover-dental": ["dental-insurance-explained", "affordable-dentist-no-insurance", "seniors-dental-care-guide", "dentist-accepts-insurance-vs-in-network"],
  "how-to-choose-a-dentist": ["types-of-dentists", "verify-dentist-license-npi", "dentist-accepts-insurance-vs-in-network", "find-a-dentist-near-me"],
  "types-of-dentists": ["how-to-choose-a-dentist", "emergency-dentist-vs-er", "pediatric-dentist-near-me", "invisalign-vs-braces"],
  "emergency-dentist-vs-er": ["tooth-abscess-signs-treatment", "cracked-tooth-symptoms-treatment", "what-to-do-dental-emergency", "emergency-dentist-near-me"],
  "cracked-tooth-symptoms-treatment": ["emergency-dentist-vs-er", "tooth-abscess-signs-treatment", "broken-tooth-repair-near-me", "dental-crowns-complete-guide"],
  "tooth-abscess-signs-treatment": ["emergency-dentist-vs-er", "cracked-tooth-symptoms-treatment", "cost-of-root-canal", "what-is-a-root-canal"],
  "verify-dentist-license-npi": ["how-to-choose-a-dentist", "dentist-accepts-insurance-vs-in-network", "types-of-dentists", "claim-your-dental-practice-listing"],
  "good-faith-estimate-dental-care": ["affordable-dentist-no-insurance", "dental-insurance-explained", "second-opinion-dental-treatment-plan", "dentist-accepts-insurance-vs-in-network"],
  "antibiotics-before-dental-work": ["dental-care-for-diabetics", "gum-disease-signs-treatment", "what-is-a-deep-cleaning-dental", "tooth-extraction-what-to-expect"],
  "smoking-vaping-oral-health": ["gum-disease-signs-treatment", "oral-cancer-early-signs", "bad-breath-causes-and-treatment", "dry-mouth-from-medications"],
  "how-to-clean-dentures": ["dental-implants-vs-dentures", "implant-supported-dentures", "seniors-dental-care-guide", "does-medicare-cover-dental"],
  "tooth-erosion-acidic-drinks": ["tooth-sensitivity-complete-guide", "fluoride-in-drinking-water", "what-causes-cavities", "fluoride-treatment-adults"],
  "dentist-accepts-insurance-vs-in-network": ["dental-insurance-explained", "does-medicare-cover-dental", "how-to-choose-a-dentist", "affordable-dentist-no-insurance"],
};

export type DirectoryLink = { href: string; label: string };

const STATE_SLUGS: Record<string, string> = {
  al: "alabama", az: "arizona", ca: "california", co: "colorado", ct: "connecticut",
  dc: "district-of-columbia", fl: "florida", ga: "georgia", il: "illinois", in: "indiana",
  ky: "kentucky", la: "louisiana", ma: "massachusetts", md: "maryland", mi: "michigan",
  mn: "minnesota", mo: "missouri", nc: "north-carolina", ne: "nebraska", nj: "new-jersey",
  nm: "new-mexico", nv: "nevada", ny: "new-york", oh: "ohio", ok: "oklahoma", or: "oregon",
  pa: "pennsylvania", tn: "tennessee", tx: "texas", ut: "utah", va: "virginia", wa: "washington",
  wi: "wisconsin", ar: "arkansas",
};

const STATE_NAMES: Record<string, string> = {
  "district-of-columbia": "Washington, DC",
};

/** Places in slugs that are not a single directory city. */
const AREA_TO_STATE: Record<string, string> = {
  "arlington-county": "va", "fairfax-county": "va", "loudoun-county": "va",
  "montgomery-county": "md", "prince-george-s-county": "md", "cook-county": "il",
  "long-island": "ny", queens: "ny", bronx: "ny", brooklyn: "ny", manhattan: "ny",
  tysons: "va", "northern-virginia": "va", "chandler-gilbert": "az",
};

const DC_NEIGHBORHOODS = new Set(["georgetown", "capitol-hill", "dupont-circle", "navy-yard"]);

/** City-only slugs (no state code) used by the city guide posts. */
const CITY_STATE: Record<string, string> = {
  baltimore: "md", philadelphia: "pa", "new-york-city": "ny", boston: "ma", chicago: "il",
  "los-angeles": "ca", houston: "tx", atlanta: "ga", miami: "fl", dallas: "tx", seattle: "wa",
  phoenix: "az", denver: "co", "san-francisco": "ca", "las-vegas": "nv", charlotte: "nc",
  nashville: "tn", orlando: "fl", "el-paso": "tx", birmingham: "al", "baton-rouge": "la",
  knoxville: "tn", albuquerque: "nm", omaha: "ne", buffalo: "ny", hartford: "ct", fresno: "ca",
  "little-rock": "ar", milwaukee: "wi", memphis: "tn", louisville: "ky", cincinnati: "oh",
  "new-orleans": "la", cleveland: "oh", "oklahoma-city": "ok", tucson: "az", sacramento: "ca",
  detroit: "mi", "st-louis": "mo", "san-jose": "ca", indianapolis: "in", jacksonville: "fl",
  "salt-lake-city": "ut", "kansas-city": "mo", "san-diego": "ca", portland: "or",
  minneapolis: "mn", tampa: "fl", austin: "tx", raleigh: "nc", pittsburgh: "pa",
  "san-antonio": "tx", "columbus-ohio": "oh", "washington-dc": "dc",
};

const CITY_SLUG_FIX: Record<string, string> = {
  "new-york-city": "new-york",
  "columbus-ohio": "columbus",
  "washington-dc": "washington",
  "st-louis": "st-louis",
};

const LABEL_FIX: Record<string, string> = { mclean: "McLean" };

function titleCase(slug: string): string {
  if (LABEL_FIX[slug]) return LABEL_FIX[slug];
  return slug
    .split("-")
    .map((w) => (w === "st" ? "St." : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

const PREFIXES = [
  "best-dentist-in-", "best-dentists-", "best-dentist-", "emergency-dentist-", "family-dentist-",
  "cosmetic-dentist-", "dental-implants-", "dentist-", "24-hour-dentist-",
];

/**
 * Links from a local guide to the matching directory pages, so readers (and
 * crawlers) can go from the article to real listings. Returns [] for posts
 * that are not about one place.
 */
export function directoryLinksForPost(slug: string): DirectoryLink[] {
  const prefix = PREFIXES.find((p) => slug.startsWith(p));
  if (!prefix) return [];
  let place = slug.slice(prefix.length);
  let state: string | undefined;

  const m = place.match(/^(.*)-([a-z]{2,3})$/);
  if (m && (STATE_SLUGS[m[2]] || m[2] === "nyc")) {
    place = m[1];
    state = m[2] === "nyc" ? "ny" : m[2];
  } else if (CITY_STATE[place]) {
    state = CITY_STATE[place];
  } else if (AREA_TO_STATE[place]) {
    state = AREA_TO_STATE[place];
  }
  if (!state) return [];
  const stateSlug = STATE_SLUGS[state];
  if (!stateSlug) return [];
  const stateLabel = STATE_NAMES[stateSlug] ?? titleCase(stateSlug);
  const stateLink: DirectoryLink = { href: `/dentists/${stateSlug}`, label: `All dentists in ${stateLabel}` };

  if (state === "dc" || DC_NEIGHBORHOODS.has(place)) {
    return [{ href: "/dentists/district-of-columbia/washington", label: "Dentists in Washington, DC" }];
  }
  if (AREA_TO_STATE[place]) return [stateLink];

  const citySlug = CITY_SLUG_FIX[place] ?? place;
  const cityLabel = titleCase(citySlug);
  return [
    { href: `/dentists/${stateSlug}/${citySlug}`, label: `Dentists in ${cityLabel}, ${state.toUpperCase()}` },
    stateLink,
  ];
}

/** Sitemap lastmod for a post: its updated date, else its publish date. */
export function blogLastModified(post: Pick<BlogPost, "date" | "updatedDate">): string | undefined {
  return toIsoDate(post.updatedDate) ?? toIsoDate(post.date);
}
