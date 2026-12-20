export const metadata = { title: "Google reviews: terms and privacy information" };

export default function GoogleReviewsInfoPage() {
  return <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-slate-800">
    <h1 className="text-3xl font-bold">Google reviews: terms and privacy information</h1>
    <p>Google Maps review content is provided through Google Maps Platform and remains separate from testimonials or reviews submitted to US Dentists Directory.</p>
    <h2 className="text-xl font-semibold">Terms of use for this feature</h2>
    <p>Your use of Google Maps content is subject to the <a className="text-blue-700 underline" href="https://maps.google.com/help/terms_maps/">Google Maps/Google Earth Additional Terms of Service</a> and the applicable <a className="text-blue-700 underline" href="https://policies.google.com/terms">Google Terms of Service</a>. Do not remove source attribution or misrepresent Google content as directory-authored reviews.</p>
    <h2 className="text-xl font-semibold">Privacy for this feature</h2>
    <p>Reviews are requested only after you click “Load Google reviews.” Our server sends the selected public practice name and address, and the matching place identifier, to Google. It does not include claim form fields, your email address, or patient records in that request.</p>
    <p>The returned reviews are held temporarily in the open page, not added to our dentist database or testimonial import file. Review-author images load directly from Google; Google may receive your IP address and browser information when those images load. Opening source links also contacts Google.</p>
    <p>Google processes data under the <a className="text-blue-700 underline" href="https://policies.google.com/privacy">Google Privacy Policy</a>. This page describes this review feature only, not every service used by the directory.</p>
    <p>For questions about this feature, contact admin@usdentistsdirectory.com.</p>
  </div>;
}
