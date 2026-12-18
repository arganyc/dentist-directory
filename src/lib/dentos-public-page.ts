// Copy for the public DentOS product page (/dentos).
//
// Keep this page honest: "available today" lists only what the site does now,
// and "in development" items must stay labeled as not available yet. Do not
// name a practice-management integration (for example Dentrix), a partnership,
// a compliance status, or a price here until it is confirmed and live.
// tests/dentos-public-page.test.ts guards these rules.

export const DENTOS_PAGE_PATH = "/dentos";

export const DENTOS_SEO_TITLE = "DentOS: Free Practice Workspace for Dentists";

export const DENTOS_META_DESCRIPTION =
  "DentOS is the free practice workspace for dentists listed on SmileFinder. Claim your listing, sign in with a secure email link, and manage your practice.";

export const DENTOS_HERO = {
  eyebrow: "DentOS for dental practices",
  title: "The practice workspace that comes with your SmileFinder listing.",
  body: "DentOS connects your verified directory listing to a private workspace for your practice. Claim your listing, sign in with a secure email link, and keep your practice details in one place. AI help for the front desk is in development, with your team approving everything before it reaches a patient.",
} as const;

export const DENTOS_AUDIENCE = [
  {
    title: "Practice owners",
    body: "Dentists who own or run a US practice listed in the SmileFinder directory.",
  },
  {
    title: "Office managers",
    body: "The people who keep the front desk, phones and patient follow-up running.",
  },
  {
    title: "New and growing practices",
    body: "Offices that want patients to find accurate details and a clear way to book.",
  },
] as const;

export const DENTOS_AVAILABLE_TODAY = [
  {
    title: "Claim your free listing",
    body: "Find your practice among the dentists in our directory, which is built from the federal NPI registry, and claim it at no cost.",
  },
  {
    title: "Every claim is reviewed",
    body: "We review each claim. Your workspace shows the listing as pending until the claim is verified.",
  },
  {
    title: "Sign in without a password",
    body: "DentOS sends a secure sign-in link to your email. Each link expires shortly and works only once.",
  },
  {
    title: "Your practice workspace",
    body: "See your practice details, your role and your listing status in one place once your claim is linked.",
  },
  {
    title: "Free growth tools",
    body: "Use the free calculators and guides in the Dentist Success Hub to plan marketing, operations and finances.",
  },
] as const;

export const DENTOS_IN_DEVELOPMENT = [
  {
    title: "AI receptionist for after-hours and overflow calls",
    body: "Planned to start with the calls practices miss most: the ones that come in after hours or while every line is busy.",
  },
  {
    title: "Your team approves every draft",
    body: "Planned so that the practice owner and office manager approve AI drafts before anything is sent to a patient.",
  },
  {
    title: "Saved reports in your workspace",
    body: "Planned so that results from the free Success Hub tools can be saved to your practice workspace.",
  },
] as const;

export const DENTOS_STEPS = [
  {
    title: "Claim your listing",
    body: "Search for your practice and submit a claim. It is free.",
  },
  {
    title: "Sign in by email",
    body: "Use the secure link we email you to link your claim to DentOS. No password to remember.",
  },
  {
    title: "Get verified",
    body: "We review your claim. Your listing shows as pending until it is verified.",
  },
  {
    title: "Use your workspace",
    body: "Review your practice details and listing status in DentOS.",
  },
] as const;

export const DENTOS_FAQS = [
  {
    question: "What is DentOS?",
    answer:
      "DentOS is the private practice workspace connected to your SmileFinder directory listing. Today it lets verified practices sign in securely and see their practice details and listing status in one place. AI tools for the front desk are in development.",
  },
  {
    question: "How do I get started with DentOS?",
    answer:
      "Claim your free listing on SmileFinder, then sign in with the secure link we email you to connect the claim to your practice workspace. Your listing shows as pending until we verify the claim.",
  },
  {
    question: "Is DentOS free?",
    answer:
      "Claiming your listing and using the DentOS workspace are free today. Optional paid listing upgrades are described on the pricing page.",
  },
  {
    question: "Do I need a password?",
    answer:
      "No. DentOS uses secure email sign-in links. Each link expires shortly and can only be used once.",
  },
  {
    question: "Is the AI receptionist available now?",
    answer:
      "Not yet. It is in development and is planned to start with after-hours and overflow calls, with the practice owner and office manager approving drafts before anything reaches a patient.",
  },
  {
    question: "How is DentOS different from the Dentist Success Hub?",
    answer:
      "The Dentist Success Hub is a set of free public tools anyone can use. DentOS is the private workspace for verified practices, where your listing and practice details live.",
  },
] as const;

export const DENTOS_IN_DEVELOPMENT_LABEL = "In development. Not available yet.";

// Blog articles written for practice owners and office managers. These end
// with a DentOS call to action instead of the patient "find a dentist" box.
export const DENTOS_PRACTICE_ARTICLE_SLUGS: readonly string[] = [
  "claim-your-dental-practice-listing",
  "dental-office-missed-calls",
  "ai-receptionist-for-dental-practices-buyer-guide",
  "ai-employees-for-dental-practices",
  "hipaa-ai-dental-practice",
  "hipaa-responding-to-patient-reviews",
  "reduce-dental-no-shows",
  "dental-recall-system-reactivation",
  "improve-dental-case-acceptance",
  "dental-ppo-credentialing-fee-schedules",
  "dental-claims-denials-documentation",
];

export function isDentOSPracticeArticle(slug: string): boolean {
  return DENTOS_PRACTICE_ARTICLE_SLUGS.includes(slug);
}
