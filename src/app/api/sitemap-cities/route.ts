import { NextResponse } from 'next/server'
import { getSql } from '@/lib/db'
import { slugify, stateNameByCode, US_STATES } from '@/lib/dentists'
import { SITE_LAST_UPDATED } from '@/lib/site-dates'
import { cityContentLastModified } from '@/lib/city-content'

// WP-1: city listing pages were missing from every sitemap. This route
// lists canonical city pages with at least MIN_LISTINGS dentist listings.
// Served as /sitemap-cities.xml via the rewrite in next.config.ts, the same
// pattern as sitemap-static and sitemap-dentists-*.
const MIN_LISTINGS = 10
const SITEMAP_CACHE_SECONDS = 3600 // 1 hour (was 7 days on the other sitemaps)

export async function GET() {
  const base = 'https://www.usdentistsdirectory.com'
  const sql = getSql()

  // Listing counts come straight from the dentists table, grouped the same
  // way searchDentists matches cities (case-insensitive city, per state).
  // NOTE: city strings are raw NPI values — spelling variants are counted
  // separately until the Phase 1 city-normalisation pass merges them.
  const rows = (await sql`
    SELECT state_code, LOWER(city) AS city_key, COUNT(*)::int AS total
    FROM dentists
    WHERE is_test = FALSE AND city <> ''
    GROUP BY state_code, LOWER(city)
    HAVING COUNT(*) >= ${MIN_LISTINGS}
    ORDER BY state_code, city_key
  `) as { state_code: string; city_key: string; total: number }[]

  const knownCodes = new Set(US_STATES.map((s) => s.code))
  const seen = new Set<string>()
  const urls: { loc: string; lastmod: string }[] = []

  for (const row of rows) {
    // Skip territory/unlisted state codes, matching getDirectoryCoverage.
    if (!knownCodes.has(row.state_code)) continue
    const stateSlug = slugify(stateNameByCode(row.state_code))
    const citySlug = slugify(row.city_key)
    if (!stateSlug || !citySlug) continue
    const loc = `${base}/dentists/${stateSlug}/${citySlug}`
    // Distinct raw city strings can slugify to the same canonical URL.
    if (seen.has(loc)) continue
    seen.add(loc)
    urls.push({
      loc,
      // Real per-page date where authored hub content exists; otherwise the
      // directory-wide content/template stamp from @/lib/site-dates. The
      // dentists table carries no per-record timestamp to derive from.
      lastmod: cityContentLastModified(stateSlug, citySlug) ?? SITE_LAST_UPDATED,
    })
  }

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
