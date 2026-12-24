import "server-only";
import { normalizeDentistSearchQuery, slugify, type Dentist, US_STATES } from "./dentists";
import {
  cityMergeKey,
  findCityBySlug,
  groupCityRows,
  type CanonicalCity,
  type CityRow,
} from "./city-normalization";
import { getSql } from "./db";
import { SERVICE_DEFS, findServiceBySlug } from "./services";
import {
  DENTIST_PROFILE_COLS as ALL_COLS,
  getDentistByIdWithSql,
  getDentistBySlugWithSql,
  rowToDentist,
  type DentistRow as Row,
} from "./dentist-profile-lookup";

export async function getTotalDentistCount(): Promise<number> {
  const sql = getSql();
  const rows = (await sql`SELECT COUNT(*)::int AS n FROM dentists WHERE is_test = FALSE`) as { n: number }[];
  return rows[0]?.n ?? 0;
}

// Directory size for marketing pages. The dentist total matches the homepage
// count. Cities are counted per state, so two towns with the same name count
// twice; cities and states are limited to the 50 states plus DC (US_STATES)
// so stray territory codes don't inflate them.
export async function getDirectoryCoverage(): Promise<{ dentists: number; cities: number; states: number }> {
  const sql = getSql();
  const codes = US_STATES.map((s) => s.code);
  const rows = (await sql.query(
    `SELECT COUNT(*)::int AS dentists,
            COUNT(DISTINCT (state_code, lower(city)))
              FILTER (WHERE city <> '' AND state_code = ANY($1))::int AS cities,
            COUNT(DISTINCT state_code) FILTER (WHERE state_code = ANY($1))::int AS states
     FROM dentists
     WHERE is_test = FALSE`,
    [codes]
  )) as { dentists: number; cities: number; states: number }[];
  const r = rows[0];
  return { dentists: r?.dentists ?? 0, cities: r?.cities ?? 0, states: r?.states ?? 0 };
}

export async function getCountsByState(): Promise<{ code: string; name: string; count: number }[]> {
  const sql = getSql();
  const rows = (await sql`SELECT state_code, COUNT(*)::int AS n FROM dentists WHERE is_test = FALSE GROUP BY state_code`) as
    { state_code: string; n: number }[];
  const counts = new Map(rows.map((r) => [r.state_code, r.n]));
  return US_STATES.map((s) => ({ code: s.code, name: s.name, count: counts.get(s.code) ?? 0 }))
    .filter((s) => s.count > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Raw (city, count) rows for one state, the input to city normalisation.
// WP-2: city lists are grouped into canonical cities (see
// ./city-normalization) so spelling variants of one city surface as a
// single city everywhere the directory lists or matches cities.
async function getCityRowsForState(stateCode: string): Promise<CityRow[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT city, COUNT(*)::int AS total
    FROM dentists
    WHERE state_code = ${stateCode.toUpperCase()} AND city <> '' AND is_test = FALSE
    GROUP BY city
  `) as CityRow[];
  return rows;
}

export async function getCanonicalCitiesForState(stateCode: string): Promise<CanonicalCity[]> {
  if (!stateCode) return [];
  return groupCityRows(stateCode.toUpperCase(), await getCityRowsForState(stateCode));
}

export async function getCitiesForState(stateCode: string): Promise<string[]> {
  const cities = await getCanonicalCitiesForState(stateCode);
  return cities.map((c) => c.displayName).sort((a, b) => a.localeCompare(b));
}

// Every canonical city in every state with its summed listing count.
// Used by sitemap-cities so the sitemap lists canonical city pages only,
// with the >= threshold applied to the merged count.
export async function getCanonicalCityCounts(): Promise<{ stateCode: string; city: CanonicalCity }[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT state_code, city, COUNT(*)::int AS total
    FROM dentists
    WHERE is_test = FALSE AND city <> ''
    GROUP BY state_code, city
  `) as { state_code: string; city: string; total: number }[];
  const byState = new Map<string, CityRow[]>();
  for (const row of rows) {
    const entry: CityRow = { city: row.city, total: row.total };
    const bucket = byState.get(row.state_code);
    if (bucket) bucket.push(entry);
    else byState.set(row.state_code, [entry]);
  }
  const out: { stateCode: string; city: CanonicalCity }[] = [];
  for (const [stateCode, stateRows] of byState) {
    for (const city of groupCityRows(stateCode, stateRows)) {
      out.push({ stateCode, city });
    }
  }
  return out;
}

/**
 * WP-4: listing counts per (canonical city, specialty) across the whole
 * directory, from one GROUP BY over the dentists table. Raw city rows
 * are grouped with the same WP-2 normaliser as the city counts, so a
 * specialty count is the merged canonical-city count. Used by the
 * specialty x city pages (sibling links), the city hubs (specialty
 * links) and sitemap-cities (which combos clear the depth gate).
 */
export type SpecialtyCityCount = {
  stateCode: string;
  city: CanonicalCity;
  specialty: string;
  total: number;
};

export async function getCanonicalSpecialtyCounts(): Promise<SpecialtyCityCount[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT state_code, city, specialty, COUNT(*)::int AS total
    FROM dentists
    WHERE is_test = FALSE AND city <> '' AND specialty <> ''
    GROUP BY state_code, city, specialty
  `) as { state_code: string; city: string; specialty: string; total: number }[];
  const buckets = new Map<string, { stateCode: string; specialty: string; rows: CityRow[] }>();
  for (const row of rows) {
    const key = `${row.state_code}::${row.specialty}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { stateCode: row.state_code, specialty: row.specialty, rows: [] };
      buckets.set(key, bucket);
    }
    bucket.rows.push({ city: row.city, total: row.total });
  }
  const out: SpecialtyCityCount[] = [];
  for (const bucket of buckets.values()) {
    for (const city of groupCityRows(bucket.stateCode, bucket.rows)) {
      out.push({ stateCode: bucket.stateCode, city, specialty: bucket.specialty, total: city.total });
    }
  }
  return out;
}

/**
 * WP-4: the facts a specialty x city page prints about its own list —
 * how many of the listings are marked accepting new patients, and the
 * highest stored rating in the set (ratings are the directory's real
 * imported values; the top row is reported as stored, never adjusted).
 * City matching uses the same canonical variant expansion as
 * searchDentists.
 */
export type SpecialtyCityStatsData = {
  acceptingCount: number;
  topRated: Dentist | null;
};

export async function getSpecialtyCityStats(
  stateCode: string,
  city: string,
  specialty: string
): Promise<SpecialtyCityStatsData> {
  const conditions: string[] = ["is_test = FALSE", "state_code = $1", "specialty = $2"];
  const params: (string | boolean)[] = [stateCode.toUpperCase(), specialty];
  let idx = 3;
  const variants = await getCityVariants(stateCode, city);
  if (variants && variants.length > 0) {
    const placeholders = variants.map(() => `$${idx++}`).join(", ");
    conditions.push(`LOWER(city) IN (${placeholders})`);
    params.push(...variants.map((v) => v.toLowerCase()));
  } else {
    conditions.push(`LOWER(city) = $${idx++}`);
    params.push(city.toLowerCase());
  }
  const where = `WHERE ${conditions.join(" AND ")}`;
  const sql = getSql();
  const countRows = (await sql.query(
    `SELECT COUNT(*) FILTER (WHERE accepting_new_patients)::int AS accepting FROM dentists ${where}`,
    params
  )) as { accepting: number }[];
  const topRows = (await sql.query(
    `SELECT ${ALL_COLS} FROM dentists ${where} AND review_count > 0 ORDER BY rating DESC, review_count DESC, id LIMIT 1`,
    params
  )) as Row[];
  return {
    acceptingCount: countRows[0]?.accepting ?? 0,
    topRated: topRows[0] ? rowToDentist(topRows[0]) : null,
  };
}

// All raw stored spellings of the canonical city a name/slug refers to,
// or undefined when the data holds no city in that group.
async function getCityVariants(stateCode: string, city: string): Promise<string[] | undefined> {
  const rows = await getCityRowsForState(stateCode);
  const mergeKey = cityMergeKey(stateCode, city);
  const variants = rows
    .filter((r) => cityMergeKey(stateCode, r.city) === mergeKey)
    .map((r) => r.city);
  return variants.length > 0 ? variants : undefined;
}

export async function getDentistById(npi: string): Promise<Dentist | undefined> {
  return getDentistByIdWithSql(npi, getSql());
}

export async function getDentistBySlug(slug: string): Promise<Dentist | undefined> {
  return getDentistBySlugWithSql(slug, getSql());
}

export type SearchOpts = {
  state?: string;
  city?: string;
  specialty?: string;
  acceptingOnly?: boolean;
  location?: string;
  name?: string;
  page?: number;
  perPage?: number;
};

export type SearchResult = {
  results: Dentist[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};

export async function searchDentists(opts: SearchOpts): Promise<SearchResult> {
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const perPage = Math.min(100, Math.max(1, Math.floor(opts.perPage ?? 20)));
  const offset = (page - 1) * perPage;

  const conditions: string[] = ["is_test = FALSE"];
  const params: (string | boolean)[] = [];
  let idx = 1;

  if (opts.state) {
    conditions.push(`state_code = $${idx++}`);
    params.push(opts.state.toUpperCase());
  }
  if (opts.city) {
    // WP-2: a city filter matches the whole canonical city — every raw
    // spelling variant stored for it — so a merged city page shows all of
    // the city's listings, not just the ones under one spelling. Variant
    // expansion is per state (merge keys are per state); without a state,
    // keep the exact match the search page has always used.
    const variants = opts.state ? await getCityVariants(opts.state, opts.city) : undefined;
    if (variants && variants.length > 0) {
      const placeholders = variants.map(() => `$${idx++}`).join(", ");
      conditions.push(`LOWER(city) IN (${placeholders})`);
      params.push(...variants.map((v) => v.toLowerCase()));
    } else {
      conditions.push(`LOWER(city) = $${idx++}`);
      params.push(opts.city.toLowerCase());
    }
  }
  if (opts.specialty) {
    conditions.push(`specialty = $${idx++}`);
    params.push(opts.specialty);
  }
  if (opts.acceptingOnly) {
    conditions.push(`accepting_new_patients = TRUE`);
  }
  if (opts.location && opts.location.trim()) {
    conditions.push(`LOWER(city || ' ' || state || ' ' || state_code) LIKE $${idx++}`);
    params.push(`%${opts.location.trim().toLowerCase()}%`);
  }
  if (opts.name && opts.name.trim()) {
    const normalizedName = normalizeDentistSearchQuery(opts.name);
    if (normalizedName) {
      const pattern = `%${normalizedName}%`;
      const searchableName = `TRIM(regexp_replace(LOWER(name), '[^a-z0-9]+', ' ', 'g'))`;
      const searchablePractice = `TRIM(regexp_replace(LOWER(practice_name), '[^a-z0-9]+', ' ', 'g'))`;
      conditions.push(`(${searchableName} LIKE $${idx} OR ${searchablePractice} LIKE $${idx})`);
      idx++;
      params.push(pattern);
    }
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const sql = getSql();
  const countStmt = `SELECT COUNT(*)::int AS n FROM dentists ${where}`;
  const countRows = (await sql.query(countStmt, params)) as { n: number }[];
  const total = countRows[0]?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  if (total === 0) {
    return { results: [], total: 0, page, perPage, totalPages: 1 };
  }

  const limitIdx = idx++;
  const offsetIdx = idx++;
  const dataStmt = `SELECT ${ALL_COLS} FROM dentists ${where} ORDER BY id LIMIT $${limitIdx} OFFSET $${offsetIdx}`;
  const dataRows = (await sql.query(dataStmt, [...params, perPage, offset])) as Row[];

  return {
    results: dataRows.map(rowToDentist),
    total,
    page,
    perPage,
    totalPages,
  };
}

/**
 * WP-3: local dataset context for one profile — the counts and nearby
 * alternatives the profile-enrichment sections render from. Every value
 * is computed from the dentists table at render time (profiles are
 * ISR-cached); nothing is estimated. Returns null when the profile's
 * city cannot be resolved to a canonical (WP-2) city.
 */
export type ProfileLocalContextData = {
  canonicalCity: string;
  canonicalCitySlug: string;
  cityTotal: number;
  specialtyTotal: number;
  otherCities: { name: string; total: number }[];
  /** Same-specialty listings in the state but outside this city. */
  sameSpecialtyElsewhere: Dentist[];
};

export async function getProfileLocalContext(d: Dentist): Promise<ProfileLocalContextData | null> {
  const stateCode = d.address.stateCode?.toUpperCase();
  if (!stateCode || !d.address.city) return null;

  const cities = await getCanonicalCitiesForState(stateCode);
  const canonical = findCityBySlug(stateCode, cities, slugify(d.address.city));
  if (!canonical) return null;

  const citySearch = await searchDentists({
    state: stateCode,
    city: canonical.displayName,
    page: 1,
    perPage: 1,
  });
  const specialtySearch = await searchDentists({
    state: stateCode,
    city: canonical.displayName,
    specialty: d.specialty,
    page: 1,
    perPage: 1,
  });

  const otherCities = cities
    .filter((c) => c.mergeKey !== canonical.mergeKey)
    .sort((a, b) => b.total - a.total || a.displayName.localeCompare(b.displayName))
    .slice(0, 6)
    .map((c) => ({ name: c.displayName, total: c.total }));

  // Same specialty elsewhere in the state: one bounded page of results,
  // filtered to listings outside this canonical city. Ordering follows
  // searchDentists (by id), the same order the city modules use.
  const stateSpecialty = await searchDentists({
    state: stateCode,
    specialty: d.specialty,
    page: 1,
    perPage: 100,
  });
  const sameSpecialtyElsewhere = stateSpecialty.results
    .filter(
      (s) =>
        s.slug !== d.slug &&
        !!s.address.city &&
        cityMergeKey(stateCode, s.address.city) !== canonical.mergeKey
    )
    .slice(0, 6);

  return {
    canonicalCity: canonical.displayName,
    canonicalCitySlug: canonical.canonicalSlug,
    cityTotal: citySearch.total,
    specialtyTotal: specialtySearch.total,
    otherCities,
    sameSpecialtyElsewhere,
  };
}

/**
 * WP-5: services data (see ./services for the taxonomy and the claim
 * flow that produces it). Services live in a `services text[]` column
 * on dentists, added by the WP-5 migration in scripts/migrate.ts.
 * Until that migration is run against the live database the column
 * does not exist and every query below fails — each function catches
 * that and degrades to "no services data", so profiles, service
 * pages and the sitemap render exactly as they did before WP-5.
 * Stored values are validated back against the taxonomy on read, so
 * a stray string in the column can never surface on the site.
 */
function normalizeServiceSlugs(raw: unknown): string[] {
  let values: unknown[] = [];
  if (Array.isArray(raw)) {
    values = raw;
  } else if (typeof raw === "string") {
    // Defensive fallback if a driver ever returns the Postgres array
    // literal form ("{a,b}") instead of a JS array.
    values = raw
      .replace(/^\{|\}$/g, "")
      .split(",")
      .map((s) => s.trim().replace(/^"|"$/g, ""))
      .filter(Boolean);
  }
  const wanted = new Set(
    values.filter((v): v is string => typeof v === "string")
  );
  return SERVICE_DEFS.filter((d) => wanted.has(d.slug)).map((d) => d.slug);
}

/** The services recorded on one dentist record (taxonomy slugs). */
export async function getDentistServices(dentistId: string): Promise<string[]> {
  try {
    const sql = getSql();
    const rows = (await sql.query(`SELECT services FROM dentists WHERE id = $1 LIMIT 1`, [
      dentistId,
    ])) as { services: unknown }[];
    return rows[0] ? normalizeServiceSlugs(rows[0].services) : [];
  } catch {
    return [];
  }
}

export type ServiceCityCount = {
  stateCode: string;
  city: CanonicalCity;
  serviceSlug: string;
  total: number;
};

/**
 * WP-5: counts of CLAIMED listings per (canonical city, service),
 * from one GROUP BY over the dentists table with the services array
 * unnested. Raw city rows are grouped with the same WP-2 normaliser
 * as the specialty counts, so a service count is the merged
 * canonical-city count. Used by the service x city pages (sibling
 * links) and sitemap-cities (which combinations clear the gate).
 */
export async function getCanonicalServiceCounts(): Promise<ServiceCityCount[]> {
  try {
    const sql = getSql();
    const rows = (await sql`
      SELECT state_code, city, unnest(services) AS service_slug, COUNT(*)::int AS total
      FROM dentists
      WHERE is_test = FALSE AND is_claimed = TRUE AND city <> ''
        AND services IS NOT NULL AND cardinality(services) > 0
      GROUP BY state_code, city, service_slug
    `) as { state_code: string; city: string; service_slug: string; total: number }[];
    const buckets = new Map<string, { stateCode: string; serviceSlug: string; rows: CityRow[] }>();
    for (const row of rows) {
      if (!findServiceBySlug(row.service_slug)) continue;
      const key = `${row.state_code}::${row.service_slug}`;
      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = { stateCode: row.state_code, serviceSlug: row.service_slug, rows: [] };
        buckets.set(key, bucket);
      }
      bucket.rows.push({ city: row.city, total: row.total });
    }
    const out: ServiceCityCount[] = [];
    for (const bucket of buckets.values()) {
      for (const city of groupCityRows(bucket.stateCode, bucket.rows)) {
        out.push({ stateCode: bucket.stateCode, city, serviceSlug: bucket.serviceSlug, total: city.total });
      }
    }
    return out;
  } catch {
    return [];
  }
}

// Shared WHERE builder for the two service x city queries below: the
// claimed listings in one canonical city (WP-2 variant expansion,
// exactly as searchDentists / getSpecialtyCityStats match cities)
// whose services include the given taxonomy slug.
function serviceCityWhere(
  stateCode: string,
  variants: string[] | undefined,
  city: string,
  serviceSlug: string
): { where: string; params: (string | boolean)[] } {
  const conditions: string[] = ["is_test = FALSE", "is_claimed = TRUE", "state_code = $1"];
  const params: (string | boolean)[] = [stateCode.toUpperCase()];
  let idx = 2;
  if (variants && variants.length > 0) {
    const placeholders = variants.map(() => `$${idx++}`).join(", ");
    conditions.push(`LOWER(city) IN (${placeholders})`);
    params.push(...variants.map((v) => v.toLowerCase()));
  } else {
    conditions.push(`LOWER(city) = $${idx++}`);
    params.push(city.toLowerCase());
  }
  conditions.push(`$${idx++} = ANY(services)`);
  params.push(serviceSlug);
  return { where: `WHERE ${conditions.join(" AND ")}`, params };
}

export type ServiceCityListings = {
  results: Dentist[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};

/** The claimed listings behind one service x city page, paginated. */
export async function getServiceCityListings(
  stateCode: string,
  city: string,
  serviceSlug: string,
  page = 1,
  perPage = 20
): Promise<ServiceCityListings> {
  const safePage = Math.max(1, Math.floor(page));
  const safePerPage = Math.min(100, Math.max(1, Math.floor(perPage)));
  const empty: ServiceCityListings = {
    results: [],
    total: 0,
    page: safePage,
    perPage: safePerPage,
    totalPages: 1,
  };
  try {
    const variants = await getCityVariants(stateCode, city);
    const { where, params } = serviceCityWhere(stateCode, variants, city, serviceSlug);
    const sql = getSql();
    const countRows = (await sql.query(
      `SELECT COUNT(*)::int AS n FROM dentists ${where}`,
      params
    )) as { n: number }[];
    const total = countRows[0]?.n ?? 0;
    if (total === 0) return empty;
    const totalPages = Math.max(1, Math.ceil(total / safePerPage));
    const offset = (safePage - 1) * safePerPage;
    const dataRows = (await sql.query(
      `SELECT ${ALL_COLS} FROM dentists ${where} ORDER BY id LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, safePerPage, offset]
    )) as Row[];
    return {
      results: dataRows.map(rowToDentist),
      total,
      page: safePage,
      perPage: safePerPage,
      totalPages,
    };
  } catch {
    return empty;
  }
}

export type ServiceCityStatsData = {
  acceptingCount: number;
  topRated: Dentist | null;
};

/** The facts a service x city page prints about its own list. */
export async function getServiceCityStats(
  stateCode: string,
  city: string,
  serviceSlug: string
): Promise<ServiceCityStatsData> {
  try {
    const variants = await getCityVariants(stateCode, city);
    const { where, params } = serviceCityWhere(stateCode, variants, city, serviceSlug);
    const sql = getSql();
    const countRows = (await sql.query(
      `SELECT COUNT(*) FILTER (WHERE accepting_new_patients)::int AS accepting FROM dentists ${where}`,
      params
    )) as { accepting: number }[];
    const topRows = (await sql.query(
      `SELECT ${ALL_COLS} FROM dentists ${where} AND review_count > 0 ORDER BY rating DESC, review_count DESC, id LIMIT 1`,
      params
    )) as Row[];
    return {
      acceptingCount: countRows[0]?.accepting ?? 0,
      topRated: topRows[0] ? rowToDentist(topRows[0]) : null,
    };
  } catch {
    return { acceptingCount: 0, topRated: null };
  }
}

export type CityCount = { city: string; stateCode: string; total: number };

export async function getTopCities(count: number): Promise<CityCount[]> {
  const sql = getSql();
  const rows = (await sql.query(
    `SELECT city, state_code, COUNT(*)::int AS total
     FROM dentists
     WHERE city <> '' AND is_test = FALSE
     GROUP BY city, state_code
     ORDER BY total DESC, city ASC
     LIMIT $1`,
    [count]
  )) as { city: string; state_code: string; total: number }[];
  return rows.map((r) => ({ city: r.city, stateCode: r.state_code, total: r.total }));
}

export async function getFeaturedDentists(count: number): Promise<Dentist[]> {
  const sql = getSql();
  const rows = (await sql.query(
    `SELECT ${ALL_COLS} FROM dentists WHERE is_test = FALSE ORDER BY rating DESC, review_count DESC, accepting_new_patients DESC LIMIT $1`,
    [count]
  )) as Row[];
  return rows.map(rowToDentist);
}
