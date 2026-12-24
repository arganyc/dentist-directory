/**
 * Single source for the directory-wide "last updated" stamp used by the
 * sitemap routes.
 *
 * WP-1 (2026-12-23) replaced the hard-coded '2026-06-20' that was frozen in
 * two places (src/app/sitemap.xml/route.ts and
 * src/app/api/sitemap-static/route.ts). This constant is a real value: the
 * date of the most recent directory-wide content or template change. Update
 * it in the same PR as any such change.
 *
 * Per-page dates always win over this fallback: blog posts use
 * blogLastModified() from ./blog-seo, and cities with authored hub content
 * use the entry's updatedDate from ./city-content.
 */
export const SITE_LAST_UPDATED = "2026-12-23";
