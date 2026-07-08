import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-heading text-6xl font-bold text-sage">404</p>
      <h1 className="mt-4 font-heading text-3xl font-bold text-charcoal">Page Not Found</h1>
      <p className="mt-4 text-base text-slate">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
        back to a clean home.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-sage px-8 py-3.5 text-sm font-semibold text-charcoal transition hover:brightness-95"
        >
          Back to Homepage
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-charcoal/20 px-8 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-offwhite"
        >
          Get Free Estimate
        </Link>
      </div>
    </div>
  );
}
