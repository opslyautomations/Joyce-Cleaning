import { ogSize, ogContentType, renderOgImage } from "@/lib/og";
import { getServiceBySlug, services } from "@/lib/services";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return renderOgImage(service?.h1 ?? "Joyce Cleaning", "Licensed, insured, background-checked.");
}
