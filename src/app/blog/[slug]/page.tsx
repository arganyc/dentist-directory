import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent, BlogFaqs, BlogVideoFigure } from "@/components/BlogContent";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { toIsoDate } from "@/lib/blog-content";
import {
  BLOG_IMAGE_HEIGHT,
  BLOG_IMAGE_WIDTH,
  blogImage,
  blogJsonLd,
  blogMetaDescription,
  blogTitleTag,
  directoryLinksForPost,
  relatedBlogPosts,
} from "@/lib/blog-seo";
import { isDentOSPracticeArticle } from "@/lib/dentos-public-page";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const description = blogMetaDescription(post.description);
  const socialTitle = post.seoTitle ?? post.title;
  const image = blogImage(post);
  return {
    title: blogTitleTag(post),
    description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: `/blog/${post.slug}`,
      type: "article" as const,
      siteName: "SmileFinder",
      locale: "en_US",
      authors: [post.author],
      section: post.category,
      // Display dates ("June 20, 2026") are not valid Open Graph dates.
      publishedTime: toIsoDate(post.date),
      modifiedTime: toIsoDate(post.updatedDate) ?? toIsoDate(post.date),
      images: [
        {
          url: image,
          width: BLOG_IMAGE_WIDTH,
          height: BLOG_IMAGE_HEIGHT,
          alt: post.image ? post.imageAlt || post.title : "Patient comparing dentist profiles on a tablet using a nationwide dental directory",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export default async function BlogPost(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = relatedBlogPosts(post, blogPosts, 4);
  const directoryLinks = directoryLinksForPost(post.slug);
  const jsonLd = blogJsonLd(post);

  return (
    <div className="bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <nav className="text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/blog" className="hover:text-blue-700">
            Blog
          </Link>{" "}
          / <span className="text-slate-700">{post.category}</span>
        </nav>

        <header className="mt-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-blue-100 px-3 py-1 font-semibold text-blue-700">
              {post.category}
            </span>
            <span className="text-slate-500">{post.readTime}</span>
            <span className="text-slate-300">·</span>
            <time className="text-slate-500" dateTime={toIsoDate(post.date)}>
              {post.date}
            </time>
            {post.updatedDate && post.updatedDate !== post.date && (
              <>
                <span className="text-slate-300">·</span>
                <time className="text-slate-500" dateTime={toIsoDate(post.updatedDate)}>
                  Updated {post.updatedDate}
                </time>
              </>
            )}
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{post.description}</p>
          <div className="mt-6 border-b border-blue-100 pb-6">
            <p className="text-sm font-semibold text-slate-900">By {post.author}</p>
          </div>
        </header>

        {post.image && (
          <figure className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
              <Image
                src={post.image}
                alt={post.imageAlt || post.title}
                width={BLOG_IMAGE_WIDTH}
                height={BLOG_IMAGE_HEIGHT}
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
            {post.imageCaption && (
              <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {post.video && <BlogVideoFigure video={post.video} />}

        <div className="prose-blog mt-8">
          {post.content.map((section, i) => (
            <div key={i} className="mb-6">
              {section.heading && (
                <h2 className="mb-3 text-2xl font-bold text-slate-900">{section.heading}</h2>
              )}
              <BlogContent body={section.body} />
            </div>
          ))}
        </div>

        {post.faqs && post.faqs.length > 0 && <BlogFaqs faqs={post.faqs} />}

        {directoryLinks.length > 0 && (
          <nav aria-label="Find a dentist nearby" className="mt-10 rounded-2xl border border-blue-100 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Find a dentist nearby</h2>
            <ul className="mt-3 flex flex-wrap gap-3 text-sm">
              {directoryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-semibold text-blue-700 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {isDentOSPracticeArticle(post.slug) ? (
          <div className="mt-12 rounded-2xl bg-blue-600 p-8 text-white">
            <h2 className="text-2xl font-bold">Run a dental practice?</h2>
            <p className="mt-2 text-blue-100">
              Claim your free SmileFinder listing and manage it in DentOS, the practice workspace
              that comes with it.
            </p>
            <Link
              href="/dentos"
              className="mt-5 inline-block rounded-lg bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50"
            >
              See how DentOS works →
            </Link>
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-blue-600 p-8 text-white">
            <h2 className="text-2xl font-bold">Ready to find your dentist?</h2>
            <p className="mt-2 text-blue-100">
              Browse our directory of US dentists by city and specialty.
            </p>
            <Link
              href="/dentists"
              className="mt-5 inline-block rounded-lg bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50"
            >
              Find a Dentist →
            </Link>
          </div>
        )}

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-bold text-slate-900">Related articles</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="block rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
                >
                  <span className="text-xs font-semibold text-blue-700">{p.category}</span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
