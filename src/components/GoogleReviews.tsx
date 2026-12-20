"use client";

import { useState } from "react";
import Image from "next/image";
import type { GoogleReviewsResult } from "@/lib/google-reviews";

export default function GoogleReviews({ dentistId }: { dentistId: string }) {
  const [data, setData] = useState<GoogleReviewsResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    if (attempted || loading) return;
    setAttempted(true); setLoading(true); setError("");
    try {
      const response = await fetch("/api/google-reviews", { method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dentistId }) });
      if (!response.ok) {
        const body = await response.json();
        const messages: Record<string, string> = {
          quota_reached: "The daily Google review request limit has been reached. Please try another day.",
          not_configured: "Google reviews are not yet configured for this deployment.",
          place_match_needs_review: "The Google practice match needs an administrator’s review before reviews can be displayed.",
          place_not_found: "No matching Google practice profile was found.",
        };
        setError(messages[body.error] || "Google reviews are temporarily unavailable. Please try again later.");
        return;
      }
      setData(await response.json());
    } catch { setError("Google reviews could not be loaded. Please try again later."); }
    finally { setLoading(false); }
  }
  return (
    <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm" aria-labelledby="google-reviews-heading">
      <h2 id="google-reviews-heading" className="text-xl font-bold text-slate-900">Reviews from Google Maps</h2>
      <p className="mt-2 text-sm text-slate-600">Load up to five reviews selected by Google, sorted by relevance. These are separate from directory reviews. Loading contacts Google; author photos also load from Google.</p>
      <p className="mt-2 text-xs text-slate-500">Limited pilot: five review-loading requests per day across this project. Reviews are not saved to your directory profile.</p>
      {!attempted && <button type="button" onClick={load} className="mt-4 rounded-md bg-blue-600 px-4 py-2 font-semibold text-white">Load Google reviews</button>}
      {loading && <p className="mt-4 text-sm" role="status">Loading Google reviews…</p>}
      {error && <p className="mt-4 text-sm text-amber-800" role="alert">{error}</p>}
      {data && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span translate="no" className="whitespace-nowrap text-sm font-normal not-italic text-[#5E5E5E]">Google Maps</span>
            <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-sm text-blue-700 underline">View all reviews on Google Maps</a>
          </div>
          {data.reviews.length === 0 && <p className="mt-4 text-sm">Google returned no review text for this practice.</p>}
          <ul className="mt-3 divide-y divide-slate-200">
            {data.reviews.map((review) => (
              <li key={review.sourceUrl} className="space-y-3 py-4">
                <div className="flex items-center gap-3">
                  {review.photoUrl && <Image unoptimized src={review.photoUrl} alt={`${review.author} profile photo`} width={32} height={32} className="rounded-full" referrerPolicy="no-referrer" />}
                  <div>
                    {review.authorUrl ? <a href={review.authorUrl} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-blue-700 underline">{review.author}</a> : <p className="font-semibold">{review.author}</p>}
                    <p className="text-xs text-slate-600">{review.rating !== undefined ? `${review.rating}/5` : ""}{review.publishedAt ? ` · ${review.publishedAt.slice(0, 10)}` : ""}</p>
                  </div>
                </div>
                <p className="whitespace-pre-line text-sm text-slate-800">{review.text}</p>
                <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-xs text-blue-700 underline">Read original review on Google Maps</a>
              </li>
            ))}
          </ul>
          {data.attributions.map((attribution) => <a key={attribution.url} href={attribution.url} className="mr-3 text-xs underline" target="_blank" rel="noopener noreferrer">{attribution.name}</a>)}
          <p className="mt-3 text-xs text-slate-500">Google reviews are not independently verified by this directory. <a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener noreferrer" className="underline">Google Maps review policy</a>.</p>
        </div>
      )}
      <p className="mt-4 text-xs text-slate-500">This feature uses Google Maps Platform. <a href="/google-reviews-info" className="underline">Terms and privacy information</a>.</p>
    </section>
  );
}
