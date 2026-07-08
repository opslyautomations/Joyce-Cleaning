import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import GHLForm from "@/components/GHLForm";
import ServicesGrid from "@/components/ServicesGrid";
import ReviewCard from "@/components/ReviewCard";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { areas, getAreaBySlug, regionalResource } from "@/lib/areas";
import { getServiceBySlug } from "@/lib/services";
import { localBusinessJsonLd, placeJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const area = getAreaBySlug(city);
  if (!area) return {};
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: { canonical: `/areas/${area.slug}` },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const area = getAreaBySlug(city);
  if (!area) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          localBusinessJsonLd({ areaServed: area.city, path: `/areas/${area.slug}` }),
          placeJsonLd({ city: area.city, path: `/areas/${area.slug}` }),
        ]}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/#areas" },
          { label: area.city, href: `/areas/${area.slug}` },
        ]}
      />

      <h1 className="font-heading text-4xl font-bold text-charcoal">{area.h1}</h1>
      <p className="mt-6 text-base leading-relaxed text-slate">{area.localLead}</p>
      <p className="mt-4 text-base leading-relaxed text-slate">{area.localAngle}</p>

      <div className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-charcoal">
          Services Available in {area.city}
        </h2>
        <ul className="mt-4 space-y-3">
          {area.serviceFraming.map((sf) => {
            const service = getServiceBySlug(sf.slug);
            if (!service) return null;
            return (
              <li key={sf.slug} className="text-base leading-relaxed text-slate">
                <Link
                  href={`/services/${sf.slug}`}
                  className="font-semibold text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
                >
                  {service.name}
                </Link>{" "}
                — {sf.framing}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-8 text-base font-medium text-charcoal">{area.coverage}</p>

      <div className="mt-10">
        <ReviewCard
          name={area.review.name}
          city={area.review.city}
          quote={area.review.quote}
          stars={area.review.stars}
        />
        <p className="mt-2 text-xs italic text-slate">
          Placeholder review — to be replaced with a verified Google Business Profile review before
          launch.
        </p>
      </div>

      <div className="mt-14">
        <FAQ items={area.faqs} heading={`${area.city} FAQ`} />
      </div>

      <div className="mt-10 rounded-2xl border border-charcoal/10 bg-offwhite p-6">
        <h2 className="font-heading text-lg font-bold text-charcoal">Local Resources</h2>
        <ul className="mt-3 space-y-1.5">
          {area.localResources.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
              >
                {r.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={regionalResource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
            >
              {regionalResource.label}
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-10">
        <h2 className="font-heading text-lg font-bold text-charcoal">Nearby Areas</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {area.nearby.map((n) => (
            <Link
              key={n.slug}
              href={`/areas/${n.slug}`}
              className="rounded-full border border-charcoal/15 px-4 py-2 text-sm font-medium text-charcoal hover:bg-offwhite"
            >
              {n.city}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-14 rounded-2xl bg-white">
        <GHLForm id={area.slug} />
      </div>

      <div className="mt-14">
        <CTASection heading={`Serving ${area.city}, WA`} body={area.cta} />
      </div>

      <div className="mt-16">
        <h2 className="font-heading text-2xl font-bold text-charcoal">Our Services</h2>
        <div className="mt-6">
          <ServicesGrid />
        </div>
      </div>
    </div>
  );
}
