import type { Metadata } from "next";
import Link from "next/link";
import LeadConversion from "@/components/LeadConversion";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for requesting a free cleaning estimate from Joyce Cleaning.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <LeadConversion />
      <p className="text-sm font-semibold uppercase tracking-wider text-sage">Request Received</p>
      <h1 className="mt-4 font-heading text-4xl font-bold text-charcoal">Thank You!</h1>
      <p className="mt-4 text-base text-slate">
        We got your estimate request and will reach out within 24 hours. Need us sooner? Give us a
        call at {business.phone}.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <a
          href={`tel:${business.phoneRaw}`}
          className="rounded-full bg-sage px-8 py-3.5 text-sm font-semibold text-charcoal transition hover:brightness-95"
        >
          Call {business.phone}
        </a>
        <Link
          href="/"
          className="rounded-full border border-charcoal/20 px-8 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-offwhite"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}
