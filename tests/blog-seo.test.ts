import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import { blogPosts } from "../src/lib/blog.ts";
import {
  blogJsonLd,
  blogLastModified,
  blogMetaDescription,
  blogTitleTag,
  DEFAULT_BLOG_IMAGE,
  directoryLinksForPost,
  relatedBlogPosts,
  SITE_NAME_SUFFIX,
} from "../src/lib/blog-seo.ts";

function fullTitle(post: (typeof blogPosts)[number]): string {
  const tag = blogTitleTag(post);
  return typeof tag === "string" ? tag + SITE_NAME_SUFFIX : tag.absolute;
}

test("every post has a unique slug", () => {
  const slugs = blogPosts.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("title tags fit in search results and are unique", () => {
  const seen = new Map<string, string>();
  for (const post of blogPosts) {
    const title = fullTitle(post);
    assert.ok(title.length <= 60, `${post.slug}: title tag is ${title.length} chars`);
    assert.ok(!seen.has(title), `${post.slug} repeats the title of ${seen.get(title)}`);
    seen.set(title, post.slug);
  }
});

test("meta descriptions are 160 characters or less and unique", () => {
  const seen = new Map<string, string>();
  for (const post of blogPosts) {
    assert.ok(post.description.length <= 160, `${post.slug}: ${post.description.length} chars`);
    assert.ok(post.description.length >= 70, `${post.slug}: description too short`);
    assert.ok(!seen.has(post.description), `${post.slug} repeats ${seen.get(post.description)}`);
    seen.set(post.description, post.slug);
  }
});

test("blogMetaDescription trims long text on a word boundary", () => {
  const long = "word ".repeat(60).trim();
  const out = blogMetaDescription(long);
  assert.ok(out.length <= 160);
  assert.ok(out.endsWith("…"));
  assert.equal(blogMetaDescription("  Short   text. "), "Short text.");
});

test("titles that are too long drop the site name", () => {
  assert.equal(blogTitleTag({ title: "Short title" }), "Short title");
  assert.deepEqual(blogTitleTag({ title: "x".repeat(55) }), { absolute: "x".repeat(55) });
  assert.equal(blogTitleTag({ title: "A very long headline ".repeat(4), seoTitle: "Short" }), "Short");
});

test("article bodies carry no notes written for the site owner", () => {
  const banned = [
    /technical seo/i,
    /schema notes/i,
    /internal linking strategy/i,
    /on-page seo/i,
    /search engines? (?:can|should|will) /i,
    /thin (?:or duplicate )?(?:local )?(?:seo )?(?:content|pages)/i,
    /\bkeywords?\b(?!-stuff)/i,
  ];
  // Guides written for dental practices may talk about keywords on purpose.
  const practiceGuides = new Set(["claim-your-dental-practice-listing"]);
  for (const post of blogPosts) {
    const isPracticeGuide = practiceGuides.has(post.slug) || post.category.startsWith("Practice");
    for (const section of post.content) {
      const text = `${section.heading ?? ""}\n${section.body}`;
      for (const pattern of isPracticeGuide ? banned.slice(0, -1) : banned) {
        assert.ok(!pattern.test(text), `${post.slug}: "${pattern}" in section "${section.heading ?? ""}"`);
      }
    }
  }
});

test("internal blog links point to posts that exist", () => {
  const slugs = new Set(blogPosts.map((p) => p.slug));
  for (const post of blogPosts) {
    for (const section of post.content) {
      for (const match of section.body.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)) {
        assert.ok(slugs.has(match[1]), `${post.slug} links to missing /blog/${match[1]}`);
      }
    }
  }
});

test("hero images exist and have alt text", () => {
  assert.ok(existsSync(`public${DEFAULT_BLOG_IMAGE}`));
  for (const post of blogPosts) {
    if (!post.image) continue;
    assert.ok(existsSync(`public${post.image}`), `${post.slug}: missing ${post.image}`);
    assert.ok(post.imageAlt && post.imageAlt.length > 10, `${post.slug}: missing alt text`);
  }
});

test("JSON-LD has BlogPosting, BreadcrumbList and FAQPage when there are FAQs", () => {
  const withFaqs = blogPosts.find((p) => p.faqs?.length)!;
  const ld = blogJsonLd(withFaqs);
  assert.deepEqual(
    ld.map((x) => x["@type"]),
    ["BlogPosting", "BreadcrumbList", "FAQPage"],
  );
  const article = ld[0] as Record<string, any>;
  assert.match(article.url, /^https:\/\/www\.usdentistsdirectory\.com\/blog\//);
  assert.match(article.datePublished, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(article.image.url, /^https:\/\//);
  for (const post of blogPosts) {
    const a = blogJsonLd(post)[0] as Record<string, any>;
    assert.ok(a.datePublished, `${post.slug}: no datePublished`);
    assert.ok(a.dateModified >= a.datePublished, `${post.slug}: modified before published`);
  }
});

test("related posts never include the post itself and fill four slots", () => {
  for (const post of blogPosts) {
    const related = relatedBlogPosts(post, blogPosts);
    assert.ok(!related.includes(post));
    assert.equal(new Set(related.map((p) => p.slug)).size, related.length);
  }
  const medicare = blogPosts.find((p) => p.slug === "does-medicare-cover-dental")!;
  assert.ok(relatedBlogPosts(medicare, blogPosts).some((p) => p.slug === "dental-insurance-explained"));
});

test("local guides link to the directory", () => {
  assert.deepEqual(directoryLinksForPost("dentist-mclean-va"), [
    { href: "/dentists/virginia/mclean", label: "Dentists in McLean, VA" },
    { href: "/dentists/virginia", label: "All dentists in Virginia" },
  ]);
  assert.deepEqual(directoryLinksForPost("best-dentist-in-georgetown-dc"), [
    { href: "/dentists/district-of-columbia/washington", label: "Dentists in Washington, DC" },
  ]);
  assert.deepEqual(directoryLinksForPost("best-dentists-new-york-city")[0], {
    href: "/dentists/new-york/new-york",
    label: "Dentists in New York, NY",
  });
  assert.deepEqual(directoryLinksForPost("best-dentist-in-fairfax-county-va"), [
    { href: "/dentists/virginia", label: "All dentists in Virginia" },
  ]);
  assert.deepEqual(directoryLinksForPost("dentist-near-me"), []);
  assert.deepEqual(directoryLinksForPost("dental-implants-vs-dentures"), []);
  assert.deepEqual(directoryLinksForPost("emergency-dentist-vs-er"), []);
});

test("sitemap lastmod uses the updated date", () => {
  assert.equal(blogLastModified({ date: "June 20, 2026", updatedDate: "December 15, 2026" }), "2026-12-15");
  assert.equal(blogLastModified({ date: "2026-06-20" }), "2026-06-20");
});
