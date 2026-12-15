import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata = {
  title: "Dental Health Blog",
  description:
    "Practical articles on dental health, treatment options, finding the right dentist, and running a dental practice, from the US Dentists Directory editorial team.",
};

export default function BlogIndex() {
  return (
    <div className="bg-slate-50">
      <div className="border-b border-blue-100 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <nav className="text-sm text-blue-100">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-white">Blog</span>
          </nav>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Dental Health Blog
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            Practical articles from the US Dentists Directory editorial team. Everything from
            preventive care and treatment decisions to running a dental practice.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="block rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:p-8"
            >
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-blue-100 px-3 py-1 font-semibold text-blue-700">
                  {p.category}
                </span>
                <span className="text-slate-500">{p.readTime}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500">{p.date}</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-slate-900 group-hover:text-blue-700">
                {p.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">By {p.author}</span>
                <span className="text-sm font-semibold text-blue-700">Read article →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
