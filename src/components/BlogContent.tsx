import Link from "next/link";
import type { ReactNode } from "react";

import type { BlogFaq, BlogVideo } from "@/lib/blog";
import {
  parseBlogMarkdown,
  parseInline,
  type ContentBlock,
  type InlineNode,
} from "@/lib/blog-content";

function renderInline(nodes: InlineNode[]): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return node.text;
      case "strong":
        return (
          <strong key={index} className="font-semibold text-slate-900">
            {renderInline(node.children)}
          </strong>
        );
      case "em":
        return <em key={index}>{renderInline(node.children)}</em>;
      case "code":
        return (
          <code
            key={index}
            className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800"
          >
            {node.text}
          </code>
        );
      case "link": {
        const className = "font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900";
        // parseInline only keeps site-relative, fragment and http(s) targets.
        return node.href.startsWith("http://") || node.href.startsWith("https://") ? (
          <a key={index} href={node.href} className={className} rel="noopener noreferrer">
            {renderInline(node.children)}
          </a>
        ) : (
          <Link key={index} href={node.href} className={className}>
            {renderInline(node.children)}
          </Link>
        );
      }
    }
  });
}

function Inline({ text }: { text: string }) {
  return <>{renderInline(parseInline(text))}</>;
}

const LIST_INDENT = ["", "ml-5", "ml-10", "ml-14"];

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-4 text-base leading-relaxed text-slate-700">
          <Inline text={block.text} />
        </p>
      );
    case "heading":
      if (block.level === 2) {
        return (
          <h2 className="mb-3 mt-8 text-2xl font-bold text-slate-900">
            <Inline text={block.text} />
          </h2>
        );
      }
      if (block.level === 3) {
        return (
          <h3 className="mb-2 mt-6 text-xl font-bold text-slate-900">
            <Inline text={block.text} />
          </h3>
        );
      }
      return (
        <h4 className="mb-2 mt-5 text-lg font-bold text-slate-900">
          <Inline text={block.text} />
        </h4>
      );
    case "rule":
      return <hr className="my-8 border-blue-100" />;
    case "blockquote":
      return (
        <blockquote className="my-6 rounded-r-xl border-l-4 border-blue-300 bg-blue-50 px-5 py-4 [&>p:last-child]:mb-0">
          {block.blocks.map((inner, index) => (
            <Block key={index} block={inner} />
          ))}
        </blockquote>
      );
    case "list": {
      const items = block.items.map((item, index) => (
        <li
          key={index}
          className={`text-base leading-relaxed text-slate-700 ${LIST_INDENT[item.level] ?? ""} ${
            item.checked === undefined ? "" : "list-none"
          }`}
        >
          {item.checked !== undefined && (
            <input
              type="checkbox"
              disabled
              checked={item.checked}
              aria-hidden="true"
              tabIndex={-1}
              className="mr-2 align-middle"
            />
          )}
          <Inline text={item.text} />
        </li>
      ));
      return block.ordered ? (
        <ol className="mb-4 list-decimal space-y-2 pl-6">{items}</ol>
      ) : (
        <ul className="mb-4 list-disc space-y-2 pl-6">{items}</ul>
      );
    }
    case "table":
      return (
        <div className="my-6 overflow-x-auto rounded-xl border border-blue-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-blue-50 text-slate-900">
              <tr>
                {block.header.map((cell, index) => (
                  <th key={index} scope="col" className="px-4 py-3 font-bold">
                    <Inline text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100 text-slate-700">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 align-top leading-relaxed">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/**
 * Renders one article body string (safe Markdown subset, see
 * src/lib/blog-content.ts). Plain single-line bodies render as one paragraph,
 * exactly as before.
 */
export function BlogContent({ body }: { body: string }) {
  return (
    <>
      {parseBlogMarkdown(body).map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </>
  );
}

/**
 * Visible FAQs. Question and answer are rendered as plain text on purpose so
 * the visible copy matches the FAQPage JSON-LD word for word; keep Markdown
 * and links out of FAQ answers.
 */
export function BlogFaqs({ faqs }: { faqs: BlogFaq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
      <div className="mt-5 space-y-4">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-700">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Optional article video. The caption is the caption written for the video,
 * shown as visible text; it is not presented as a verbatim transcript.
 */
export function BlogVideoFigure({ video }: { video: BlogVideo }) {
  return (
    <figure className="mt-8">
      {video.title && <h2 className="mb-3 text-2xl font-bold text-slate-900">{video.title}</h2>}
      {video.youtubeId && /^[A-Za-z0-9_-]{11}$/.test(video.youtubeId) ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-blue-100 bg-slate-900 shadow-sm">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title || "Video"}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      ) : video.src ? (
        <video
          controls
          playsInline
          preload="metadata"
          src={video.src}
          poster={video.poster}
          aria-label={video.title}
          className="mx-auto max-h-[32rem] w-full rounded-2xl border border-blue-100 bg-slate-900 shadow-sm"
        />
      ) : null}
      {video.caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
          <BlogContent body={video.caption} />
        </figcaption>
      )}
    </figure>
  );
}
