import Link from "next/link";
import ClaimForm from "./ClaimForm";
import ClaimTracking from "./ClaimTracking";
import { CLAIM_UTM_KEYS } from "@/lib/claim-utm";
import { getDentistBySlug } from "@/lib/dentists-data";

export const metadata = {
  title: "Claim or Add Your Practice",
  description:
    "Claim your existing SmileFinder listing or add your dental practice to our directory. Free to get started — verified within one business day.",
};

function pickString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

// Plain facts about the claim process itself. No made-up search volumes: a
// dentist who checks a number we show should find it true.
const CLAIM_FACTS = [
  "Free to claim",
  "No credit card needed",
  "Reviewed within one business day",
];

// What happens after a claim is submitted, in the order it happens. Matches
// the automated claim email: free tools arrive right away, and the public
// listing is verified and updated within one business day.
const NEXT_STEPS = [
  "Submit the free claim below — no credit card needed.",
  "We review and verify your claim within one business day.",
  "Your listing is updated, we email you a confirmation, and your free practice tools are ready right away.",
];

const BENEFITS = [
  {
    title: "Show up in local searches",
    body: "Your verified listing surfaces when nearby patients search SmileFinder and Google for a dentist in your city.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Control your information",
    body: "Hours, services, accepted insurance, photos — keep everything accurate so patients have what they need to call.",
    icon: <path d="M12 5v14m-7-7h14" />,
  },
  {
    title: "Build trust before they call",
    body: "Verified credentials, real reviews, and a complete profile make patients more confident in their first visit.",
    icon: <path d="M9 12l2 2 4-4M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />,
  },
];

export default async function ClaimPage(props: PageProps<"/claim">) {
  const sp = await props.searchParams;
  const cityRaw = pickString(sp.city).trim();
  const sourceRaw = pickString(sp.source).trim();
  const practiceSlug = pickString(sp.practice).trim();
  const utms = Object.fromEntries(CLAIM_UTM_KEYS.map((key) => [key, pickString(sp[key])]));
  const city = cityRaw || "your area";
  const claimedListing = practiceSlug ? await getDentistBySlug(practiceSlug) : null;
  const listingAddress = claimedListing
    ? [
        claimedListing.address.street,
        claimedListing.address.city,
        [claimedListing.address.stateCode, claimedListing.address.zip].filter(Boolean).join(" "),
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  return (
    <div className="bg-slate-50">
      <ClaimTracking />
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, white 1.2px, transparent 1.2px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <nav className="text-sm text-blue-100">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-white">Claim Listing</span>
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Take control of how patients find your practice online.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-blue-100">
            Claim your listing in 2 minutes and make sure local patients see the right information
            when they search for a dentist in {city}.
          </p>
        </div>

        <div className="relative border-t border-white/15 bg-white/10">
          <ul className="mx-auto flex max-w-4xl flex-wrap gap-x-6 gap-y-2 px-4 py-3 text-sm font-semibold text-blue-50 sm:px-6 lg:px-8">
            {CLAIM_FACTS.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-emerald-300"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5A1 1 0 014.7 8.1L8.6 12 15.3 5.3a1 1 0 011.4 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <div className="space-y-6">
          <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-base font-bold text-slate-900">What happens next</h2>
            <ol className="mt-4 space-y-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <ClaimForm
            campaignCity={cityRaw}
            campaignSource={sourceRaw}
            dentistId={claimedListing?.id ?? ""}
            listingName={claimedListing?.practiceName || claimedListing?.name || ""}
            listingPracticeName={claimedListing?.practiceName || claimedListing?.name || ""}
            listingAddress={listingAddress}
            listingNpi={claimedListing?.id ?? ""}
            utms={utms}
          />
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Why claim?</h2>
            <ul className="mt-4 space-y-4 text-sm">
              {BENEFITS.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden
                    >
                      {b.icon}
                    </svg>
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{b.title}</p>
                    <p className="mt-0.5 text-slate-600">{b.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-600 p-6 text-white shadow-sm">
            <h2 className="text-base font-bold">Want premium placement?</h2>
            <p className="mt-2 text-sm text-blue-100">
              See our pricing tiers and unlock featured placement, lead capture, and analytics.
            </p>
            <Link
              href="/pricing"
              className="mt-4 inline-block rounded-md bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              See plans →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
