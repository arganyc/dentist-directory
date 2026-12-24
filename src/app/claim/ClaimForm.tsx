"use client";

import { useRef, useState } from "react";
import { trackClaimLead, trackClaimStart } from "./ClaimTracking";
import { SERVICE_DEFS } from "@/lib/services";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  campaignCity?: string;
  campaignSource?: string;
  dentistId?: string;
  listingName?: string;
  listingPracticeName?: string;
  listingAddress?: string;
  listingNpi?: string;
  utms?: Record<string, string>;
};

export default function ClaimForm({
  campaignCity = "",
  campaignSource = "",
  dentistId = "",
  listingName = "",
  listingPracticeName = "",
  listingAddress = "",
  listingNpi = "",
  utms = {},
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [step, setStep] = useState<1 | 2>(1);
  const [stepError, setStepError] = useState<string>("");
  const claimStarted = useRef(false);

  // When the visitor arrives from a specific listing, the practice name,
  // address, and NPI start pre-filled from that listing's directory record;
  // the claimant confirms or corrects them in step 2 instead of typing
  // from scratch. Without a listing, every field starts empty, as before.
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    npi: listingNpi,
    practiceName: listingPracticeName,
    address: listingAddress,
    website: "",
    message: "",
    testimonialAuthor: "",
    testimonialText: "",
    testimonialSource: "",
  });
  const [acceptingNewPatients, setAcceptingNewPatients] = useState(true);
  const [testimonialPermission, setTestimonialPermission] = useState(false);
  const [consent, setConsent] = useState(false);
  // WP-5: services the practice offers, from the taxonomy in
  // @/lib/services. Optional, and deliberately NOT pre-checked from
  // the listing's stored specialty: the specialty is a directory
  // label, not the practice's own statement of what it offers, so
  // only selections the claimant makes here become services data.
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  function toggleService(slug: string, checked: boolean) {
    setSelectedServices((prev) =>
      checked ? [...prev, slug] : prev.filter((s) => s !== slug)
    );
  }

  function setField(name: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleFirstInteraction() {
    if (claimStarted.current) return;
    claimStarted.current = true;
    trackClaimStart();
  }

  function handleContinue() {
    if (!values.name.trim()) {
      setStepError("Please enter your name to continue.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setStepError("Please enter a valid email to continue.");
      return;
    }
    if (!consent) {
      setStepError("Please confirm this is your practice to continue.");
      return;
    }
    setStepError("");
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      npi: values.npi,
      dentistId,
      practiceName: values.practiceName,
      address: values.address,
      website: values.website || "",
      message: values.message || "",
      acceptingNewPatients,
      services: selectedServices,
      testimonialAuthor: values.testimonialAuthor || "",
      testimonialText: values.testimonialText || "",
      testimonialSource: values.testimonialSource || "",
      testimonialPermission,
      campaignCity,
      source: campaignSource,
      ...utms,
    };

    try {
      const res = await fetch("/api/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error || `Submission failed (HTTP ${res.status})`);
        setStatus("error");
        return;
      }
      trackClaimLead();
      setStatus("success");
    } catch {
      setErrorMessage("Network error — please try again");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-slate-900">Submission received</h2>
        <p className="mt-2 text-slate-700">
          Thanks — we&apos;ll verify your listing information and reach out within one business day. In
          the meantime, your free practice-management tools are unlocked right now.
        </p>
        <a
          href="/tools/member"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
        >
          Open your free tools →
        </a>
        <div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            Submit another listing →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleFirstInteraction}
      onInputCapture={handleFirstInteraction}
      className="space-y-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
    >
      {campaignCity && (
        <div className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          This request is tagged for the <span className="font-semibold">{campaignCity}</span>{" "}
          dentist outreach campaign.
        </div>
      )}

      {dentistId && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          This claim will be connected to{" "}
          <span className="font-semibold">{listingName || "the selected directory listing"}</span>.
        </div>
      )}

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <span className="font-semibold">Submission failed:</span> {errorMessage}
        </div>
      )}

      <p className="text-sm font-semibold text-slate-800" aria-live="polite">
        Step {step} of 2 — {step === 1 ? "Your details" : "Practice details"}
      </p>

      <div className={step === 1 ? "space-y-5" : "hidden"}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Your Name"
            name="name"
            placeholder="Dr. Jane Smith"
            required
            value={values.name}
            onChange={(v) => setField("name", v)}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="you@practice.com"
            required
            value={values.email}
            onChange={(v) => setField("email", v)}
          />
        </div>

        <div className="flex items-start gap-2 rounded-md bg-blue-50 px-3 py-2 ring-1 ring-blue-100">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="consent" className="text-xs text-slate-700">
            I confirm I am authorized to claim this practice listing and the information provided is
            accurate.
          </label>
        </div>

        {stepError && (
          <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {stepError}
          </div>
        )}

        <button
          type="button"
          onClick={handleContinue}
          className="w-full rounded-lg bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Continue →
        </button>
      </div>

      <div className={step === 2 ? "space-y-5" : "hidden"}>
        {dentistId && (
          <p className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
            We pre-filled your practice details from your listing — please confirm them, or correct
            anything that has changed.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Phone"
            name="phone"
            type="tel"
            placeholder="(555) 555-0100"
            required
            value={values.phone}
            onChange={(v) => setField("phone", v)}
          />
          <Field
            label="NPI Number"
            name="npi"
            placeholder="10-digit NPI"
            pattern="\d{10}"
            required
            hint="National Provider Identifier — used to verify your license"
            value={values.npi}
            onChange={(v) => setField("npi", v)}
          />
        </div>

        <Field
          label="Practice Name"
          name="practiceName"
          placeholder="Smith Family Dental"
          required
          value={values.practiceName}
          onChange={(v) => setField("practiceName", v)}
        />

        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" name="acceptingNewPatients" defaultChecked className="mt-1" onChange={(e) => setAcceptingNewPatients(e.target.checked)} />
          <span>Our practice is accepting new patients. Uncheck if not. This preference is reviewed before the public listing is updated.</span>
        </label>

        <Field
          label="Practice Address"
          name="address"
          placeholder="123 Main St, City, State, ZIP"
          required
          value={values.address}
          onChange={(v) => setField("address", v)}
        />

        <Field
          label="Website"
          name="website"
          type="url"
          placeholder="https://yourpractice.com"
          hint="Optional — shown as a link on your profile. Free listings get rel=&quot;nofollow&quot;; upgrade to remove."
          value={values.website}
          onChange={(v) => setField("website", v)}
        />

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
            Message <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about your practice or note an existing listing you want to claim."
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            className="mt-1.5 block w-full rounded-md border border-blue-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <fieldset className="space-y-3 rounded-md border border-blue-100 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">Services your practice offers (optional)</legend>
          <p className="text-xs text-slate-600">
            Select everything your practice offers. The services you choose appear on your claimed
            profile, and they help patients searching for those treatments find your practice.
            You can leave this blank and add services later.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {SERVICE_DEFS.map((service) => (
              <label
                key={service.slug}
                className="flex items-start gap-2 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700 ring-1 ring-blue-100"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={service.slug}
                  checked={selectedServices.includes(service.slug)}
                  onChange={(e) => toggleService(service.slug, e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{service.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-4 rounded-md border border-blue-100 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">Website testimonial (optional)</legend>
          <p className="text-xs text-slate-600">Submit one testimonial you have permission to share. We review it before publication and label it as coming from your website, not as a directory or Google review. Do not include confidential patient information.</p>
          <Field
            label="Reviewer display name (as published)"
            name="testimonialAuthor"
            placeholder="Use the original public attribution"
            value={values.testimonialAuthor}
            onChange={(v) => setField("testimonialAuthor", v)}
          />
          <Field
            label="Original testimonial page on your website"
            name="testimonialSource"
            type="url"
            placeholder="https://yourpractice.com/testimonials"
            value={values.testimonialSource}
            onChange={(v) => setField("testimonialSource", v)}
          />
          <label htmlFor="testimonialText" className="block text-sm font-semibold text-slate-800">Original testimonial text
            <textarea
              id="testimonialText"
              name="testimonialText"
              rows={4}
              maxLength={4000}
              value={values.testimonialText}
              onChange={(e) => setField("testimonialText", e.target.value)}
              className="mt-1.5 block w-full rounded-md border border-blue-200 px-3 py-2 font-normal"
            />
          </label>
          <label className="flex items-start gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              name="testimonialPermission"
              checked={testimonialPermission}
              onChange={(e) => setTestimonialPermission(e.target.checked)}
              className="mt-1"
            />
            <span>I confirm that the practice has the rights and permission necessary for US Dentists Directory to republish this testimonial with its original attribution.</span>
          </label>
        </fieldset>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="rounded-lg border border-blue-200 bg-white px-5 py-3 text-base font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            ← Back
          </button>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {status === "submitting" ? "Submitting…" : "Submit Listing"}
          </button>
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-600">
        Tracking notice: This claim page uses the Meta Pixel to measure ad performance — page
        views, when the form is first started, and successful submissions. Meta may receive your
        IP address, browser and device information, cookies, and this page&apos;s address,
        including campaign tags. We do not send Meta the information you enter in this form.
        Campaign tags in the page address (UTMs) may be stored with your claim so we can tell
        which ad brought you here.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  pattern,
  hint,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  pattern?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-blue-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        pattern={pattern}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 block w-full rounded-md border border-blue-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
