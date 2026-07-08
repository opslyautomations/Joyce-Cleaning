import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GHLForm from "@/components/GHLForm";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { getAreaBySlug } from "@/lib/areas";
import { blogPostingJsonLd } from "@/lib/jsonld";

const PUBLISHED_DATE = "2026-07-08";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedServices = post.relatedServiceSlugs
    .map(getServiceBySlug)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedAreas = post.relatedAreaSlugs
    .map(getAreaBySlug)
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          description: post.metaDescription,
          path: `/blog/${post.slug}`,
          datePublished: PUBLISHED_DATE,
          dateModified: PUBLISHED_DATE,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <p className="text-xs font-semibold uppercase tracking-wide text-slate">{post.category}</p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-charcoal">{post.title}</h1>

      <div
        role="img"
        aria-label={`${post.title} — featured image`}
        className="mt-8 aspect-[16/9] w-full rounded-2xl bg-offwhite"
      />

      <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-slate">
        {/* DRAFT BODY — to be supplied. This post targets the keyword "{post.keyword}". */}
        <p className="italic text-slate/70">
          Draft body pending — final article copy for &ldquo;{post.title}&rdquo; will be supplied
          separately and placed here.
        </p>

        {relatedServices.length > 0 && (
          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal">Related Services</h2>
            <ul className="mt-2 space-y-1">
              {relatedServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedAreas.length > 0 && (
          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal">Related Service Areas</h2>
            <ul className="mt-2 space-y-1">
              {relatedAreas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/areas/${a.slug}`}
                    className="text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
                  >
                    {a.city}, WA
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-14 rounded-2xl bg-white">
        <GHLForm id={post.slug} />
      </div>
    </article>
  );
}
