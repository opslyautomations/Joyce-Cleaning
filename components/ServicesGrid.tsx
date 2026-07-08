import Link from "next/link";
import { services } from "@/lib/services";

export default function ServicesGrid({ currentSlug }: { currentSlug?: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services
        .filter((s) => s.slug !== currentSlug)
        .map((s) => (
          <div
            key={s.slug}
            className="rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="font-heading text-lg font-semibold text-charcoal">{s.name}</h3>
            <p className="mt-2 text-sm text-slate">{s.metaDescription}</p>
            <Link
              href={`/services/${s.slug}`}
              className="mt-4 inline-block text-sm font-semibold text-charcoal underline decoration-sage decoration-2 underline-offset-4 hover:text-slate"
            >
              Learn More
            </Link>
          </div>
        ))}
    </div>
  );
}
