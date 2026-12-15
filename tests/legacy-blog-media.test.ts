import assert from "node:assert/strict";
import test from "node:test";

import { baseBlogPosts, blogPosts } from "../src/lib/blog.ts";

const legacySlugs = new Set(baseBlogPosts.map((p) => p.slug));
const legacyPosts = blogPosts.filter((p) => legacySlugs.has(p.slug));

test("every blog post has a hero image with alt text", () => {
  const missing = blogPosts.filter((p) => !p.image || !p.imageAlt).map((p) => p.slug);
  assert.deepEqual(missing, []);
});

test("original posts link to related reading and to outside sources", () => {
  assert.equal(legacyPosts.length, baseBlogPosts.length);
  for (const post of legacyPosts) {
    const body = post.content.map((s) => s.body).join("\n");
    assert.match(body, /\]\(\/blog\/[a-z0-9-]+\)/, `${post.slug} has no related post link`);
    assert.match(body, /\]\(\/dentists/, `${post.slug} has no directory link`);
    assert.match(body, /\]\(https:\/\//, `${post.slug} has no outside source`);
    assert.ok(!body.includes(`(/blog/${post.slug})`), `${post.slug} links to itself`);
    assert.equal(post.content.at(-1)?.heading, "Sources", `${post.slug} should end with its sources`);
  }
});

test("original posts only embed videos from the checked list", () => {
  const checked = new Set([
    "xm9c5HAUBpY",
    "HhdoPXNKNm4",
    "Jcd2sCgFhh4",
    "WLDn4AU9Dm8",
    "5VVtzd0guas",
    "PkqMEunuM54",
    "-VeqwXMQ2N0",
    "NprvD7ipuQg",
    "EHgF50CDOPs",
    "NksNZX_bqEg",
    "QzaWoES7gKs",
  ]);
  for (const post of legacyPosts) {
    if (!post.video) continue;
    assert.ok(post.video.youtubeId && checked.has(post.video.youtubeId), `${post.slug} has an unchecked video`);
    assert.ok(post.video.title && post.video.caption, `${post.slug} video needs a title and caption`);
  }
});

test("local guides outside the DC area do not use the DMV image", () => {
  for (const slug of ["best-dentists-richmond-va", "best-dentists-oklahoma-city"]) {
    const post = blogPosts.find((p) => p.slug === slug);
    assert.ok(post?.image && !post.image.includes("dmv"), slug);
    assert.ok(post?.imageAlt && !/DMV|Texas/.test(post.imageAlt), slug);
  }
});
