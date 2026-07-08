import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "About Joyce Cleaning | Marysville, WA Cleaners" },
  description:
    "Joyce Cleaning is a family-owned cleaning company serving Marysville, WA and Snohomish County with trustworthy, reliable, detail-focused home & business cleaning.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
      <h1 className="font-heading text-4xl font-bold text-charcoal">Clean Spaces, Happy Clients</h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate">
        <p>
          At our company, we take pride in delivering trustworthy, professional, and reliable
          cleaning services for homes and businesses throughout Marysville, WA and the surrounding
          communities. Our mission is to create clean, comfortable, and healthy spaces for our
          clients while providing dependable service they can count on every time.
        </p>
        <p>
          We offer an extensive range of professional cleaning solutions designed to meet the
          unique needs of homeowners, property managers, and business owners. Our services include
          deep cleaning, Airbnb and short-term rental cleaning, move-in and move-out cleaning, as
          well as additional specialized cleaning options tailored to your specific requirements.
        </p>
        <p>
          Whether you need a one-time service or ongoing cleaning, our experienced team is
          committed to delivering high-quality results with careful attention to detail.
        </p>
      </div>

      <div className="mt-10 rounded-2xl bg-offwhite p-8">
        <h2 className="font-heading text-xl font-bold text-charcoal">Our Commitment</h2>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            "Licensed & insured",
            "Background-checked teams",
            "Eco-friendly products",
            "Satisfaction guarantee",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-medium text-charcoal">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-sage px-8 py-3 text-sm font-semibold text-charcoal transition hover:brightness-95"
        >
          Get Free Estimate
        </Link>
      </div>

      <div className="mt-16">
        <CTASection
          heading="Let's Get Your Space Clean"
          body="Request a free estimate and hear back within 24 hours."
        />
      </div>
    </div>
  );
}
