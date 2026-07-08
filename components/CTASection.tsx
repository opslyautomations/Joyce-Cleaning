import Link from "next/link";
import { business } from "@/lib/business";

export default function CTASection({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  return (
    <section className="rounded-2xl bg-charcoal px-6 py-14 text-center sm:px-12">
      <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">{heading}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-offwhite/80 sm:text-base">
        {body}
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact"
          className="w-full rounded-full bg-sage px-8 py-3.5 text-sm font-semibold text-charcoal transition hover:brightness-95 sm:w-auto"
        >
          Get Free Estimate
        </Link>
        <a
          href={`tel:${business.phoneRaw}`}
          className="w-full rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
        >
          Call {business.phone}
        </a>
      </div>
    </section>
  );
}
