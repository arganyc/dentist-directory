export const GOOGLE_REVIEW_LISTINGS: Record<string, { query: string; name: string; website: string; postalCode: string; streetNumber: string }> = {
  "1548412174": {
    query: "Washington Center for Dentistry 1430 K Street NW Washington DC 20005",
    name: "Washington Center for Dentistry",
    website: "washdent.com",
    postalCode: "20005",
    streetNumber: "1430",
  },
};

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  photoUrl?: string;
  sourceUrl: string;
  rating?: number;
  publishedAt?: string;
  text: string;
};
export type GoogleReviewsResult = {
  reviews: GoogleReview[];
  mapsUrl: string;
  attributions: { name: string; url: string }[];
};
export class GoogleReviewsError extends Error {
  code: string;
  status: number;
  constructor(code: string, status: number) { super(code); this.code = code; this.status = status; }
}
const object = (value: unknown): Record<string, unknown> => value && typeof value === "object" ? value as Record<string, unknown> : {};
const text = (value: unknown) => typeof value === "string" ? value : "";
function safeUrl(value: unknown): string | undefined {
  try {
    const url = new URL(text(value));
    return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
  } catch { return undefined; }
}

export async function loadGoogleReviews(id: string, apiKey: string | undefined, request: typeof fetch = fetch): Promise<GoogleReviewsResult> {
  const listing = Object.hasOwn(GOOGLE_REVIEW_LISTINGS, id) ? GOOGLE_REVIEW_LISTINGS[id] : undefined;
  if (!listing) throw new GoogleReviewsError("listing_not_enabled", 404);
  if (!apiKey) throw new GoogleReviewsError("not_configured", 503);
  // IDs-only search has a separate no-cost SKU. Never use a wildcard field mask.
  const search = await request("https://places.googleapis.com/v1/places:searchText", {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "places.id" },
    body: JSON.stringify({ textQuery: listing.query, pageSize: 1 }),
  });
  if (!search.ok) throw new GoogleReviewsError(search.status === 429 ? "quota_reached" : "provider_unavailable", search.status === 429 ? 429 : 503);
  const searchData = object(await search.json());
  const candidates = Array.isArray(searchData.places) ? searchData.places : [];
  const placeId = text(object(candidates[0]).id);
  if (!/^[A-Za-z0-9_-]{8,200}$/.test(placeId)) throw new GoogleReviewsError("place_not_found", 404);
  // One Place Details request per deliberate click. No retries, writes, or caches.
  const details = await request(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "id,displayName,formattedAddress,websiteUri,googleMapsUri,reviews,attributions" },
  });
  if (!details.ok) throw new GoogleReviewsError(details.status === 429 ? "quota_reached" : "provider_unavailable", details.status === 429 ? 429 : 503);
  const data = object(await details.json());
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  let websiteHost = "";
  try { websiteHost = new URL(text(data.websiteUri)).hostname.replace(/^www\./, ""); } catch { /* fail closed below */ }
  const address = text(data.formattedAddress);
  if (normalize(text(object(data.displayName).text)) !== normalize(listing.name) || websiteHost !== listing.website || !address.includes(listing.postalCode) || !address.includes(listing.streetNumber)) {
    throw new GoogleReviewsError("place_match_needs_review", 409);
  }
  const mapsUrl = safeUrl(data.googleMapsUri);
  if (!mapsUrl) throw new GoogleReviewsError("provider_unavailable", 503);
  const reviews = (Array.isArray(data.reviews) ? data.reviews : []).slice(0, 5).flatMap((raw): GoogleReview[] => {
    const row = object(raw);
    const author = object(row.authorAttribution);
    const body = text(object(row.originalText).text) || text(object(row.text).text);
    const authorName = text(author.displayName);
    const sourceUrl = safeUrl(row.googleMapsUri);
    // Do not display unattributed content or substitute an invented reviewer.
    if (!body || !authorName || !sourceUrl) return [];
    return [{ author: authorName, authorUrl: safeUrl(author.uri), photoUrl: safeUrl(author.photoUri), sourceUrl,
      rating: typeof row.rating === "number" && row.rating >= 1 && row.rating <= 5 ? row.rating : undefined,
      publishedAt: typeof row.publishTime === "string" && Number.isFinite(Date.parse(row.publishTime)) ? row.publishTime : undefined,
      text: body }];
  });
  const attributions = (Array.isArray(data.attributions) ? data.attributions : []).flatMap((raw) => {
    const row = object(raw); const name = text(row.provider); const url = safeUrl(row.providerUri);
    return name && url ? [{ name, url }] : [];
  });
  return { reviews, mapsUrl, attributions };
}

export function createGoogleReviewsHandler(deps: { apiKey: () => string | undefined; request?: typeof fetch }) {
  return async (request: Request): Promise<Response> => {
    const headers = { "Cache-Control": "private, no-store, max-age=0", "Vercel-CDN-Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
    const json = (data: unknown, status = 200) => Response.json(data, { status, headers });
    // Not an arbitrary Places proxy; browser callers must be same-origin.
    if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "forbidden" }, 403);
    if (Number(request.headers.get("content-length") ?? "0") > 1024) return json({ error: "invalid_request" }, 400);
    let body: unknown;
    try { const raw = await request.text(); if (raw.length > 1024) return json({ error: "invalid_request" }, 400); body = JSON.parse(raw); }
    catch { return json({ error: "invalid_request" }, 400); }
    try { return json(await loadGoogleReviews(text(object(body).dentistId), deps.apiKey(), deps.request)); }
    catch (error) {
      if (error instanceof GoogleReviewsError) return json({ error: error.code }, error.status);
      // Never return Google error payloads, request headers, or the API key.
      return json({ error: "provider_unavailable" }, 503);
    }
  };
}
