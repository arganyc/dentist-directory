import assert from "node:assert/strict";
import test from "node:test";

import { blogPosts } from "../src/lib/blog.ts";
import * as page from "../src/lib/dentos-public-page.ts";

function allCopy(): string {
  return JSON.stringify([
    page.DENTOS_SEO_TITLE,
    page.DENTOS_META_DESCRIPTION,
    page.DENTOS_HERO,
    page.DENTOS_AUDIENCE,
    page.DENTOS_AVAILABLE_TODAY,
    page.DENTOS_IN_DEVELOPMENT,
    page.DENTOS_STEPS,
    page.DENTOS_FAQS,
  ]);
}

test("DentOS page title and description fit in search results", () => {
  assert.ok(page.DENTOS_SEO_TITLE.length <= 60, page.DENTOS_SEO_TITLE);
  assert.ok(page.DENTOS_META_DESCRIPTION.length <= 160, page.DENTOS_META_DESCRIPTION);
});

test("DentOS page makes no unconfirmed integration, partnership, compliance or price claims", () => {
  const copy = allCopy();
  for (const banned of [
    /dentrix/i,
    /eaglesoft/i,
    /open dental/i,
    /partner/i,
    /hipaa[- ]compliant/i,
    /\$\d/,
    /guarantee/i,
  ]) {
    assert.doesNotMatch(copy, banned);
  }
});

test("planned DentOS features are labeled as not available", () => {
  assert.match(page.DENTOS_IN_DEVELOPMENT_LABEL, /not available/i);
  for (const item of page.DENTOS_IN_DEVELOPMENT) {
    assert.match(item.body, /^Planned/);
  }
  const aiFaq = page.DENTOS_FAQS.find((faq) => /AI receptionist/i.test(faq.question));
  assert.ok(aiFaq);
  assert.match(aiFaq.answer, /^Not yet/);
});

test("every DentOS practice article slug is a real blog post", () => {
  const slugs = new Set(blogPosts.map((post) => post.slug));
  for (const slug of page.DENTOS_PRACTICE_ARTICLE_SLUGS) {
    assert.ok(slugs.has(slug), slug);
    assert.equal(page.isDentOSPracticeArticle(slug), true);
  }
  assert.equal(page.isDentOSPracticeArticle("how-to-choose-a-dentist"), false);
});
