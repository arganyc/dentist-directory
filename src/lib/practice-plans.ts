// Plan and marketing data shared by /pricing and /for-dentists.
// Kept free of server-only imports so tests can load it directly.

export type PlanFeature = { included: boolean; text: string };

export type PracticePlan = {
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  period: string;
  tagline: string;
  cta: string;
  featured?: boolean;
  monthlyLink: string;
  annualLink: string;
  features: PlanFeature[];
};

export const PRACTICE_PLANS: PracticePlan[] = [
  {
    name: "Basic",
    monthlyPrice: "Free",
    annualPrice: "Free",
    period: "forever",
    tagline: "Get found on USDentistsDirectory at no cost.",
    cta: "Claim Your Listing",
    monthlyLink: "/claim",
    annualLink: "/claim",
    features: [
      { included: true, text: "Standard directory listing" },
      { included: true, text: "Practice name, address, phone" },
      { included: true, text: "Single specialty tag" },
      { included: true, text: "Appears in city & state search" },
      { included: false, text: "Featured placement" },
      { included: false, text: "Lead capture form" },
      { included: false, text: "Multiple photos" },
      { included: false, text: "Analytics dashboard" },
    ],
  },
  {
    name: "Professional",
    monthlyPrice: "$29",
    annualPrice: "$279",
    period: "month",
    tagline: "Stand out and convert more visitors into patients.",
    cta: "Start Professional",
    featured: true,
    monthlyLink: "https://buy.stripe.com/6oU14meqt6KbelLfqMaZi00",
    annualLink: "https://buy.stripe.com/8x27sK5TX1pR91r3I4aZi02",
    features: [
      { included: true, text: "Everything in Basic" },
      { included: true, text: "Featured placement in city results" },
      { included: true, text: "Full bio + education + languages" },
      { included: true, text: "Up to 5 specialty tags" },
      { included: true, text: "Patient lead capture form" },
      { included: true, text: "Office hours & insurance list" },
      { included: true, text: "Monthly performance email" },
      { included: false, text: "Top-of-page premium placement" },
    ],
  },
  {
    name: "Premium Plus",
    monthlyPrice: "$79",
    annualPrice: "$759",
    period: "month",
    tagline: "Maximum visibility across our entire directory.",
    cta: "Go Premium Plus",
    monthlyLink: "https://buy.stripe.com/bJe00i2HL0lN5Pf4M8aZi03",
    annualLink: "https://buy.stripe.com/3cIbJ0gyBecD5PfdiEaZi04",
    features: [
      { included: true, text: "Everything in Professional" },
      { included: true, text: "Top-of-page premium placement" },
      { included: true, text: "Homepage spotlight rotation" },
      { included: true, text: "Photo gallery (up to 12 images)" },
      { included: true, text: "Real-time analytics dashboard" },
      { included: true, text: "Priority customer support" },
      { included: true, text: "Featured in blog & newsletter" },
      { included: true, text: "Verified Premium badge" },
    ],
  },
];

// The text a reader gets for a feature line. A missing feature must say so in
// words: the gray dash icon is decorative, so screen readers, search engines
// and AI answer engines would otherwise read "Featured placement" under the
// free plan as included.
export const NOT_INCLUDED_PREFIX = "Not included: ";

export function planFeatureLabel(feature: PlanFeature): string {
  return feature.included ? feature.text : `${NOT_INCLUDED_PREFIX}${feature.text}`;
}

export type DirectoryCoverage = {
  dentists: number;
  cities: number;
  states: number;
};

// Used when Postgres is unreachable at render time. Matches the homepage
// fallback total; cities and states are left out rather than guessed.
export const FALLBACK_COVERAGE: DirectoryCoverage = { dentists: 119_566, cities: 0, states: 0 };

export type DirectoryStat = { value: string; label: string };

// Stats for the For Dentists hero. Every figure comes from the directory
// itself (or a process we control), never a hard-coded marketing number.
export function directoryStats(coverage: DirectoryCoverage): DirectoryStat[] {
  const fmt = (n: number) => n.toLocaleString("en-US");
  const stats: DirectoryStat[] = [];
  if (coverage.dentists > 0) {
    stats.push({ value: fmt(coverage.dentists), label: "Dentists listed from the NPI registry" });
  }
  if (coverage.cities > 0) {
    stats.push({ value: fmt(coverage.cities), label: "Cities covered" });
  }
  if (coverage.states > 0) {
    stats.push({
      value: fmt(coverage.states),
      label: coverage.states > 50 ? "States + DC" : "States covered",
    });
  }
  stats.push({ value: "1 day", label: "Claim review time (business days)" });
  return stats;
}
