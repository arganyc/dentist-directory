# Website testimonial workflow

The public claim form accepts one optional, permission-confirmed testimonial and a new-patient preference. Submissions are stored in the existing claim message and admin notification as pending review. Neither field automatically changes a real public listing or grants ownership.

For an existing claimant (for example claim 16), request the testimonial and permission confirmation by reply to the existing email. Do not ask them to submit a duplicate claim.

## Admin review

1. Verify the practice/listing match and the original quote, public attribution, and source page. Do not guess reviewer names, dates, or stars.
2. Confirm the practice has rights to authorize republishing. An embedded Google review is not automatically practice-owned content; it needs a separate authorized Google integration. Do not import it through this workflow.
3. Review for confidential patient details. Keep permission evidence in the private claim/email record. Store only a non-sensitive reference (for example `claim-16 permission reply`) in the import file, not the email or token itself.
4. Prepare a JSON array with `dentistId`, `author`, `body`, `sourceUrl`, optional original `date` (YYYY-MM-DD), `permissionConfirmed: true`, `permissionReference`, and `approved: true`.
5. Run `node --loader ./tests/ts-extension-loader.mjs scripts/import-website-testimonials.mjs /path/to/approved.json --confirm-permission`.
6. Review the diff in `src/data/website-testimonials.json`. Check the ID against the live listing. Commit it through the normal PR/build/deploy workflow, then inspect the public profile.

Imports deduplicate identical source/author/text combinations. Corrections replace the existing entry through a reviewed data-file edit; removals delete that specific entry and deploy. Unapproved or malformed data is never rendered. No network fetch is performed by the importer.

## Public presentation

Approved imports appear in a separate “From the practice’s website” section with attribution and an original-source link. They do not change directory `rating`, `review_count`, or aggregate review structured data. The approved file starts empty: no real quotes have been authorized or imported yet. No API key or paid integration is required.

## New-patient preference

The claim form preselects “Our practice is accepting new patients.” The claimant may uncheck it. Both true and false values are saved in the claim message, explicitly pending admin review. Missing values from older clients do not imply acceptance. After approving an existing claim, apply the preference to that exact listing and refresh the profile. Never bulk-set all directory entries based on a listing request alone.
