import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import FAQ from "@/components/FAQ";
import GHLForm from "@/components/GHLForm";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { services, getServiceBySlug } from "@/lib/services";
import { serviceJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.metaDescription,
          path: `/services/${service.slug}`,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/#services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
      />

      <h1 className="font-heading text-4xl font-bold text-charcoal">{service.h1}</h1>
      <p className="mt-6 text-base leading-relaxed text-slate">
        <RichText text={service.intro} />
      </p>

      {service.sections.map((section, i) => (
        <div key={i} className="mt-10">
          {section.heading && (
            <h2 className="font-heading text-2xl font-bold text-charcoal">{section.heading}</h2>
          )}
          {section.paragraphs?.map((p, j) => (
            <p key={j} className="mt-3 text-base leading-relaxed text-slate">
              <RichText text={p} />
            </p>
          ))}
          {section.list && (
            <ul className="mt-4 space-y-2">
              {section.list.map((item, k) => (
                <li key={k} className="flex gap-3 text-base leading-relaxed text-slate">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {service.chooseRight.length > 0 && (
        <div className="mt-10 rounded-2xl bg-offwhite p-6">
          <h2 className="font-heading text-xl font-bold text-charcoal">Choose the Right Service</h2>
          <ul className="mt-4 space-y-3">
            {service.chooseRight.map((item, i) => (
              <li key={i} className="text-base leading-relaxed text-slate">
                <RichText text={item} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {service.serviceAreaLine && (
        <p className="mt-8 text-base text-slate">
          <RichText text={service.serviceAreaLine} />
        </p>
      )}

      <div className="mt-14">
        <FAQ items={service.faqs} />
      </div>

      <div className="mt-14 rounded-2xl bg-white">
        <GHLForm id={service.slug} />
      </div>

      <div className="mt-14">
        <CTASection heading="Ready to Get Started?" body={service.cta} />
      </div>

      <div className="mt-16">
        <h2 className="font-heading text-2xl font-bold text-charcoal">Our Services</h2>
        <div className="mt-6">
          <ServicesGrid currentSlug={service.slug} />
        </div>
      </div>
    </div>
  );
}
