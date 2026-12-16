import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { parseClaimUtms, sanitizeClaimUtm } from "../src/lib/claim-utm.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("UTMs are allowlisted, trimmed, limited, and nullable", () => {
  assert.deepEqual(
    parseClaimUtms({
      utm_source: " meta ",
      utm_medium: "paid_social",
      utm_campaign: "dmv_claim_test_dec2026",
      utm_content: "claim_page_v1",
      utm_term: "bad value with spaces",
      email: "person@example.com",
    }),
    {
      utm_source: "meta",
      utm_medium: "paid_social",
      utm_campaign: "dmv_claim_test_dec2026",
      utm_content: "claim_page_v1",
      utm_term: null,
    }
  );
  assert.equal(sanitizeClaimUtm("a".repeat(250))?.length, 200);
  assert.equal(sanitizeClaimUtm(123), null);
  assert.equal(sanitizeClaimUtm("<script>"), null);
});

test("Meta Pixel is claim-page only with parameter-free events", () => {
  const tracking = read("src/app/claim/ClaimTracking.tsx");
  const page = read("src/app/claim/page.tsx");
  const layout = read("src/app/layout.tsx");
  assert.match(tracking, /2189810598590452/);
  assert.match(tracking, /"set", "autoConfig", false/);
  assert.match(tracking, /disablePushState = true/);
  assert.match(tracking, /"track", "PageView"/);
  assert.match(tracking, /"trackCustom", "ClaimStart"/);
  assert.match(tracking, /"track", "Lead"/);
  assert.match(page, /<ClaimTracking \/>/);
  assert.doesNotMatch(layout, /ClaimTracking|connect\.facebook\.net|fbq/);
});

test("Lead fires only after successful claim response", () => {
  const form = read("src/app/claim/ClaimForm.tsx");
  const failure = form.indexOf("if (!res.ok || !data.ok)");
  const lead = form.indexOf("trackClaimLead();");
  const success = form.indexOf('setStatus("success")');
  assert.ok(failure >= 0 && lead > failure && success > lead);
  assert.match(form, /claimStarted\.current/);
  assert.match(form, /Tracking notice:/);
});

test("claim API stores UTMs in structured columns", () => {
  const route = read("src/app/api/claim/route.ts");
  const migrate = read("scripts/migrate.ts");
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    assert.match(route, new RegExp(key));
    assert.match(migrate, new RegExp(`ADD COLUMN IF NOT EXISTS ${key} TEXT`));
  }
});
