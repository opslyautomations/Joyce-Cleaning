import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import GHLForm from "@/components/GHLForm";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import ServiceAreasGrid from "@/components/ServiceAreasGrid";
import ReviewCard from "@/components/ReviewCard";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/business";
import { reviews } from "@/lib/reviews";
import { localBusinessJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: { absolute: "House Cleaning in Marysville, WA | Joyce Cleaning" },
  description:
    "Trusted house, deep, move-out & commercial cleaning in Marysville, WA and Snohomish County. Licensed, insured, background-checked. Get a free estimate today.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd({ path: "/" })} />

      <section className="relative isolate overflow-hidden">
        <Image
          src="/pexels-artbovich-6957083.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          quality={90}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              Your Home Deserves Professional Cleaning You Can Trust
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/90">
              Trusted by homeowners across Marysville, WA and surrounding Snohomish County
              communities. Meticulous cleaning, reliable teams, zero headaches.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-sage px-8 py-3.5 text-center text-sm font-semibold text-charcoal transition hover:brightness-95"
              >
                Get Free Estimate
              </Link>
              <a
                href={`tel:${business.phoneRaw}`}
                className="rounded-full border border-white/40 px-8 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Call {business.phone}
              </a>
            </div>
          </div>
          <div>
            <GHLForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <TrustBar />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-bold text-charcoal">
          Cleaning Solutions That Fit Your Life
        </h2>
        <div className="mt-10">
          <ServicesGrid />
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-charcoal">
            Why Joyce Cleaning
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Licensed & Insured",
              "Background-Checked Teams",
              "Eco-Friendly Products",
              "Satisfaction Guaranteed",
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <p className="font-heading text-base font-semibold text-charcoal">{item}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate">
            <span className="font-semibold text-charcoal">100% Satisfaction Rate</span> — across
            every job we&apos;ve completed. If we ever miss something, we come back and re-clean it
            free.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-bold text-charcoal">
          Proudly Serving Snohomish County
        </h2>
        <div className="mt-10">
          <ServiceAreasGrid />
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-charcoal">
            What Our Clients Say
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <ReviewCard key={r.name + r.city} {...r} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/reviews"
              className="text-sm font-semibold text-charcoal underline decoration-sage decoration-2 underline-offset-4 hover:text-slate"
            >
              Read All Reviews
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-sage px-6 py-8 text-center sm:px-12">
          <p className="font-heading text-xl font-bold text-charcoal">
            New clients get a complimentary deep-clean upgrade on their first visit.
          </p>
          <Link
            href="/specials"
            className="mt-4 inline-block text-sm font-semibold text-charcoal underline decoration-charcoal/40 decoration-2 underline-offset-4"
          >
            See Current Specials
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <CTASection
          heading="Ready for a Cleaner, Healthier Home?"
          body="Request a free estimate and hear back within 24 hours."
        />
      </section>
    </>
  );
}
