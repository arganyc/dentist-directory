import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { loadGoogleReviews, createGoogleReviewsHandler } from "../src/lib/google-reviews.ts";

const id = "1548412174";
const fixture = () => ({ displayName: {text: "Washington Center for Dentistry"}, formattedAddress: "1430 K St NW, Washington DC 20005", websiteUri: "https://washdent.com/", googleMapsUri: "https://maps.google.com/example", reviews: [{ authorAttribution: {displayName: "Example Reviewer", uri: "https://maps.google.com/author", photoUri: "https://example.org/avatar.png"}, originalText: {text: "Synthetic review for tests only"}, text: {text: "Translated synthetic text"}, rating: 5, publishTime: "2026-01-02T10:00:00Z", googleMapsUri: "https://maps.google.com/review" }] });
function mockProvider(details: unknown = fixture(), status = 200) {
  const calls: {url: string; options?: RequestInit}[] = [];
  const request = (async (url: string | URL | Request, options?: RequestInit) => {
    calls.push({url: String(url), options});
    return calls.length === 1 ? Response.json({places: [{id:"ChIJexample12345"}]}) : Response.json(details, {status});
  }) as typeof fetch;
  return {request, calls};
}
test("only the allowlisted practice can trigger provider requests", async () => {
  const mock = mockProvider();
  await assert.rejects(() => loadGoogleReviews("another-practice", "test-only-key", mock.request), /listing_not_enabled/);
  await assert.rejects(() => loadGoogleReviews("__proto__", "test-only-key", mock.request), /listing_not_enabled/);
  await assert.rejects(() => loadGoogleReviews(id, undefined, mock.request), /not_configured/);
  assert.equal(mock.calls.length, 0);
});
test("click uses IDs-only discovery then one no-store details call with key in headers only", async () => {
  const mock = mockProvider();
  const data = await loadGoogleReviews(id, "test-only-key", mock.request);
  assert.equal(mock.calls.length, 2);
  assert.equal(new Headers(mock.calls[0].options?.headers).get("X-Goog-FieldMask"), "places.id");
  assert.match(new Headers(mock.calls[1].options?.headers).get("X-Goog-FieldMask")!, /reviews/);
  for (const call of mock.calls) {
    assert.equal(call.options?.cache, "no-store");
    assert.equal(call.options?.redirect, "error");
    assert.doesNotMatch(call.url, /test-only-key/);
  }
  assert.equal(data.reviews[0].author, "Example Reviewer");
  assert.equal(data.reviews[0].text, "Synthetic review for tests only");
  assert.equal(data.reviews[0].publishedAt, "2026-01-02T10:00:00Z");
  assert.doesNotMatch(JSON.stringify(data), /test-only-key/);
});
test("mismatched name, address, or website is not displayed", async () => {
  for (const detail of [{...fixture(), displayName:{text:"Other office"}}, {...fixture(), websiteUri:"https://other.org"}, {...fixture(), formattedAddress:"1430 Elsewhere 10001"}]) {
    const mock = mockProvider(detail);
    await assert.rejects(() => loadGoogleReviews(id, "test-only-key", mock.request), /place_match_needs_review/);
  }
});
test("quota errors are returned once without retries or leaking Google error bodies", async () => {
  const mock = mockProvider({error:{message:"test-only-key private diagnostic"}}, 429);
  const handler = createGoogleReviewsHandler({apiKey:()=>"test-only-key", request:mock.request});
  const response = await handler(request());
  assert.equal(response.status, 429);
  assert.deepEqual(await response.json(), {error:"quota_reached"});
  assert.equal(mock.calls.length, 2);
  assert.match(response.headers.get("Cache-Control")!, /no-store/);
});
function request(body: unknown = {dentistId:id}, origin = "https://directory.test") {
  return new Request("https://directory.test/api/google-reviews", {method:"POST", headers:{origin,"content-type":"application/json"}, body:JSON.stringify(body)});
}
test("cross-origin, invalid and disabled-listing requests fail before Google is called", async () => {
  const mock = mockProvider();
  const handler = createGoogleReviewsHandler({apiKey:()=>"test-only-key", request:mock.request});
  assert.equal((await handler(request({}, "https://other.test"))).status, 403);
  assert.equal((await handler(request({dentistId:"no-such-id"}))).status, 404);
  assert.equal((await handler(request({dentistId:"x".repeat(1100)}))).status, 400);
  assert.equal(mock.calls.length, 0);
});
test("unattributed reviews are dropped and at most five reviews are shown", async () => {
  const detail = fixture();
  const mock = mockProvider({...detail, reviews: Array.from({length:8},(_,i)=>({...detail.reviews[0],googleMapsUri:`https://maps.google.com/review/${i}`}))});
  assert.equal((await loadGoogleReviews(id,"test-only-key",mock.request)).reviews.length, 5);
  const missing = mockProvider({...detail, reviews:[{...detail.reviews[0],authorAttribution:{}}]});
  assert.equal((await loadGoogleReviews(id,"test-only-key",missing.request)).reviews.length, 0);
});
test("UI loads only on click, keeps Google attribution, and never persists reviews", () => {
  const read = (path: string) => readFileSync(new URL(`../${path}`,import.meta.url),"utf8");
  const component = read("src/components/GoogleReviews.tsx");
  assert.match(component, /onClick=\{load\}/);
  assert.doesNotMatch(component, /useEffect|localStorage|sessionStorage|dangerouslySetInnerHTML/);
  assert.match(component, /Read original review on Google Maps/);
  assert.match(component, /translate="no"/);
  assert.match(component, /review.authorUrl/);
  assert.match(component, /review.photoUrl/);
  assert.match(read("src/app/api/google-reviews/route.ts"), /process.env.GOOGLE_PLACES_API_KEY/);
  assert.doesNotMatch(component, /process.env|NEXT_PUBLIC_|GOOGLE_PLACES_API_KEY/);
});
