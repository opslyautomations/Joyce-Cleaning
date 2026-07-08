import { ogSize, ogContentType, renderOgImage } from "@/lib/og";
import { getAreaBySlug, areas } from "@/lib/areas";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const area = getAreaBySlug(city);
  return renderOgImage(
    area?.h1 ?? "Joyce Cleaning",
    "Family-owned cleaning across Snohomish County."
  );
}
