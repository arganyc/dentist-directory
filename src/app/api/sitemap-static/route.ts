import { NextResponse } from 'next/server'
import { US_STATES, slugify } from '@/lib/dentists'

import { blogPosts } from '@/lib/blog'
import { blogLastModified } from '@/lib/blog-seo'
import { dmvLandingPages } from '@/lib/dmv-growth'

const SITE_LAST_UPDATED = '2026-06-20'
const SITEMAP_CACHE_SECONDS = 604800 // 7 days

export async function GET() {
  const base = 'https://www.usdentistsdirectory.com'

  const staticUrls = [
    { loc: base, priority: '1.0', changefreq: 'daily' },
    { loc: `${base}/dentists`, priority: '0.9', changefreq: 'daily' },
    { loc: `${base}/dentists-by-state`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${base}/dmv-dentists`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${base}/for-dentists`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/dentist-success-hub`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/dentos`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/for-dentists/claim-outreach`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/for-dentists/google-business-profile-strategy`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/tools/dental-cancellation-loss-calculator`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/pricing`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${base}/claim`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${base}/blog`, priority: '0.8', changefreq: 'weekly' },
  ]

  const dmvUrls = dmvLandingPages.map((page) => ({
    loc: `${base}/dmv-dentists/${page.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: SITE_LAST_UPDATED,
  }))

  const blogUrls = blogPosts.map((post) => ({
    loc: `${base}/blog/${post.slug}`,
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: blogLastModified(post) ?? SITE_LAST_UPDATED,
  }))

  const stateUrls = US_STATES.map((state) => ({
    loc: `${base}/dentists/${slugify(state.name)}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: SITE_LAST_UPDATED,
  }))

  const allUrls = [...staticUrls, ...stateUrls, ...dmvUrls, ...blogUrls]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${'lastmod' in u ? u.lastmod : SITE_LAST_UPDATED}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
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
