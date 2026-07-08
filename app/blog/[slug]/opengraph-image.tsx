import { ogSize, ogContentType, renderOgImage } from "@/lib/og";
import { getBlogPostBySlug, blogPosts } from "@/lib/blog";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  return renderOgImage(post?.title ?? "Joyce Cleaning Blog", "Cleaning tips & local guides.");
}
