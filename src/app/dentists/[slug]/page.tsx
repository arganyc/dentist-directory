import Link from "next/link";
import { notFound } from "next/navigation";
import Rating from "@/components/Rating";
import GoogleReviews from "@/components/GoogleReviews";
import { GOOGLE_REVIEW_LISTINGS } from "@/lib/google-reviews";
import { stateNameByCode, type Dentist } from "@/lib/dentists";
import { getDentistBySlug, getDentistServices, getProfileLocalContext, searchDentists } from "@/lib/dentists-data";
import { serviceLabels } from "@/lib/services";
import { cityFaqJsonLd, cityPagePath, profileBreadcrumbJsonLd, statePagePath } from "@/lib/city-seo";
import {
  isPilotProfileState,
  pilotProfileCity,
  profileFaqs,
  profileLocalContextLines,
} from "@/lib/profile-enrichment";
import {
  hasReviewAggregate,
  profileAboutText,
  providerIdentityForDentist,
  validNpi,
  visibleProfileReviews,
} from "@/lib/dentist-profile-ui";
import { getReviewsForDentist } from "@/lib/reviews";
import { getWebsiteTestimonialsForDentist } from "@/lib/website-testimonials-data";

const SITE_URL = "https://www.usdentistsdirectory.com";

function buildJsonLd(d: Dentist): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_URL}/dentists/${d.slug}`,
    url: `${SITE_URL}/dentists/${d.slug}`,
    name: d.practiceName || d.name,
    description: `${d.name}${d.credentials ? `, ${d.credentials}` : ""} — ${d.specialty} in ${d.address.city}, ${d.address.stateCode}`,
    medicalSpecialty: d.specialty,
    address: {
      "@type": "PostalAddress",
      streetAddress: d.address.street || undefined,
      addressLocality: d.address.city || undefined,
      addressRegion: d.address.stateCode || undefined,
      postalCode: d.address.zip || undefined,
      addressCountry: "US",
    },
  };
  if (d.phone) schema.telephone = d.phone;
  if (d.website) {
    schema.sameAs = d.website.startsWith("http") ? d.website : `https://${d.website}`;
  }
  if (d.reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: d.rating,
      reviewCount: d.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }
  const npi = validNpi(d.id);
  if (npi) {
    schema.identifier = {
      "@type": "PropertyValue",
      propertyID: "NPI",
      value: npi,
    };
  }
  return schema;
}

// Keep profiles cached, but check for manual database edits after five minutes.
// App-mediated publishing also invalidates its specific profile on save.
// Time-based ISR refreshes on the next visit, not on a background schedule.
export const revalidate = 300;

// We don't prerender any of the ~64k profiles at build time. With dynamicParams
// defaulting to true, each profile is generated on its first request and then
// cached/served as static HTML until revalidation. Providing
// generateStaticParams (even empty) is what opts this dynamic route into the
// full-route cache instead of rendering on every request.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: PageProps<"/dentists/[slug]">) {
  const { slug } = await props.params;
  const d = await getDentistBySlug(slug);
  if (!d) return { title: "Dentist not found" };
  const desc = `${d.name}${d.credentials ? `, ${d.credentials}` : ""} — ${d.specialty} in ${d.address.city}, ${d.address.stateCode}. Contact: ${d.phone}.`;
  return {
    title: `${d.name}${d.credentials ? `, ${d.credentials}` : ""} — ${d.specialty} in ${d.address.city}, ${d.address.stateCode}`,
    description: desc,
    // WP-2: profiles previously shipped no canonical tag at all. The
    // self-referencing canonical matches the profile's JSON-LD @id/url.
    alternates: {
      canonical: `${SITE_URL}/dentists/${d.slug}`,
    },
    robots: d.isTest ? { index: false, follow: false } : undefined,
    openGraph: {
      title: `${d.name} — ${d.specialty}`,
      description: desc,
      type: "profile",
    },
  };
}

export default async function DentistProfile(props: PageProps<"/dentists/[slug]">) {
  const { slug } = await props.params;
  const d = await getDentistBySlug(slug);
  if (!d) notFound();
  const reviews = visibleProfileReviews(d, getReviewsForDentist(d.id, 4));
  const websiteTestimonials = d.isTest ? [] : getWebsiteTestimonialsForDentist(d.id);
  const providerIdentity = providerIdentityForDentist(d);
  const showReviewAggregate = hasReviewAggregate(d);

  const initials = d.name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const jsonLd = d.isTest ? null : buildJsonLd(d);
  const breadcrumbJsonLd = d.isTest ? null : profileBreadcrumbJsonLd(d);
  const statePath = d.address.stateCode ? statePagePath(d.address.stateCode) : null;
  const cityPath =
    d.address.city && d.address.stateCode ? cityPagePath(d.address.stateCode, d.address.city) : null;
  const stateName = d.address.stateCode ? stateNameByCode(d.address.stateCode) : "";

  // "More dentists in [City]" module: sibling profiles from the same city,
  // linking back up to the city hub so profiles reinforce the city layer.
  const siblings =
    !d.isTest && cityPath
      ? (
          await searchDentists({
            state: d.address.stateCode,
            city: d.address.city,
            page: 1,
            perPage: 9,
          })
        ).results
          .filter((s) => s.slug !== d.slug)
          .slice(0, 8)
      : [];

  // WP-3 profile enrichment (pilot metros only: Washington DC, Houston,
  // Chicago). Data-derived local context + FAQs, built solely from the
  // listing's own fields and real directory counts — see
  // @/lib/profile-enrichment. The state pre-gate keeps every other
  // profile on exactly its previous rendering and query load; claimed
  // profiles in the pilot metros get the same additive sections.
  const localContext =
    !d.isTest && isPilotProfileState(d.address.stateCode)
      ? await getProfileLocalContext(d)
      : null;
  const enrichment =
    localContext && pilotProfileCity(d.address.stateCode, localContext.canonicalCitySlug)
      ? localContext
      : null;
  // WP-5: services the practice selected when it claimed its listing
  // (see @/lib/services). Only claimed profiles can have services —
  // the selection is the practice's own statement — and until the
  // WP-5 migration adds the dentists.services column the lookup
  // degrades to an empty list, leaving every profile unchanged.
  const claimedServiceLabels =
    d.isClaimed && !d.isTest ? serviceLabels(await getDentistServices(d.id)) : [];
  const enrichmentLines = enrichment ? profileLocalContextLines(d, enrichment) : [];
  const faqs = enrichment ? profileFaqs(d, enrichment) : [];
  const faqJsonLd = !d.isTest && faqs.length > 0 ? cityFaqJsonLd(faqs) : null;

  return (
    <div className="bg-slate-50">
      {jsonLd && (
        <script
          type="application/ld+json"
          // Stringify and strip "<" to avoid any chance of an XSS escape via injected JSON.
          // The dentist data comes from our own DB, but defense-in-depth is cheap.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 pb-16 pt-10 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-blue-100">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            /{" "}
            {statePath && cityPath ? (
              <>
                <Link href={statePath} className="hover:text-white">
                  Dentists in {stateName}
                </Link>{" "}
                /{" "}
                <Link href={cityPath} className="hover:text-white">
                  Dentists in {d.address.city}, {d.address.stateCode}
                </Link>{" "}
                / <span className="text-white">{d.name}</span>
              </>
            ) : (
              <>
                <Link href="/dentists" className="hover:text-white">
                  Dentists
                </Link>{" "}
                / <span className="text-white">{d.name}</span>
              </>
            )}
          </nav>
          {d.isTest && (
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-950">
              Demo profile — testing only. This is not a real dentist or practice.
            </div>
          )}
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div
              aria-hidden
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white text-3xl font-bold text-blue-700 shadow-lg"
            >
              {initials || "DR"}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                {d.specialty}
              </p>
              <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
                {d.name}
                {d.credentials && <span className="text-blue-100">, {d.credentials}</span>}
              </h1>
              {d.practiceName && d.practiceName !== d.name && (
                <p className="mt-1 text-lg text-blue-100">{d.practiceName}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/20">
                  {showReviewAggregate ? (
                    <Rating value={d.rating} count={d.reviewCount} />
                  ) : (
                    <span className="text-sm font-semibold text-white">No reviews yet</span>
                  )}
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
                  {d.membershipTier === "PREMIUM_PLUS"
                    ? "Premium Plus"
                    : d.membershipTier === "PROFESSIONAL"
                      ? "Professional"
                      : "Free listing"}
                </span>
                {d.isClaimed && (
                  <span className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white shadow">
                    ✓ Claimed
                  </span>
                )}
                {d.acceptingNewPatients ? (
                  <span className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white shadow">
                    ✓ Accepting New Patients
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-500 px-3 py-1.5 text-xs font-semibold text-white">
                    Not accepting new patients
                  </span>
                )}
                {d.yearsExperience > 0 && (
                  <span className="text-sm text-blue-100">
                    {d.yearsExperience}+ years in practice
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-10 max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <h2 className="text-xl font-bold text-slate-900">About</h2>
              <p className="mt-3 leading-relaxed text-slate-700">
                {profileAboutText(d)}
              </p>
              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-lg bg-blue-50/50 px-3 py-2 ring-1 ring-blue-100">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {providerIdentity.label}
                  </span>
                  <p className="mt-0.5 font-mono text-slate-800">{providerIdentity.value}</p>
                </div>
                <div className="rounded-lg bg-blue-50/50 px-3 py-2 ring-1 ring-blue-100">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Specialty
                  </span>
                  <p className="mt-0.5 text-slate-800">{d.specialty}</p>
                </div>
              </div>
            </section>

            {claimedServiceLabels.length > 0 && (
              <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
                <h2 className="text-xl font-bold text-slate-900">Services offered</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Selected by the practice when it claimed this listing.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {claimedServiceLabels.map((label) => (
                    <li
                      key={label}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800 ring-1 ring-blue-100"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {enrichment && enrichmentLines.length > 0 && (
              <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
                <h2 className="text-xl font-bold text-slate-900">
                  About this listing in {enrichment.canonicalCity}, {d.address.stateCode}
                </h2>
                {enrichmentLines.map((line, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-slate-700">
                    {line}
                  </p>
                ))}
                {enrichment.otherCities.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-slate-900">
                      Dentists in other {stateName} cities
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {enrichment.otherCities.map((c) => (
                        <li key={c.name}>
                          <Link
                            href={cityPagePath(d.address.stateCode, c.name)}
                            className="inline-block rounded-full bg-slate-50 px-3 py-1.5 text-sm text-blue-700 ring-1 ring-blue-100 transition hover:bg-blue-50"
                          >
                            {c.name} ({c.total.toLocaleString()})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Patient Reviews ({d.reviewCount.toLocaleString()})
                </h2>
                {showReviewAggregate && (
                  <div className="flex items-center gap-2">
                    <Rating value={d.rating} />
                  </div>
                )}
              </div>
              {reviews.length > 0 ? (
                <ul className="mt-5 divide-y divide-blue-50">
                {reviews.map((r, i) => (
                  <li key={i} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{r.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {r.author} · {r.date}
                        </p>
                      </div>
                      <Rating value={r.rating} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{r.body}</p>
                  </li>
                ))}
                </ul>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-slate-600">
                  No patient review text has been published for this listing yet.
                </p>
              )}
            </section>
            {!d.isTest && Object.hasOwn(GOOGLE_REVIEW_LISTINGS, d.id) && <GoogleReviews dentistId={d.id} />}
            {websiteTestimonials.length > 0 && (
              <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
                <h2 className="text-xl font-bold text-slate-900">From the practice’s website</h2>
                <p className="mt-2 text-sm text-slate-600">Practice-supplied testimonials, republished with permission. These are separate from reviews submitted to this directory and do not affect its rating.</p>
                <ul className="mt-4 divide-y divide-blue-50">
                  {websiteTestimonials.map((testimonial, index) => (
                    <li key={index} className="space-y-2 py-4">
                      <blockquote className="whitespace-pre-line text-sm text-slate-700">{testimonial.body}</blockquote>
                      <p className="text-sm font-semibold text-slate-900">{testimonial.author}{testimonial.date ? ` · ${testimonial.date}` : ""}</p>
                      <a href={testimonial.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="text-sm text-blue-700 underline">View original testimonial</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {enrichment && faqs.length > 0 && (
              <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
                <h2 className="text-xl font-bold text-slate-900">
                  Frequently asked questions
                </h2>
                <dl className="mt-4 space-y-5">
                  {faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="font-semibold text-slate-900">{faq.question}</dt>
                      <dd className="mt-1 leading-relaxed text-slate-700">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <h2 className="text-base font-bold text-slate-900">Contact</h2>
              <dl className="mt-3 space-y-3 text-sm">
                {(d.address.street || d.address.city) && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Address
                    </dt>
                    <dd className="mt-1 text-slate-800">
                      {d.address.street && (
                        <>
                          {d.address.street}
                          <br />
                        </>
                      )}
                      {d.address.city}
                      {d.address.stateCode && `, ${d.address.stateCode}`}
                      {d.address.zip && ` ${d.address.zip}`}
                    </dd>
                  </div>
                )}
                {d.phone && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${d.phone}`}
                        className="font-semibold text-blue-700 hover:underline"
                      >
                        {d.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {d.website && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Website
                    </dt>
                    <dd className="mt-1">
                      {/*
                        Premium subscribers get do-follow outbound links (SEO juice
                        they're paying for). Free listings keep rel="nofollow" so we
                        don't hand out link equity for free.
                      */}
                      <a
                        href={d.website.startsWith("http") ? d.website : `https://${d.website}`}
                        target="_blank"
                        rel={d.isPremium ? "noopener noreferrer" : "nofollow noopener noreferrer"}
                        className="break-all font-semibold text-blue-700 hover:underline"
                      >
                        {d.website.replace(/^https?:\/\//, "")}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
              {d.phone && (
                <a
                  href={`tel:${d.phone}`}
                  className="mt-5 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Call to Schedule
                </a>
              )}
              {providerIdentity.npiVerified ? (
                <p className="mt-3 text-xs text-slate-500">
                  Verified via NPI Registry · NPI #{providerIdentity.value}
                </p>
              ) : (
                <p className="mt-3 text-xs text-slate-500">
                  {providerIdentity.label} #{providerIdentity.value}
                </p>
              )}
            </div>

            {d.isClaimed ? (
              <div className="rounded-xl bg-emerald-600 p-6 text-white shadow-sm">
                <h2 className="text-base font-bold">Claimed profile</h2>
                <p className="mt-2 text-sm text-emerald-50">
                  This profile has completed the listing claim step.
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-blue-600 p-6 text-white shadow-sm">
                <h2 className="text-base font-bold">Are you this dentist?</h2>
                <p className="mt-2 text-sm text-blue-100">
                  Claim your listing to update your profile, add photos, and capture new patient
                  leads.
                </p>
                <Link
                  href={`/claim?practice=${encodeURIComponent(d.slug)}`}
                  className="mt-4 inline-block rounded-md bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Claim listing →
                </Link>
              </div>
            )}
            {d.isTest ? (
              <div className="rounded-xl bg-slate-800 p-6 text-white shadow-sm">
                <h2 className="text-base font-bold">Demo checkout disabled</h2>
                <p className="mt-2 text-sm text-slate-200">
                  Membership visuals are safe to test here. No payment link is active on demo profiles.
                </p>
              </div>
            ) : d.membershipTier === "BASIC" ? (
              <div className="rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-6 text-white shadow-sm">
                <h2 className="text-base font-bold">Upgrade to Premium</h2>
                <p className="mt-2 text-sm text-amber-50">Get priority placement, more patient leads, and analytics.</p>
                <div className="mt-4 space-y-2">
                  <a href="https://buy.stripe.com/6oU14meqt6KbelLfqMaZi00" target="_blank" rel="noopener noreferrer" className="block rounded-md bg-white px-4 py-2 text-center text-sm font-semibold text-orange-600 hover:bg-amber-50">⭐ Professional — $29/mo</a>
                  <a href="https://buy.stripe.com/8x27sK5TX1pR91r3I4aZi02" target="_blank" rel="noopener noreferrer" className="block rounded-md bg-white/20 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-white/30">⭐ Professional — $279/yr</a>
                  <a href="https://buy.stripe.com/bJe00i2HL0lN5Pf4M8aZi03" target="_blank" rel="noopener noreferrer" className="block rounded-md bg-white px-4 py-2 text-center text-sm font-semibold text-orange-600 hover:bg-amber-50">👑 Premium Plus — $79/mo</a>
                  <a href="https://buy.stripe.com/3cIbJ0gyBecD5PfdiEaZi04" target="_blank" rel="noopener noreferrer" className="block rounded-md bg-white/20 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-white/30">👑 Premium Plus — $759/yr</a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-sm">
                <h2 className="text-base font-bold">
                  {d.membershipTier === "PREMIUM_PLUS" ? "Premium Plus member" : "Professional member"}
                </h2>
                <p className="mt-2 text-sm text-emerald-50">
                  Premium profile benefits are active for this listing.
                </p>
              </div>
            )}
          </aside>
        </div>

        {cityPath && siblings.length > 0 && (
          <section className="mt-10 rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
            <h2 className="text-xl font-bold text-slate-900">
              More dentists in {d.address.city}, {d.address.stateCode}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {siblings.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/dentists/${s.slug}`}
                    className="block rounded-lg bg-slate-50 px-4 py-3 transition hover:bg-blue-50"
                  >
                    <span className="font-semibold text-slate-900">
                      {s.name}
                      {s.credentials ? `, ${s.credentials}` : ""}
                    </span>
                    <span className="block text-sm text-slate-600">{s.specialty}</span>
                    {enrichment && s.practiceName && s.practiceName !== s.name && (
                      <span className="block text-sm text-slate-600">{s.practiceName}</span>
                    )}
                    {enrichment && s.acceptingNewPatients && (
                      <span className="block text-sm font-medium text-emerald-700">
                        Accepting new patients
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={cityPath}
              className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              View all dentists in {d.address.city}, {d.address.stateCode} →
            </Link>
          </section>
        )}

        {enrichment && enrichment.sameSpecialtyElsewhere.length > 0 && (
          <section className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
            <h2 className="text-xl font-bold text-slate-900">
              More {d.specialty} dentists in {stateName}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {d.specialty} listings elsewhere in {stateName}, outside{" "}
              {enrichment.canonicalCity}:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {enrichment.sameSpecialtyElsewhere.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/dentists/${s.slug}`}
                    className="block rounded-lg bg-slate-50 px-4 py-3 transition hover:bg-blue-50"
                  >
                    <span className="font-semibold text-slate-900">
                      {s.name}
                      {s.credentials ? `, ${s.credentials}` : ""}
                    </span>
                    <span className="block text-sm text-slate-600">
                      {s.address.city}, {s.address.stateCode}
                    </span>
                    {s.acceptingNewPatients && (
                      <span className="block text-sm font-medium text-emerald-700">
                        Accepting new patients
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10">
          <Link
            href="/dentists"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            ← Back to all dentists
          </Link>
        </div>
      </div>
    </div>
  );
}

