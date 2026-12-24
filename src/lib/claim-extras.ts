import { testimonialSource } from "./website-testimonials";
import { findServiceBySlug, parseClaimServices } from "./services";

// Claims remain pending manual review. Never use these notes as ownership proof.
export function claimExtrasNotes(obj: Record<string, unknown>, website?: string): string[] {
  const notes: string[] = [];
  // WP-5: services the practice selected in the claim form. Validated
  // against the taxonomy in ./services (unknown values are rejected).
  // The note is the human-readable record the reviewer acts on — it
  // carries both the labels and the slugs so the selection can be
  // copied onto the dentist record at approval even before the
  // structured claims.services column exists. parseClaimServices
  // throws on malformed input, which the route turns into a 400.
  const services = parseClaimServices(obj.services);
  if (services.length > 0) {
    const labelled = services
      .map((slug) => `${findServiceBySlug(slug)?.label ?? slug} [${slug}]`)
      .join(", ");
    notes.push(`Services offered (pending admin review): ${labelled}`);
  }
  if (obj.acceptingNewPatients !== undefined) {
    if (typeof obj.acceptingNewPatients !== "boolean") throw new Error("Accepting new patients must be true or false");
    notes.push(`Requested accepting new patients: ${obj.acceptingNewPatients ? "yes" : "no"} (pending admin review)`);
  }
  const text = typeof obj.testimonialText === "string" ? obj.testimonialText.trim() : "";
  if (text) {
    if (text.length > 4000) throw new Error("Testimonial text must be at most 4000 characters");
    const author = typeof obj.testimonialAuthor === "string" ? obj.testimonialAuthor.trim() : "";
    if (!author || author.length > 120) throw new Error("Testimonial author is required (maximum 120 characters)");
    if (!website) throw new Error("Practice website is required for a website testimonial");
    const sourceUrl = testimonialSource(obj.testimonialSource, website);
    if (obj.testimonialPermission !== true) throw new Error("Please confirm permission to republish the testimonial");
    notes.push(`Website testimonial submission (pending admin review; not published):\n${JSON.stringify({ author, body: text, sourceUrl, permissionConfirmed: true })}`);
  }
  return notes;
}
