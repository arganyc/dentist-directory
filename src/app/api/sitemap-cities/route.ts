import { NextResponse } from 'next/server'
import { slugify, stateNameByCode, US_STATES } from '@/lib/dentists'
import { getCanonicalCityCounts, getCanonicalServiceCounts, getCanonicalSpecialtyCounts } from '@/lib/dentists-data'
import { SITE_LAST_UPDATED } from '@/lib/site-dates'
import { cityContentLastModified } from '@/lib/city-content'
import {
  findSpecialtyByValue,
  GENERAL_DENTISTRY,
  isSpecialtyLaunchMetro,
  SPECIALTY_MIN_LISTINGS,
  specialtyPagePath,
} from '@/lib/specialties'
import { findServiceBySlug, SERVICE_MIN_LISTINGS, servicePagePath } from '@/lib/services'

// WP-1: city listing pages were missing from every sitemap. This route
// lists canonical city pages with at least MIN_LISTINGS dentist listings.
// Served as /sitemap-cities.xml via the rewrite in next.config.ts, the same
// pattern as sitemap-static and sitemap-dentists-*.
//
// WP-2: counts come from the canonical city groups (see
// @/lib/city-normalization via getCanonicalCityCounts) — spelling variants
// of a city are summed into their canonical city, the threshold applies
// to the merged count, and only the canonical city URL is listed.
const MIN_LISTINGS = 10
const SITEMAP_CACHE_SECONDS = 3600 // 1 hour (was 7 days on the other sitemaps)

export async function GET() {
  const base = 'https://www.usdentistsdirectory.com'

  const knownCodes = new Set(US_STATES.map((s) => s.code))
  const entries = await getCanonicalCityCounts()

  const urls: { loc: string; lastmod: string; priority: string }[] = []
  for (const { stateCode, city } of entries) {
    // Skip territory/unlisted state codes, matching getDirectoryCoverage.
    if (!knownCodes.has(stateCode)) continue
    if (city.total < MIN_LISTINGS) continue
    const stateSlug = slugify(stateNameByCode(stateCode))
    if (!stateSlug || !city.canonicalSlug) continue
    urls.push({
      loc: `${base}/dentists/${stateSlug}/${city.canonicalSlug}`,
      // Real per-page date where authored hub content exists; otherwise the
      // directory-wide content/template stamp from @/lib/site-dates. The
      // dentists table carries no per-record timestamp to derive from.
      lastmod: cityContentLastModified(stateSlug, city.canonicalSlug) ?? SITE_LAST_UPDATED,
      priority: '0.8',
    })
  }

  // WP-4: specialty x city pages that clear both launch gates (WP-4
  // launch metro + the depth gate) join the same sitemap. The pages are
  // data-driven with no authored per-page date, so they take the
  // directory-wide stamp, like non-hub cities. General Dentistry is
  // excluded: its URL redirects to the city page.
  try {
    const specialtyCounts = await getCanonicalSpecialtyCounts()
    for (const entry of specialtyCounts) {
      if (!knownCodes.has(entry.stateCode)) continue
      if (entry.total < SPECIALTY_MIN_LISTINGS) continue
      if (!isSpecialtyLaunchMetro(entry.stateCode, entry.city.canonicalSlug)) continue
      const def = findSpecialtyByValue(entry.specialty)
      if (!def || def.value === GENERAL_DENTISTRY.value) continue
      urls.push({
        loc: `${base}${specialtyPagePath(entry.stateCode, entry.city.displayName, def.value)}`,
        lastmod: SITE_LAST_UPDATED,
        priority: '0.7',
      })
    }
  } catch {
    // City URLs still emit if the specialty count query fails.
  }

  // WP-5: service x city pages join the sitemap once a combination
  // clears the claimed-count gate (SERVICE_MIN_LISTINGS claimed
  // listings in the canonical city that selected the service). The
  // counts query degrades to empty until the WP-5 migration adds
  // dentists.services, and the claimed-with-services set starts at
  // zero, so at WP-5 launch this block adds no URLs — by design.
  try {
    const serviceCounts = await getCanonicalServiceCounts()
    for (const entry of serviceCounts) {
      if (!knownCodes.has(entry.stateCode)) continue
      if (entry.total < SERVICE_MIN_LISTINGS) continue
      const def = findServiceBySlug(entry.serviceSlug)
      if (!def) continue
      urls.push({
        loc: `${base}${servicePagePath(entry.stateCode, entry.city.displayName, def.slug)}`,
        lastmod: SITE_LAST_UPDATED,
        priority: '0.7',
      })
    }
  } catch {
    // City and specialty URLs still emit if the service count query fails.
  }
  urls.sort((a, b) => a.loc.localeCompare(b.loc))

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, s-maxage=${SITEMAP_CACHE_SECONDS}, stale-while-revalidate=86400`,
    },
  })
}
