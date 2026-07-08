import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReviewCard from "@/components/ReviewCard";
import CTASection from "@/components/CTASection";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: { absolute: "Reviews | Joyce Cleaning, Marysville WA" },
  description:
    "See what Snohomish County homeowners say about Joyce Cleaning — reliable, detailed house, deep, and move-out cleaning across Marysville, Everett & beyond.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Reviews", href: "/reviews" }]} />
      <h1 className="text-center font-heading text-4xl font-bold text-charcoal">
        What Our Clients Say
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r) => (
          <ReviewCard key={r.name + r.city} {...r} />
        ))}
      </div>

      <div className="mt-16">
        <CTASection
          heading="Ready to Join Our Happy Clients?"
          body="Request a free estimate and hear back within 24 hours."
        />
      </div>
    </div>
  );
}
