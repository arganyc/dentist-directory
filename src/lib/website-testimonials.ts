export type WebsiteTestimonial = {
  dentistId: string;
  author: string;
  body: string;
  sourceUrl: string;
  date?: string;
  permissionConfirmed: true;
  permissionReference: string;
  approved: true;
};

function required(value: unknown, label: string, max: number): string {
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new Error(`${label} is required and must be at most ${max} characters`);
  }
  return value.trim();
}

export function testimonialSource(value: unknown, website?: string): string {
  const raw = required(value, "Testimonial source URL", 2000);
  const url = new URL(raw);
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Testimonial source must be an HTTPS website URL without credentials");
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (/(^|\.)(google\.[a-z.]+|goo\.gl|g\.page)$/.test(host)) {
    throw new Error("Google reviews require a separate authorized integration");
  }
  if (website) {
    const expected = new URL(website).hostname.toLowerCase().replace(/^www\./, "");
    if (host !== expected) throw new Error("Testimonial source must be on the practice website");
  }
  return url.href;
}

export function validateWebsiteTestimonial(value: unknown): WebsiteTestimonial {
  if (!value || typeof value !== "object") throw new Error("Invalid testimonial");
  const row = value as Record<string, unknown>;
  if (row.approved !== true || row.permissionConfirmed !== true) {
    throw new Error("Testimonial requires permission confirmation and admin approval");
  }
  const date = row.date === undefined || row.date === "" ? undefined : required(row.date, "Date", 10);
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date)) {
    throw new Error("Testimonial date must be a valid YYYY-MM-DD date, or omitted");
  }
  return {
    dentistId: required(row.dentistId, "Dentist ID", 100),
    author: required(row.author, "Author", 120),
    body: required(row.body, "Testimonial text", 4000),
    sourceUrl: testimonialSource(row.sourceUrl),
    ...(date ? { date } : {}),
    permissionConfirmed: true,
    permissionReference: required(row.permissionReference, "Permission evidence reference", 500),
    approved: true,
  };
}

export function approvedWebsiteTestimonials(rows: unknown[], dentistId: string): WebsiteTestimonial[] {
  return rows.flatMap((row) => {
    try {
      const parsed = validateWebsiteTestimonial(row);
      return parsed.dentistId === dentistId ? [parsed] : [];
    } catch { return []; }
  }).slice(0, 20);
}
