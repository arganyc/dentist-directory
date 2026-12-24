import { NextResponse } from 'next/server'
import { slugify, stateNameByCode, US_STATES } from '@/lib/dentists'
import { getCanonicalCityCounts } from '@/lib/dentists-data'
import { SITE_LAST_UPDATED } from '@/lib/site-dates'
import { cityContentLastModified } from '@/lib/city-content'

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

  const urls: { loc: string; lastmod: string }[] = []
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
    })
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
    <priority>0.8</priority>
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
