import assert from "node:assert/strict";
import test from "node:test";

import {
  isSafeHref,
  parseBlogMarkdown,
  parseInline,
  toIsoDate,
} from "../src/lib/blog-content.ts";

test("plain pre-existing bodies stay a single paragraph", () => {
  assert.deepEqual(parseBlogMarkdown("Regular visits help dentists find problems early."), [
    { type: "paragraph", text: "Regular visits help dentists find problems early." },
  ]);
  assert.deepEqual(parseBlogMarkdown(""), []);
});

test("parses headings, paragraphs and rules", () => {
  assert.deepEqual(parseBlogMarkdown("# Title\n\nIntro line\ncontinued.\n\n### Detail\n\n---"), [
    { type: "heading", level: 2, text: "Title" },
    { type: "paragraph", text: "Intro line continued." },
    { type: "heading", level: 3, text: "Detail" },
    { type: "rule" },
  ]);
});

test("parses unordered, ordered and checklist items", () => {
  assert.deepEqual(parseBlogMarkdown("- [ ] Check hours\n- [x] Check phone\n  - Nested"), [
    {
      type: "list",
      ordered: false,
      items: [
        { text: "Check hours", level: 0, checked: false },
        { text: "Check phone", level: 0, checked: true },
        { text: "Nested", level: 1 },
      ],
    },
  ]);
  assert.deepEqual(parseBlogMarkdown("1. First\n2) Second"), [
    {
      type: "list",
      ordered: true,
      items: [
        { text: "First", level: 0 },
        { text: "Second", level: 0 },
      ],
    },
  ]);
});

test("parses tables and pads ragged rows", () => {
  assert.deepEqual(
    parseBlogMarkdown("| Check | Why |\n| --- | --- |\n| Hours | Patients call |\n| Phone |"),
    [
      {
        type: "table",
        header: ["Check", "Why"],
        rows: [
          ["Hours", "Patients call"],
          ["Phone", ""],
        ],
      },
    ]
  );
});

test("parses blockquotes recursively", () => {
  assert.deepEqual(parseBlogMarkdown("> Google said open.\n>\n> 1) Regular hours\n> 2) Holidays"), [
    {
      type: "blockquote",
      blocks: [
        { type: "paragraph", text: "Google said open." },
        {
          type: "list",
          ordered: true,
          items: [
            { text: "Regular hours", level: 0 },
            { text: "Holidays", level: 0 },
          ],
        },
      ],
    },
  ]);
});

test("raw HTML stays plain text", () => {
  assert.deepEqual(parseBlogMarkdown("<script>alert(1)</script>"), [
    { type: "paragraph", text: "<script>alert(1)</script>" },
  ]);
});

test("parses inline links, emphasis and code", () => {
  assert.deepEqual(parseInline("See [the claim page](/claim), **bold**, *calm* and `datePublished`."), [
    { type: "text", text: "See " },
    { type: "link", href: "/claim", children: [{ type: "text", text: "the claim page" }] },
    { type: "text", text: ", " },
    { type: "strong", children: [{ type: "text", text: "bold" }] },
    { type: "text", text: ", " },
    { type: "em", children: [{ type: "text", text: "calm" }] },
    { type: "text", text: " and " },
    { type: "code", text: "datePublished" },
    { type: "text", text: "." },
  ]);
  assert.deepEqual(parseInline("[Google](https://support.google.com/business)"), [
    {
      type: "link",
      href: "https://support.google.com/business",
      children: [{ type: "text", text: "Google" }],
    },
  ]);
});

test("drops unsafe link targets but keeps the words", () => {
  assert.equal(isSafeHref("/claim"), true);
  assert.equal(isSafeHref("#faq"), true);
  assert.equal(isSafeHref("https://example.com"), true);
  assert.equal(isSafeHref("//example.com"), false);
  assert.equal(isSafeHref("javascript:alert"), false);
  assert.equal(isSafeHref("data:text/html,hi"), false);
  assert.deepEqual(parseInline("[click](javascript:alert)"), [{ type: "text", text: "click" }]);
});

test("converts display dates to ISO without a timezone shift", () => {
  assert.equal(toIsoDate("June 20, 2026"), "2026-06-20");
  assert.equal(toIsoDate("December 5, 2026"), "2026-12-05");
  assert.equal(toIsoDate("2026-12-14"), "2026-12-14");
  assert.equal(toIsoDate("soon"), undefined);
  assert.equal(toIsoDate(undefined), undefined);
});
