import Link from "next/link";
import { areas } from "@/lib/areas";

export default function ServiceAreasGrid({ currentSlug }: { currentSlug?: string }) {
  return (
    <div id="areas" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {areas
        .filter((a) => a.slug !== currentSlug)
        .map((a) => (
          <Link
            key={a.slug}
            href={`/areas/${a.slug}`}
            className="rounded-xl border border-charcoal/10 bg-offwhite px-4 py-4 text-center text-sm font-medium text-charcoal transition hover:bg-sage"
          >
            {a.city}
          </Link>
        ))}
    </div>
  );
}
