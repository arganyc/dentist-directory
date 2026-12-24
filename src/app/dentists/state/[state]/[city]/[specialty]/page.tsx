import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import DentistCard from "@/components/DentistCard";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import { slugify, stateNameByCode, US_STATES } from "@/lib/dentists";
import { findCityBySlug } from "@/lib/city-normalization";
import {
  getCanonicalCitiesForState,
  getCanonicalServiceCounts,
  getCanonicalSpecialtyCounts,
  getServiceCityListings,
  getServiceCityStats,
  getSpecialtyCityStats,
  searchDentists,
} from "@/lib/dentists-data";
import {
  cityFaqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceItemListJsonLd,
  serviceMetaDescription,
  specialtyBreadcrumbJsonLd,
  specialtyItemListJsonLd,
  specialtyMetaDescription,
} from "@/lib/city-seo";
import {
  findServiceBySlug,
  SERVICE_DEFS,
  SERVICE_MIN_LISTINGS,
  serviceContextLines,
  serviceFaqs,
  servicePagePath,
  type ServiceDef,
  type ServicePageStats,
} from "@/lib/services";
import {
  findSpecialtyBySlug,
  GENERAL_DENTISTRY,
  isSpecialtyLaunchMetro,
  SPECIALTY_DEFS,
  SPECIALTY_MIN_LISTINGS,
  specialtyContextLines,
  specialtyFaqs,
  specialtyPagePath,
  type SpecialtyPageStats,
} from "@/lib/specialties";

type SearchParams = Record<string, string | string[] | undefined>;

const PER_PAGE = 20;

function pickString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function flatten(params: SearchParams): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    const normalized = pickString(value);
    if (normalized && key !== "state" && key !== "city") {
      out[key] = normalized;
    }
  }
  return out;
}

function slugToCity(slug: string): string {
  if (!slug) return "";
  const decoded = decodeURIComponent(slug.replace(/\+/g, " "));
  return decoded.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function codeFromParam(stateParam: string): string | undefined {
  const param = stateParam.trim();
  if (!param) return undefined;
  if (param.length === 2) return param.toUpperCase();
  const normalized = param.replace(/-/g, " ").toLowerCase();
  const found = US_STATES.find((s) => s.name.toLowerCase() === normalized);
  return found?.code;
}

export async function generateMetadata(
  props: PageProps<"/dentists/state/[state]/[city]/[specialty]">
) {
  const params = await props.params;
  const stateParam = params.state ?? "";
  const cityParam = params.city ?? "";
  const specialtyParam = params.specialty ?? "";
  const stateCode = codeFromParam(stateParam) ?? stateParam.toUpperCase();
  const def = findSpecialtyBySlug(specialtyParam);
  // WP-5: the fourth segment can also be a service slug (see the
  // dispatch in the page component below).
  const serviceDef = def ? undefined : findServiceBySlug(specialtyParam);
  if (!def && !serviceDef) return {};
  let canonicalSlug = cityParam;
  let cityName = slugToCity(cityParam);
  try {
    const group = findCityBySlug(stateCode, await getCanonicalCitiesForState(stateCode), cityParam);
    if (group) {
      canonicalSlug = group.canonicalSlug;
      cityName = group.displayName;
    }
  } catch {
    // Fall back to the slug-derived name and URL, as the city page does.
  }
  if (serviceDef) {
    // WP-5: service x city metadata — the count is claimed listings
    // that selected the service (zero until claims accumulate).
    let serviceCount: number | undefined;
    try {
      const result = await getServiceCityListings(stateCode, cityName, serviceDef.slug, 1, 1);
      serviceCount = result.total;
    } catch {
      serviceCount = undefined;
    }
    return {
      title: `${serviceDef.pageLabel} in ${cityName}, ${stateCode} | USDentistsDirectory`,
      description: serviceMetaDescription(serviceDef.pageLabel, cityName, stateCode, serviceCount),
      alternates: {
        canonical: `/dentists/${stateParam}/${canonicalSlug}/${serviceDef.slug}`,
      },
    };
  }
  if (!def) return {};
  let count: number | undefined;
  try {
    const result = await searchDentists({
      state: stateCode,
      city: cityName,
      specialty: def.value,
      page: 1,
      perPage: 1,
    });
    count = result.total;
  } catch {
    count = undefined;
  }
  return {
    title: `${def.label} in ${cityName}, ${stateCode} | USDentistsDirectory`,
    description: specialtyMetaDescription(def.label, cityName, stateCode, count),
    alternates: {
      canonical: `/dentists/${stateParam}/${canonicalSlug}/${def.slug}`,
    },
  };
}

export default async function SpecialtyCityPage(
  props: PageProps<"/dentists/state/[state]/[city]/[specialty]">
) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const stateParam = params.state ?? "";
  const cityParam = params.city ?? "";
  const specialtyParam = params.specialty ?? "";
  const pageParam = parseInt(pickString(searchParams?.page), 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  const stateCode = codeFromParam(stateParam) ?? stateParam.toUpperCase();

  // WP-4: the specialty segment must be one of the eight specialty
  // values actually stored in the data (see @/lib/specialties) — any
  // other segment is not a page.
  const def = findSpecialtyBySlug(specialtyParam);
  if (!def) {
    // WP-5: the same segment can be a service slug from the claim-
    // form taxonomy (see @/lib/services). The two slug namespaces are
    // disjoint by construction, so there is no ambiguity: specialty
    // first, then service, then not a page.
    const serviceDef = findServiceBySlug(specialtyParam);
    if (!serviceDef) {
      notFound();
    }
    return (
      <ServiceCityPage
        serviceDef={serviceDef}
        stateParam={stateParam}
        cityParam={cityParam}
        stateCode={stateCode}
        page={page}
        searchParams={searchParams ?? {}}
      />
    );
  }

  // Resolve the city to its WP-2 canonical group, exactly as the city
  // page does: variant spellings permanent-redirect to the canonical
  // specialty URL, and a city the data does not hold is not a page.
  const canonicalCities = await getCanonicalCitiesForState(stateCode);
  const group = findCityBySlug(stateCode, canonicalCities, cityParam);
  if (!group) {
    notFound();
  }
  if (group.canonicalSlug !== cityParam) {
    const dest = new URLSearchParams();
    if (page > 1) dest.set("page", String(page));
    const query = dest.toString();
    permanentRedirect(
      `/dentists/${stateParam}/${group.canonicalSlug}/${def.slug}${query ? `?${query}` : ""}`
    );
  }
  const cityName = group.displayName;

  // WP-4 launch gate: specialty pages launch in the five WP-4 metros
  // only (see SPECIALTY_LAUNCH_METROS); everywhere else the route 404s
  // in this package, however deep the listings are.
  if (!isSpecialtyLaunchMetro(stateCode, group.canonicalSlug)) {
    notFound();
  }

  // General Dentistry is the city hub's own intent (it is the large
  // majority of every city's listings) — send its specialty URL to the
  // canonical city page instead of duplicating it.
  if (def.value === GENERAL_DENTISTRY.value) {
    permanentRedirect(`/dentists/${stateParam}/${group.canonicalSlug}`);
  }

  const { results, total, totalPages, page: currentPage } = await searchDentists({
    state: stateCode,
    city: cityName,
    specialty: def.value,
    page,
    perPage: PER_PAGE,
  });

  // Depth gate: below the minimum the combination is a thin page, not
  // a launch page — 404 it and keep it out of the sitemap, the same
  // treatment WP-2 gives zero-listing city URLs.
  if (total < SPECIALTY_MIN_LISTINGS) {
    notFound();
  }

  const startIndex = (currentPage - 1) * PER_PAGE + 1;
  const endIndex = Math.min(currentPage * PER_PAGE, total);
  const stateName = stateNameByCode(stateCode);
  const pagePath = specialtyPagePath(stateCode, cityName, def.value);

  const statsData = await getSpecialtyCityStats(stateCode, cityName, def.value);
  const stats: SpecialtyPageStats = {
    count: total,
    cityTotal: group.total,
    acceptingCount: statsData.acceptingCount,
    topRated: statsData.topRated
      ? {
          name: statsData.topRated.practiceName || statsData.topRated.name,
          rating: statsData.topRated.rating,
          reviewCount: statsData.topRated.reviewCount,
        }
      : null,
  };
  const contextLines = specialtyContextLines(def, cityName, stateCode, stats);
  const faqs = specialtyFaqs(def, cityName, stateCode, stats);

  // Sibling specialties in this city that also clear the depth gate,
  // in SPECIALTY_DEFS order (the plan's build order rides on the same
  // registry). General Dentistry is skipped: its page is the city hub.
  let siblings: { def: (typeof SPECIALTY_DEFS)[number]; total: number }[] = [];
  try {
    const counts = await getCanonicalSpecialtyCounts();
    siblings = SPECIALTY_DEFS.filter((d) => d.value !== def.value && d.value !== GENERAL_DENTISTRY.value)
      .map((d) => {
        const row = counts.find(
          (c) => c.stateCode === stateCode && c.city.mergeKey === group.mergeKey && c.specialty === d.value
        );
        return { def: d, total: row?.total ?? 0 };
      })
      .filter((s) => s.total >= SPECIALTY_MIN_LISTINGS);
  } catch {
    siblings = [];
  }

  const availableCities = canonicalCities
    .map((c) => c.displayName)
    .sort((a, b) => a.localeCompare(b));

  const jsonLd: Record<string, unknown>[] = [
    specialtyBreadcrumbJsonLd({ stateCode, city: cityName, label: def.label }),
  ];
  if (results.length > 0) {
    jsonLd.push(
      specialtyItemListJsonLd({
        stateCode,
        city: cityName,
        label: def.label,
        path: pagePath,
        dentists: results,
        total,
        startPosition: startIndex,
      })
    );
  }
  if (faqs.length > 0) {
    jsonLd.push(cityFaqJsonLd(faqs));
  }

  return (
    <div className="bg-slate-50">
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <div className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-700">
              Home
            </Link>{" "}
            /{" "}
            <Link href={`/dentists/${stateParam}`} className="hover:text-blue-700">
              Dentists in {stateName}
            </Link>{" "}
            /{" "}
            <Link
              href={`/dentists/${stateParam}/${group.canonicalSlug}`}
              className="hover:text-blue-700"
            >
              Dentists in {cityName}, {stateCode}
            </Link>{" "}
            / <span className="text-slate-700">{def.label} in {cityName}, {stateCode}</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            {def.label} in {cityName}, {stateCode}
          </h1>
          <p className="mt-2 text-slate-600">
            Showing <span className="font-semibold text-slate-900">{startIndex.toLocaleString()}</span>–
            <span className="font-semibold text-slate-900">{endIndex.toLocaleString()}</span> of{" "}
            <span className="font-semibold text-slate-900">{total.toLocaleString()}</span> {def.label.toLowerCase()} in {cityName}, {stateCode}
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
            Browse the {total.toLocaleString()} {def.label.toLowerCase()} listed in {cityName},{" "}
            {stateCode} — practice names, addresses and phone numbers, with a link to each full
            listing. For every dentist in the city, see{" "}
            <Link
              href={`/dentists/${stateParam}/${group.canonicalSlug}`}
              className="font-medium text-blue-700 hover:text-blue-800"
            >
              Dentists in {cityName}, {stateCode}
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <Filters availableCities={availableCities} />

        <main>
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((d) => (
              <DentistCard key={d.id} dentist={d} />
            ))}
          </div>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            basePath={pagePath}
            searchParams={flatten(searchParams ?? {})}
          />
        </main>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="space-y-10">
          <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
              The {def.label.toLowerCase()} listed in {cityName}
            </h2>
            <ul className="mt-5 space-y-3">
              {contextLines.map((line) => (
                <li key={line} className="rounded-md bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700">
                  {line}
                </li>
              ))}
            </ul>
          </section>

          {siblings.length > 0 && (
            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Other specialties in {cityName}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <Link
                    key={s.def.slug}
                    href={specialtyPagePath(stateCode, cityName, s.def.value)}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-100"
                  >
                    {s.def.label} ({s.total.toLocaleString()})
                  </Link>
                ))}
                <Link
                  href={`/dentists/${stateParam}/${group.canonicalSlug}`}
                  className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-50"
                >
                  All dentists in {cityName} ({group.total.toLocaleString()})
                </Link>
              </div>
            </section>
          )}

          <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-slate-900">{faq.question}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/**
 * WP-5: service x city page — the same fourth-segment route as the
 * specialty pages, rendering the CLAIMED listings in a canonical
 * city that selected one service in the claim form (see
 * @/lib/services). The page exists only at or above
 * SERVICE_MIN_LISTINGS claimed listings for the combination; below
 * the gate it 404s and stays out of the sitemap. Unlike the WP-4
 * specialty pages there is no launch-metro gate: the claimed-count
 * gate is the launch mechanism — a page unlocks wherever in the
 * country claimed practices offering the service reach the threshold.
 * At WP-5 launch the claimed-with-services dataset is empty, so every
 * service URL 404s; that is the designed state, verified at launch.
 */
async function ServiceCityPage(props: {
  serviceDef: ServiceDef;
  stateParam: string;
  cityParam: string;
  stateCode: string;
  page: number;
  searchParams: SearchParams;
}) {
  const { serviceDef, stateParam, cityParam, stateCode, page, searchParams } = props;

  // Resolve the city to its WP-2 canonical group, exactly as the
  // specialty page does: variant spellings permanent-redirect to the
  // canonical service URL, and a city the data does not hold is not
  // a page.
  const canonicalCities = await getCanonicalCitiesForState(stateCode);
  const group = findCityBySlug(stateCode, canonicalCities, cityParam);
  if (!group) {
    notFound();
  }
  if (group.canonicalSlug !== cityParam) {
    const dest = new URLSearchParams();
    if (page > 1) dest.set("page", String(page));
    const query = dest.toString();
    permanentRedirect(
      `/dentists/${stateParam}/${group.canonicalSlug}/${serviceDef.slug}${query ? `?${query}` : ""}`
    );
  }
  const cityName = group.displayName;

  const { results, total, totalPages, page: currentPage } = await getServiceCityListings(
    stateCode,
    cityName,
    serviceDef.slug,
    page,
    PER_PAGE
  );

  // Depth gate on CLAIMED listings that selected the service: below
  // the minimum the combination is not a page — 404 it and keep it
  // out of the sitemap, the same treatment WP-4 gives thin specialty
  // combinations and WP-2 gives zero-listing city URLs.
  if (total < SERVICE_MIN_LISTINGS) {
    notFound();
  }

  const startIndex = (currentPage - 1) * PER_PAGE + 1;
  const endIndex = Math.min(currentPage * PER_PAGE, total);
  const stateName = stateNameByCode(stateCode);
  const pagePath = servicePagePath(stateCode, cityName, serviceDef.slug);

  const statsData = await getServiceCityStats(stateCode, cityName, serviceDef.slug);
  const stats: ServicePageStats = {
    count: total,
    acceptingCount: statsData.acceptingCount,
    topRated: statsData.topRated
      ? {
          name: statsData.topRated.practiceName || statsData.topRated.name,
          rating: statsData.topRated.rating,
          reviewCount: statsData.topRated.reviewCount,
        }
      : null,
  };
  const contextLines = serviceContextLines(serviceDef, cityName, stateCode, stats);
  const faqs = serviceFaqs(serviceDef, cityName, stateCode, stats);

  // Sibling services in this city that also clear the claimed-count
  // gate, in SERVICE_DEFS (taxonomy) order.
  let siblings: { def: ServiceDef; total: number }[] = [];
  try {
    const counts = await getCanonicalServiceCounts();
    siblings = SERVICE_DEFS.filter((d) => d.slug !== serviceDef.slug)
      .map((d) => {
        const row = counts.find(
          (c) => c.stateCode === stateCode && c.city.mergeKey === group.mergeKey && c.serviceSlug === d.slug
        );
        return { def: d, total: row?.total ?? 0 };
      })
      .filter((s) => s.total >= SERVICE_MIN_LISTINGS);
  } catch {
    siblings = [];
  }

  const availableCities = canonicalCities
    .map((c) => c.displayName)
    .sort((a, b) => a.localeCompare(b));

  const jsonLd: Record<string, unknown>[] = [
    serviceBreadcrumbJsonLd({ stateCode, city: cityName, pageLabel: serviceDef.pageLabel }),
  ];
  if (results.length > 0) {
    jsonLd.push(
      serviceItemListJsonLd({
        stateCode,
        city: cityName,
        pageLabel: serviceDef.pageLabel,
        path: pagePath,
        dentists: results,
        total,
        startPosition: startIndex,
      })
    );
  }
  if (faqs.length > 0) {
    jsonLd.push(cityFaqJsonLd(faqs));
  }

  return (
    <div className="bg-slate-50">
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <div className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-700">
              Home
            </Link>{" "}
            /{" "}
            <Link href={`/dentists/${stateParam}`} className="hover:text-blue-700">
              Dentists in {stateName}
            </Link>{" "}
            /{" "}
            <Link
              href={`/dentists/${stateParam}/${group.canonicalSlug}`}
              className="hover:text-blue-700"
            >
              Dentists in {cityName}, {stateCode}
            </Link>{" "}
            / <span className="text-slate-700">{serviceDef.pageLabel} in {cityName}, {stateCode}</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            {serviceDef.pageLabel} in {cityName}, {stateCode}
          </h1>
          <p className="mt-2 text-slate-600">
            Showing <span className="font-semibold text-slate-900">{startIndex.toLocaleString()}</span>–
            <span className="font-semibold text-slate-900">{endIndex.toLocaleString()}</span> of{" "}
            <span className="font-semibold text-slate-900">{total.toLocaleString()}</span> claimed practices offering {serviceDef.label.toLowerCase()} in {cityName}, {stateCode}
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
            Browse the {total.toLocaleString()} claimed practices in {cityName}, {stateCode} that
            say they offer {serviceDef.label.toLowerCase()} — each practice claimed its listing
            and selected this service itself. For every dentist in the city, see{" "}
            <Link
              href={`/dentists/${stateParam}/${group.canonicalSlug}`}
              className="font-medium text-blue-700 hover:text-blue-800"
            >
              Dentists in {cityName}, {stateCode}
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <Filters availableCities={availableCities} />

        <main>
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((d) => (
              <DentistCard key={d.id} dentist={d} />
            ))}
          </div>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            basePath={pagePath}
            searchParams={flatten(searchParams ?? {})}
          />
        </main>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="space-y-10">
          <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
              {serviceDef.pageLabel} in {cityName} — about this list
            </h2>
            <ul className="mt-5 space-y-3">
              {contextLines.map((line) => (
                <li key={line} className="rounded-md bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700">
                  {line}
                </li>
              ))}
            </ul>
          </section>

          {siblings.length > 0 && (
            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Other services in {cityName}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <Link
                    key={s.def.slug}
                    href={servicePagePath(stateCode, cityName, s.def.slug)}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-100"
                  >
                    {s.def.pageLabel} ({s.total.toLocaleString()})
                  </Link>
                ))}
                <Link
                  href={`/dentists/${stateParam}/${group.canonicalSlug}`}
                  className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-50"
                >
                  All dentists in {cityName} ({group.total.toLocaleString()})
                </Link>
              </div>
            </section>
          )}

          <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="mt-5 space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-slate-900">{faq.question}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
