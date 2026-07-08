import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: { absolute: "Blog | Joyce Cleaning" },
  description:
    "Cleaning tips, guides, and local insight from Joyce Cleaning — serving Marysville, WA and Snohomish County.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} />
      <h1 className="font-heading text-4xl font-bold text-charcoal">The Joyce Cleaning Blog</h1>
      <p className="mt-4 max-w-2xl text-base text-slate">
        Cleaning guides, local tips, and service insight for homeowners and businesses across
        Marysville and Snohomish County.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex flex-col rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="aspect-[16/9] w-full rounded-xl bg-offwhite" aria-hidden="true" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate">
              {post.category}
            </p>
            <h2 className="mt-1 font-heading text-lg font-semibold text-charcoal">{post.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
              {post.metaDescription}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
