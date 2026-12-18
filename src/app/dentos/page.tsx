import type { Metadata } from "next";
import Link from "next/link";
import {
  DENTOS_AUDIENCE,
  DENTOS_AVAILABLE_TODAY,
  DENTOS_FAQS,
  DENTOS_HERO,
  DENTOS_IN_DEVELOPMENT,
  DENTOS_IN_DEVELOPMENT_LABEL,
  DENTOS_META_DESCRIPTION,
  DENTOS_PAGE_PATH,
  DENTOS_SEO_TITLE,
  DENTOS_STEPS,
} from "@/lib/dentos-public-page";

const SITE_URL = "https://www.usdentistsdirectory.com";
const PAGE_URL = `${SITE_URL}${DENTOS_PAGE_PATH}`;

export const metadata: Metadata = {
  title: { absolute: DENTOS_SEO_TITLE },
  description: DENTOS_META_DESCRIPTION,
  alternates: {
    canonical: DENTOS_PAGE_PATH,
  },
  openGraph: {
    title: DENTOS_SEO_TITLE,
    description: DENTOS_META_DESCRIPTION,
    url: PAGE_URL,
    siteName: "SmileFinder",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: DENTOS_SEO_TITLE,
    description: DENTOS_META_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: DENTOS_SEO_TITLE,
      description: DENTOS_META_DESCRIPTION,
      isPartOf: { "@type": "WebSite", name: "SmileFinder", url: SITE_URL },
      about: { "@id": `${PAGE_URL}#software` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#software`,
      name: "DentOS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      description: DENTOS_META_DESCRIPTION,
      publisher: { "@type": "Organization", name: "SmileFinder", url: SITE_URL },
    },
    {
      "@type": "FAQPage",
      mainEntity: DENTOS_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

function SectionTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-lg leading-8 text-slate-600">{body}</p>}
    </div>
  );
}

export default function DentOSPublicPage() {
  return (
    <div className="bg-white text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="border-b border-blue-100 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
            {DENTOS_HERO.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {DENTOS_HERO.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{DENTOS_HERO.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/claim?source=dentos-page"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
            >
              Claim your free listing
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
            >
              Sign in to DentOS
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Who it is for" title="Built for the people who run the practice." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {DENTOS_AUDIENCE.map((item) => (
              <article key={item.title} className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Available today"
            title="What DentOS does now."
            body="These parts of DentOS work on the site today."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {DENTOS_AVAILABLE_TODAY.map((item) => (
              <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700"
                  >
                    {"\u2713"}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Explore the free tools in the{" "}
            <Link href="/dentist-success-hub" className="font-semibold text-blue-700 hover:underline">
              Dentist Success Hub
            </Link>
            , or compare listing upgrades on the{" "}
            <Link href="/pricing" className="font-semibold text-blue-700 hover:underline">
              pricing page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="In development"
            title="What we are building next."
            body="These features are planned and are not available yet. We will update this page when each one launches."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {DENTOS_IN_DEVELOPMENT.map((item) => (
              <article key={item.title} className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
                <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                  {DENTOS_IN_DEVELOPMENT_LABEL}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-300">How to get started</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Four steps, no password.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {DENTOS_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-white/10 bg-white/10 p-6">
                <span className="text-sm font-bold text-blue-300">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/claim?source=dentos-page"
            className="mt-10 inline-block rounded-lg bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
          >
            Claim your free listing
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Questions" title="DentOS FAQ" />
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {DENTOS_FAQS.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950">
                  {item.question}
                </summary>
                <p className="mt-3 text-base leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
