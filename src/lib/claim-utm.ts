export const CLAIM_UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type ClaimUtmKey = (typeof CLAIM_UTM_KEYS)[number];
export type ClaimUtms = Record<ClaimUtmKey, string | null>;

const MAX_UTM_LENGTH = 200;
// Campaign tags only: no spaces, markup, quotes, or free-text form data.
const UTM_PATTERN = /^[A-Za-z0-9._~%+\-]+$/;

export function sanitizeClaimUtm(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, MAX_UTM_LENGTH);
  if (!trimmed || !UTM_PATTERN.test(trimmed)) return null;
  return trimmed;
}

export function parseClaimUtms(input: Record<string, unknown>): ClaimUtms {
  return Object.fromEntries(
    CLAIM_UTM_KEYS.map((key) => [key, sanitizeClaimUtm(input[key])])
  ) as ClaimUtms;
}
