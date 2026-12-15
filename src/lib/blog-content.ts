/**
 * A small, safe Markdown subset for blog/article body strings.
 *
 * This is deliberately NOT a general Markdown or HTML renderer:
 * - raw HTML is never interpreted (it stays plain text, and React escapes it);
 * - links are only kept for site-relative, fragment, http: and https: targets;
 * - only the block/inline constructs our own articles use are recognised.
 *
 * Backward compatibility: a plain single-line body with no Markdown markers
 * (the pre-existing format) parses to exactly one
 * paragraph and renders as it did before this parser existed.
 */

export type InlineNode =
  | { type: "text"; text: string }
  | { type: "strong"; children: InlineNode[] }
  | { type: "em"; children: InlineNode[] }
  | { type: "code"; text: string }
  | { type: "link"; href: string; children: InlineNode[] };

export type ListItem = {
  text: string;
  /** Indentation depth (0 = top level). Rendered as extra padding. */
  level: number;
  /** Present only for checklist items ("- [ ]" / "- [x]"). */
  checked?: boolean;
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "list"; ordered: boolean; items: ListItem[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "blockquote"; blocks: ContentBlock[] }
  | { type: "rule" };

/** Only site-relative, fragment and http(s) links are ever rendered as links. */
export function isSafeHref(href: string): boolean {
  const value = href.trim();
  if (value.startsWith("#")) return value.length > 1;
  // Site-relative, but not protocol-relative ("//host").
  if (value.startsWith("/")) return !value.startsWith("//");
  if (value.startsWith("./") || value.startsWith("../")) return true;
  return /^https?:\/\/[^\s]+$/i.test(value);
}

// Built per call: parseInline recurses, and a shared /g regex would have its
// lastIndex clobbered by the inner call.
const INLINE_SOURCE =
  /(\[[^\]\n]+\]\([^)\s]+(?:\s+"[^"]*")?\))|(\*\*[^*\n]+\*\*)|(\*[^*\n]+\*)|(`[^`\n]+`)/.source;

export function parseInline(text: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(INLINE_SOURCE, "g");

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: "text", text: text.slice(lastIndex, match.index) });
    }
    const [raw, link, strong, em, code] = match;
    if (link) {
      const parts = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(link);
      if (parts && isSafeHref(parts[2])) {
        nodes.push({ type: "link", href: parts[2], children: parseInline(parts[1]) });
      } else if (parts) {
        // Unsafe target: keep the visible words, drop the link.
        nodes.push({ type: "text", text: parts[1] });
      } else {
        nodes.push({ type: "text", text: raw });
      }
    } else if (strong) {
      nodes.push({ type: "strong", children: parseInline(strong.slice(2, -2)) });
    } else if (em) {
      nodes.push({ type: "em", children: parseInline(em.slice(1, -1)) });
    } else if (code) {
      nodes.push({ type: "code", text: code.slice(1, -1) });
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    nodes.push({ type: "text", text: text.slice(lastIndex) });
  }
  return nodes;
}

const HEADING = /^(#{1,4})\s+(.+?)\s*#*$/;
const RULE = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/;
const QUOTE = /^\s*>\s?(.*)$/;
const UNORDERED = /^(\s*)[-*+]\s+(.+)$/;
const ORDERED = /^(\s*)\d+[.)]\s+(.+)$/;
const CHECKLIST = /^\[([ xX])\]\s+(.+)$/;
const TABLE_SEPARATOR = /^\s*\|?[\s:|-]+\|?\s*$/;

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableStart(lines: string[], index: number): boolean {
  const line = lines[index] ?? "";
  const next = lines[index + 1] ?? "";
  return (
    line.includes("|") &&
    next.includes("-") &&
    TABLE_SEPARATOR.test(next) &&
    splitTableRow(next).every((cell) => /^:?-{3,}:?$/.test(cell))
  );
}

function startsBlock(lines: string[], index: number): boolean {
  const line = lines[index] ?? "";
  return (
    HEADING.test(line) ||
    RULE.test(line) ||
    QUOTE.test(line) ||
    UNORDERED.test(line) ||
    ORDERED.test(line) ||
    isTableStart(lines, index)
  );
}

export function parseBlogMarkdown(body: string): ContentBlock[] {
  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ContentBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    const heading = HEADING.exec(line.trim());
    if (heading) {
      // A body never owns the page H1, so "#" is demoted to H2.
      const depth = Math.min(4, Math.max(2, heading[1].length)) as 2 | 3 | 4;
      blocks.push({ type: "heading", level: depth, text: heading[2].trim() });
      i += 1;
      continue;
    }

    if (RULE.test(line)) {
      blocks.push({ type: "rule" });
      i += 1;
      continue;
    }

    if (QUOTE.test(line)) {
      const quoted: string[] = [];
      while (i < lines.length) {
        const quote = QUOTE.exec(lines[i] ?? "");
        if (!quote) break;
        quoted.push(quote[1]);
        i += 1;
      }
      blocks.push({ type: "blockquote", blocks: parseBlogMarkdown(quoted.join("\n")) });
      continue;
    }

    if (isTableStart(lines, i)) {
      const header = splitTableRow(line);
      i += 2; // header + separator
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").includes("|") && (lines[i] ?? "").trim() !== "") {
        const cells = splitTableRow(lines[i] ?? "");
        // Pad/truncate ragged rows so the table stays rectangular.
        rows.push(header.map((_, column) => cells[column] ?? ""));
        i += 1;
      }
      blocks.push({ type: "table", header, rows });
      continue;
    }

    const unordered = UNORDERED.exec(line);
    const ordered = unordered ? null : ORDERED.exec(line);
    if (unordered || ordered) {
      const isOrdered = Boolean(ordered);
      const items: ListItem[] = [];
      while (i < lines.length) {
        const current = lines[i] ?? "";
        const item = isOrdered ? ORDERED.exec(current) : UNORDERED.exec(current);
        if (!item) break;
        const level = Math.min(3, Math.floor(item[1].replace(/\t/g, "  ").length / 2));
        const checklist = isOrdered ? null : CHECKLIST.exec(item[2].trim());
        items.push(
          checklist
            ? { text: checklist[2].trim(), level, checked: checklist[1].toLowerCase() === "x" }
            : { text: item[2].trim(), level }
        );
        i += 1;
      }
      blocks.push({ type: "list", ordered: isOrdered, items });
      continue;
    }

    const paragraph: string[] = [];
    while (i < lines.length) {
      const current = lines[i] ?? "";
      if (current.trim() === "" || (paragraph.length > 0 && startsBlock(lines, i))) break;
      paragraph.push(current.trim());
      i += 1;
    }
    if (paragraph.length > 0) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    }
  }

  return blocks;
}

const MONTHS: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/**
 * Blog dates are stored for display ("June 20, 2026"), which is not a valid
 * schema.org / Open Graph date. Convert that form, or pass through an
 * already-ISO date, without going through Date parsing (no timezone shift).
 * Returns undefined for anything else so callers can omit the field.
 */
export function toIsoDate(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(trimmed)) return trimmed;
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/.exec(trimmed);
  if (!match) return undefined;
  const month = MONTHS[match[1].toLowerCase()];
  if (!month) return undefined;
  return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
}
