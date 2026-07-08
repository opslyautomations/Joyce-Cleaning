import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import GHLForm from "@/components/GHLForm";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: { absolute: "Contact Joyce Cleaning | Free Estimate, Marysville WA" },
  description:
    "Get your free cleaning estimate from Joyce Cleaning in Marysville, WA. Call (425) 748-8019 or request a quote online — most homeowners booked within 24 hours.",
  alternates: { canonical: "/contact" },
};

const contactCards = [
  { label: "Phone", value: business.phone, href: `tel:${business.phoneRaw}` },
  { label: "Email", value: business.email, href: `mailto:${business.email}` },
  { label: "Location", value: business.location },
  { label: "Response Time", value: "Within 24 hours, guaranteed" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />
      <h1 className="text-center font-heading text-4xl font-bold text-charcoal">
        Get Your Free Estimate Today
      </h1>

      <div className="mt-10">
        <GHLForm />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {contactCards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-charcoal/10 bg-offwhite p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate">{c.label}</p>
            {c.href ? (
              <a href={c.href} className="mt-1 block text-base font-semibold text-charcoal hover:text-slate">
                {c.value}
              </a>
            ) : (
              <p className="mt-1 text-base font-semibold text-charcoal">{c.value}</p>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-slate">
        We&apos;re a service-area business — no storefront address, just reliable cleaning teams
        that come to you.
      </p>
    </div>
  );
}
