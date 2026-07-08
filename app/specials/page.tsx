import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: { absolute: "Cleaning Specials & Offers | Joyce Cleaning WA" },
  description:
    "Current Joyce Cleaning offers for Marysville & Snohomish County: new-client deep-clean upgrade, priority scheduling for recurring plans, and referral rewards.",
  alternates: { canonical: "/specials" },
};

const offers = [
  {
    title: "New Clients Only — Complimentary Deep Clean Upgrade",
    body: "Book your first standard cleaning and we'll upgrade it to a full deep clean at no extra charge.",
    cta: "Claim Your Deep Clean",
  },
  {
    title: "Weekly & Biweekly Plans — Priority Scheduling for Recurring Clients",
    body: "Lock in your preferred time slot; recurring clients get priority booking and guaranteed availability.",
    cta: "Set Up Your Schedule",
  },
  {
    title: "Share the Clean — Referral Reward Program",
    body: "Refer a friend or neighbor who books, and you'll both receive a complimentary add-on service on your next visit.",
    cta: "Learn More",
  },
];

export default function SpecialsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Specials", href: "/specials" }]} />
      <h1 className="text-center font-heading text-4xl font-bold text-charcoal">
        Current Specials
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base text-slate">
        More Value, Not More Discounts — here&apos;s how new and returning clients benefit.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {offers.map((o) => (
          <div
            key={o.title}
            className="flex flex-col rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm"
          >
            <h2 className="font-heading text-lg font-semibold text-charcoal">{o.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{o.body}</p>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-full bg-sage px-6 py-3 text-center text-sm font-semibold text-charcoal transition hover:brightness-95"
            >
              {o.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
