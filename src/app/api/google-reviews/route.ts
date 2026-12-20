import { createGoogleReviewsHandler } from "@/lib/google-reviews";

export const runtime = "nodejs";
export const POST = createGoogleReviewsHandler({ apiKey: () => process.env.GOOGLE_PLACES_API_KEY });
