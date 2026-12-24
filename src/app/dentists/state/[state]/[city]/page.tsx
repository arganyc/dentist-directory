import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import DentistCard from "@/components/DentistCard";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import { slugify, stateNameByCode, US_STATES } from "@/lib/dentists";
import { findCityBySlug } from "@/lib/city-normalization";
import {
  getCanonicalCitiesForState,
  getCanonicalSpecialtyCounts,
  searchDentists,
} from "@/lib/dentists-data";
import {
  findSpecialtyByValue,
  GENERAL_DENTISTRY,
  isSpecialtyLaunchMetro,
  SPECIALTY_DEFS,
  SPECIALTY_MIN_LISTINGS,
  specialtyPagePath,
} from "@/lib/specialties";
import { getCityContent } from "@/lib/city-content";
import {
  cityBreadcrumbJsonLd,
  cityFaqJsonLd,
  cityItemListJsonLd,
  cityMetaDescription,
} from "@/lib/city-seo";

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

export async function generateMetadata(props: PageProps<"/dentists/state/[state]/[city]">) {
  const params = await props.params;
  const stateParam = params.state ?? "";
  const cityParam = params.city ?? "";
  const stateCode = codeFromParam(stateParam) ?? stateParam.toUpperCase();
  // WP-2: metadata names the canonical city, and the canonical URL is the
  // canonical city page even when the request used a variant slug (the
  // page itself permanent-redirects those to the canonical URL).
  let canonicalSlug = cityParam;
  let cityName = slugToCity(cityParam);
  try {
    const group = findCityBySlug(stateCode, await getCanonicalCitiesForState(stateCode), cityParam);
    if (group) {
      canonicalSlug = group.canonicalSlug;
      cityName = group.displayName;
    }
  } catch {
    // Fall back to the slug-derived name and URL, as before WP-2.
  }
  const content = getCityContent(slugify(stateNameByCode(stateCode)), slugify(cityName));
  let description = content?.metaDescription;
  if (!description) {
    let total: number | undefined;
    try {
      const result = await searchDentists({ state: stateCode, city: cityName, page: 1, perPage: 1 });
      total = result.total;
    } catch {
      total = undefined;
    }
    description = cityMetaDescription(cityName, stateCode, total);
  }
  return {
    title: `Find a Dentist in ${cityName}, ${stateCode} | USDentistsDirectory`,
    description,
    alternates: {
      canonical: `/dentists/${stateParam}/${canonicalSlug}`,
    },
  };
}

export default async function CityDentistsPage(props: PageProps<"/dentists/state/[state]/[city]">) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const stateParam = params.state ?? "";
  const cityParam = params.city ?? "";
  const pageParam = parseInt(pickString(searchParams?.page), 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  const stateCode = codeFromParam(stateParam) ?? stateParam.toUpperCase();
  // WP-2: resolve the requested slug to its canonical city group. A
  // variant slug (a misspelling, truncation or alternate spelling of the
  // city) permanent-redirects to the canonical city page; the canonical
  // page then serves every listing stored under any of the group's raw
  // spellings via searchDentists' variant expansion.
  const canonicalCities = await getCanonicalCitiesForState(stateCode);
  const group = findCityBySlug(stateCode, canonicalCities, cityParam);
  if (group && group.canonicalSlug !== cityParam) {
    const dest = new URLSearchParams();
    if (page > 1) dest.set("page", String(page));
    const query = dest.toString();
    permanentRedirect(`/dentists/${stateParam}/${group.canonicalSlug}${query ? `?${query}` : ""}`);
  }
  const desiredCity = group?.displayName ?? slugToCity(cityParam);
  const availableCities = canonicalCities
    .map((c) => c.displayName)
    .sort((a, b) => a.localeCompare(b));

  const { results, total, totalPages, page: currentPage } = await searchDentists({
    state: stateCode,
    city: desiredCity,
    page,
    perPage: PER_PAGE,
  });

  // WP-2: a city URL with no listings at all is a junk or mistyped URL,
  // not a page — 404 it instead of serving an empty, indexable listing.
  // (Filtered or out-of-range views of a real city keep total > 0 and are
  // unaffected.)
  if (total === 0) {
    notFound();
  }

  const startIndex = total === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
  const endIndex = Math.min(currentPage * PER_PAGE, total);

  const stateName = stateNameByCode(stateCode);
  const content = getCityContent(slugify(stateName), slugify(desiredCity));

  // WP-4: link down to this city's specialty pages that cleared the
  // launch gates (WP-4 launch metro + the depth gate), in registry
  // order. General Dentistry is skipped — its intent is this city page
  // itself. Non-launch metros render no section and pay no query.
  let specialtyLinks: { label: string; href: string; total: number }[] = [];
  if (group && isSpecialtyLaunchMetro(stateCode, group.canonicalSlug)) {
    try {
      const counts = await getCanonicalSpecialtyCounts();
      specialtyLinks = counts
        .filter(
          (c) =>
            c.stateCode === stateCode &&
            c.city.mergeKey === group.mergeKey &&
            c.total >= SPECIALTY_MIN_LISTINGS &&
            c.specialty !== GENERAL_DENTISTRY.value
        )
        .map((c) => {
          const def = findSpecialtyByValue(c.specialty);
          return def
            ? {
                label: def.label,
                href: specialtyPagePath(stateCode, desiredCity, def.value),
                total: c.total,
                order: SPECIALTY_DEFS.indexOf(def),
              }
            : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
        .sort((a, b) => a.order - b.order)
        .map(({ label, href, total }) => ({ label, href, total }));
    } catch {
      specialtyLinks = [];
    }
  }

  const jsonLd: Record<string, unknown>[] = [
    cityBreadcrumbJsonLd({ stateCode, city: desiredCity }),
  ];
  if (results.length > 0) {
    jsonLd.push(
      cityItemListJsonLd({ stateCode, city: desiredCity, dentists: results, total, startPosition: startIndex })
    );
  }
  if (content && content.faqs.length > 0) {
    jsonLd.push(cityFaqJsonLd(content.faqs));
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
            </Link>{" "}/ <Link href={`/dentists/${stateParam}`} className="hover:text-blue-700">Dentists in {stateName}</Link>{" "}/ <span className="text-slate-700">Dentists in {desiredCity}, {stateCode}</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Dentists in {desiredCity}, {stateCode}
          </h1>
          <p className="mt-2 text-slate-600">
            {total === 0 ? (
              <>No dentists found in {desiredCity}, {stateCode}</>
            ) : (
              <>
                Showing <span className="font-semibold text-slate-900">{startIndex.toLocaleString()}</span>–
                <span className="font-semibold text-slate-900">{endIndex.toLocaleString()}</span> of {" "}
                <span className="font-semibold text-slate-900">{total.toLocaleString()}</span> dentists in {desiredCity}, {stateCode}
              </>
            )}
          </p>
          {content && (
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{content.intro}</p>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <Filters availableCities={availableCities} />

        <main>
          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-blue-200 bg-white p-12 text-center">
              <h2 className="text-lg font-semibold text-slate-900">No dentists found</h2>
              <p className="mt-2 text-sm text-slate-600">Try a different city or remove filters.</p>
              <Link
                href={`/dentists/${stateParam}`}
                className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Back to {stateCode}
              </Link>
            </div>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                {results.map((d) => (
                  <DentistCard key={d.id} dentist={d} />
                ))}
              </div>
              <Pagination
                page={currentPage}
                totalPages={totalPages}
                basePath={`/dentists/${stateParam}/${cityParam}`}
                searchParams={flatten(searchParams ?? {})}
              />
            </>
          )}
        </main>
      </div>

      {specialtyLinks.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
              Dentist specialties in {desiredCity}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {specialtyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-100"
                >
                  {link.label} ({link.total.toLocaleString()})
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {content && (
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="space-y-10">
            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                What patients usually compare in {desiredCity}
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {content.patientNeeds.map((need) => (
                  <div key={need} className="rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                    {need}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Dental services people search for near {desiredCity}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {content.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Neighborhoods and nearby areas
              </h2>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {content.neighborhoods.map((neighborhood) => (
                  <li key={neighborhood} className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    {neighborhood}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Emergency dental care in {desiredCity}, {stateCode}
              </h2>
              <p className="mt-3 text-slate-600">{content.emergencyNote}</p>
              <p className="mt-3 text-slate-600">
                For life-threatening symptoms, difficulty breathing, major facial trauma, or severe
                spreading infection symptoms, seek emergency medical care. For urgent dental problems,
                a local dental office can explain whether same-day evaluation is possible.
              </p>
            </section>

            <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
              <div className="mt-5 space-y-5">
                {content.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-bold text-slate-900">{faq.question}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
