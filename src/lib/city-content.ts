/**
 * Authored local content for city hub pages
 * (/dentists/[state-slug]/[city-slug]).
 *
 * Mirrors the DMV guide content model in ./dmv-growth (DmvLandingPage):
 * intro, what patients compare, services, neighborhoods, emergency note,
 * plus FAQs and a meta description. The city page template renders these
 * sections only when a published entry exists for the city; every other
 * city keeps the bare listing template.
 *
 * WP-1 pilot entries: Washington DC, Houston, Chicago (published
 * 2026-12-23). DC content adapts the existing DMV guide entry for
 * washington-dc in ./dmv-growth so the canonical city page carries the
 * guide model; the /dmv-dentists route itself is unchanged.
 *
 * `updatedDate` is the real authored-content date for the entry (same
 * pattern as blog posts' date/updatedDate feeding blogLastModified in
 * ./blog-seo); the cities sitemap uses it as the page's lastmod.
 */

export type CityFaq = {
  question: string;
  answer: string;
};

export type CityContent = {
  /** Canonical directory state slug, e.g. "district-of-columbia". */
  stateSlug: string;
  /** Canonical directory city slug, e.g. "washington". */
  citySlug: string;
  city: string;
  state: string;
  stateCode: string;
  /** Only published entries render on the city page. */
  published: boolean;
  /** ISO date (YYYY-MM-DD) the authored content was last updated. */
  updatedDate: string;
  metaDescription: string;
  intro: string;
  /** "What patients compare in [City]" bullets (DMV model's patientNeeds). */
  patientNeeds: string[];
  services: string[];
  neighborhoods: string[];
  emergencyNote: string;
  faqs: CityFaq[];
};

export const cityContentEntries: CityContent[] = [
  {
    stateSlug: "district-of-columbia",
    citySlug: "washington",
    city: "Washington",
    state: "District of Columbia",
    stateCode: "DC",
    published: true,
    updatedDate: "2026-12-23",
    metaDescription:
      "Find dentists in Washington, DC. Compare general, cosmetic, emergency and family dentists in Capitol Hill, Dupont Circle, Georgetown and more.",
    intro:
      "Washington is a city of office schedules and neighborhood routines. Many patients work downtown or around the federal core and want a dental office they can reach on a lunch break or before the workday starts, while others look close to home so appointments fit around school runs and Metro commutes. This page brings the District's listings together in one place so you can compare offices by neighborhood, services, and the kind of care you actually need. Dental care here ranges from routine checkups for busy professionals to family practices that see adults, teens, and children under one roof. Whether you have just moved to the District, your longtime dentist has retired, or a tooth has started hurting at the worst possible moment, starting with a focused local list makes the first call easier.",
    patientNeeds: [
      "After-work and early morning dental appointments near downtown offices",
      "Emergency dental care for tooth pain, swelling, broken teeth, and lost crowns",
      "Family dental offices that serve adults, teens, and children in one place",
      "Cosmetic and restorative options such as whitening, veneers, crowns, implants, and Invisalign",
      "How easy the office is to reach by Metro, bus, or on foot from work or home",
      "Whether the practice offers the specific treatment you need, rather than a referral across town",
    ],
    services: [
      "Dental cleaning",
      "Emergency dentist",
      "Dental implants",
      "Cosmetic dentistry",
      "Invisalign",
      "Family dentist",
    ],
    neighborhoods: [
      "Capitol Hill",
      "Dupont Circle",
      "Georgetown",
      "Navy Yard",
      "Petworth",
      "Tenleytown",
    ],
    emergencyNote:
      "For urgent tooth pain, swelling, trauma, or a broken tooth, call a local dental office directly and ask whether same-day emergency time is available. Explaining what happened, when it started, and how much it hurts helps the office judge how quickly you need to be seen.",
    faqs: [
      {
        question: "How do I find a good dentist in Washington, DC?",
        answer:
          "Start by comparing local dentists by location, services, appointment availability, credentials, and whether the office handles your specific need. The Washington directory page gives you a focused list to begin that search.",
      },
      {
        question: "Can I find emergency dental care in Washington?",
        answer:
          "Yes. For urgent tooth pain, swelling, trauma, or a broken tooth, call a local dental office directly and ask whether same-day emergency time is available. If you have difficulty breathing, major facial trauma, or signs of a severe spreading infection, seek emergency medical care instead.",
      },
      {
        question: "What should I look for if I need a dentist near my office downtown?",
        answer:
          "Look at opening hours first — early morning and after-work appointments are widely compared in Washington — then check how the office fits your commute. A practice a short walk or one Metro ride from work is often easier to keep up with for follow-up visits than one across the District.",
      },
      {
        question: "Can one Washington practice look after my whole family?",
        answer:
          "Many patients look specifically for family dental offices that serve adults, teens, and children in one place. Check a listing's services for pediatric or family dentistry, and ask the office about the ages of children they see when you call.",
      },
      {
        question: "I am a dentist in Washington. How do I update my listing?",
        answer:
          "Use the claim form linked on this page. After submission, US Dentists Directory verifies the request before updating practice information. Claiming and verifying your listing lets you correct your address, phone number, and services so patients find accurate details.",
      },
    ],
  },
  {
    stateSlug: "texas",
    citySlug: "houston",
    city: "Houston",
    state: "Texas",
    stateCode: "TX",
    published: true,
    updatedDate: "2026-12-23",
    metaDescription:
      "Find dentists in Houston, TX. Compare general, cosmetic, emergency and family dentists in Montrose, the Heights, Midtown and the Medical Center.",
    intro:
      "Houston is spread out, and dental care here is chosen accordingly. Few patients cross the whole city for a cleaning: most look inside their own loop, along their freeway commute, or in the neighborhood where their children go to school. A drive that is simple on a Saturday morning can be a very different trip across I-610 or Beltway 8 traffic on a weekday, so distance and parking often decide between two otherwise similar practices. The city also has a strong health-care identity built around the Texas Medical Center, and many Houstonians are comfortable asking detailed questions about treatment options. This page gathers Houston listings in one place so you can narrow by area and service first, then call the offices that genuinely fit your routine — whether that is a family practice in a residential neighborhood or an office near work in Midtown, Downtown, or the Galleria area.",
    patientNeeds: [
      "Drive time and parking, not just distance — the same trip varies a lot by time of day",
      "Family practices that can see parents and children at the same location",
      "Cosmetic options such as whitening, veneers, and clear aligners",
      "Implant and restorative care for replacing or repairing damaged teeth",
      "Emergency availability for tooth pain, a broken tooth, or a crown that has come off",
      "Whether the office is near home, near work, or along a regular school or commuting route",
    ],
    services: [
      "Dental cleaning",
      "Emergency dentist",
      "Dental implants",
      "Cosmetic dentistry",
      "Invisalign",
      "Family dentist",
    ],
    neighborhoods: [
      "Montrose",
      "Greater Heights",
      "Midtown",
      "Downtown Houston",
      "River Oaks",
      "West University Place",
      "Bellaire",
      "Medical Center area",
      "Uptown / Galleria",
      "EaDo (East Downtown)",
      "Memorial",
      "Kingwood",
    ],
    emergencyNote:
      "Tooth pain rarely waits for a convenient gap in the Houston traffic. If you have severe toothache, swelling, a knocked-out or broken tooth, or a crown that has come loose, call a nearby dental office directly and ask about same-day emergency appointments. Choosing an office close to where you are — home or work — matters more in an emergency than almost any other factor.",
    faqs: [
      {
        question: "How do I choose a dentist in a city as large as Houston?",
        answer:
          "Start with geography. Pick the area where appointments will actually be easy to attend — near home, work, or your children's school — then compare services, hours, and the types of patients the practice treats within that area. A good dentist you can reach easily is easier to stay consistent with than one an hour's drive away.",
      },
      {
        question: "Can I find emergency dental care in Houston?",
        answer:
          "Yes. Call a local office directly, describe the problem, and ask whether same-day emergency time is available. If you have difficulty breathing or swallowing, uncontrolled bleeding, or a major facial injury, seek emergency medical care first.",
      },
      {
        question: "Do Houston dentists offer cosmetic treatments like veneers and whitening?",
        answer:
          "Many do. Cosmetic dentistry in Houston commonly includes professional whitening, veneers, bonding, and crowns, and many practices also offer clear aligners. Check the services on a listing and ask at your consultation which options suit your teeth and what each involves.",
      },
      {
        question: "Should my children see a pediatric dentist or a family dentist?",
        answer:
          "Either can work. Pediatric dentists focus entirely on children, while family practices treat children and adults together, which some Houston families prefer for scheduling. Look at the services listed, and ask the office what ages they typically see.",
      },
      {
        question: "I am a dentist in Houston. How do I claim or verify my listing?",
        answer:
          "Use the claim form linked from your listing on this page. US Dentists Directory verifies each request before updating practice information. Once your listing is claimed and verified, you can correct details such as your address, phone number, hours, and services so Houston patients see accurate information.",
      },
    ],
  },
  {
    stateSlug: "illinois",
    citySlug: "chicago",
    city: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    published: true,
    updatedDate: "2026-12-23",
    metaDescription:
      "Find dentists in Chicago, IL. Compare general, cosmetic, emergency and family dentists in the Loop, Lincoln Park, Lakeview and Wicker Park.",
    intro:
      "In Chicago, the right dentist is often the one on your CTA line. Patients who work in the Loop frequently keep a dentist downtown for appointments fitted around the office day, while at home in the neighborhoods they look for a practice within walking distance or a short train or bus ride — a preference that only gets stronger in winter, when a cross-city trip for a routine cleaning is easy to postpone. This page collects Chicago listings in one place so you can compare by neighborhood and service before you book. Chicago's neighborhoods each have their own mix: family practices serving generations of local households, cosmetic practices near the downtown core, and offices geared to students and young professionals in areas like Lakeview and Logan Square. Whatever brings you here — a move to a new neighborhood, a change of insurance, or a tooth that will not wait — a local, service-by-service comparison is the practical place to start.",
    patientNeeds: [
      "Whether the office is on a convenient CTA train or bus route, or walkable from home or work",
      "Downtown hours that work around a Loop office schedule, including early appointments",
      "Emergency care for tooth pain, swelling, a broken tooth, or a lost crown",
      "Cosmetic and restorative choices — whitening, veneers, crowns, implants, and clear aligners",
      "Family practices that treat adults and children, so one office covers the household",
      "Experience with the specific treatment needed, rather than a general referral elsewhere in the city",
    ],
    services: [
      "Dental cleaning",
      "Emergency dentist",
      "Dental implants",
      "Cosmetic dentistry",
      "Invisalign",
      "Family dentist",
    ],
    neighborhoods: [
      "The Loop",
      "River North",
      "Gold Coast",
      "Lincoln Park",
      "Lakeview",
      "Wicker Park",
      "Logan Square",
      "Pilsen",
      "Bronzeville",
      "Hyde Park",
      "Andersonville",
      "Edison Park",
    ],
    emergencyNote:
      "A dental emergency does not respect the weather or the train schedule. For severe tooth pain, swelling, a broken or knocked-out tooth, or a crown that has come off, call a Chicago dental office near you directly and ask whether they can see you the same day. If a tooth has been knocked out, handle it by the crown rather than the root and call immediately — timing can affect whether it can be saved, and the office can advise you on what to do before you arrive.",
    faqs: [
      {
        question: "How do I find a good dentist in Chicago, IL?",
        answer:
          "Compare dentists in the neighborhood where appointments will be easiest to keep — near home, work, or your usual CTA route — then look at services, hours, and whether the practice handles your particular need. This page gives you a focused Chicago list to start from.",
      },
      {
        question: "Can I find an emergency dentist in Chicago?",
        answer:
          "Yes. Call a local office directly, explain the problem, and ask about same-day emergency availability. Seek emergency medical care instead if you have difficulty breathing, trouble swallowing, uncontrolled bleeding, or a major facial injury.",
      },
      {
        question: "Is it better to choose a dentist in the Loop or in my own neighborhood?",
        answer:
          "It depends on your routine. A Loop practice can suit appointments around a downtown workday, while a neighborhood practice is often easier for family appointments, evenings, and follow-up visits. Many Chicago patients decide by which location they are least likely to skip in bad winter weather.",
      },
      {
        question: "What cosmetic and orthodontic options do Chicago dentists offer?",
        answer:
          "Listings commonly include whitening, veneers, bonding, and crowns, and many practices offer braces or clear aligners. Check the services shown on a listing and ask the office which options are appropriate for your teeth at a consultation.",
      },
      {
        question: "I am a dentist in Chicago. How do I claim or verify my listing?",
        answer:
          "Use the claim form linked from your listing on this page. US Dentists Directory verifies the request before updating practice information. Claiming and verifying your listing lets you make sure your address, phone number, hours, and services are shown accurately to Chicago patients.",
      },
    ],
  },
];

const entryByKey = new Map(
  cityContentEntries.map((entry) => [`${entry.stateSlug}/${entry.citySlug}`, entry])
);

/** Published hub content for a canonical city page, if any exists. */
export function getCityContent(stateSlug: string, citySlug: string): CityContent | undefined {
  const entry = entryByKey.get(`${stateSlug}/${citySlug}`);
  return entry?.published ? entry : undefined;
}

/** Authored-content date for a city page's sitemap lastmod, if published. */
export function cityContentLastModified(stateSlug: string, citySlug: string): string | undefined {
  return getCityContent(stateSlug, citySlug)?.updatedDate;
}
