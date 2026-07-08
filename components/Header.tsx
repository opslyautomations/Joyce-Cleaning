"use client";

import Link from "next/link";
import { useState } from "react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-heading text-xl font-bold text-charcoal">
          Joyce Cleaning
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/" className="text-sm font-medium text-charcoal hover:text-slate">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-charcoal hover:text-slate">
            About
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-charcoal hover:text-slate">
              Services
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-charcoal/10 bg-white p-2 shadow-xl">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-charcoal hover:bg-offwhite"
                  >
                    {s.navLabel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-charcoal hover:text-slate">
              Service Areas
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {areasOpen && (
              <div className="absolute left-0 top-full grid w-72 grid-cols-2 gap-1 rounded-xl border border-charcoal/10 bg-white p-2 shadow-xl">
                {areas.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/areas/${a.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-charcoal hover:bg-offwhite"
                  >
                    {a.city}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/reviews" className="text-sm font-medium text-charcoal hover:text-slate">
            Reviews
          </Link>
          <Link href="/specials" className="text-sm font-medium text-charcoal hover:text-slate">
            Specials
          </Link>
          <Link href="/contact" className="text-sm font-medium text-charcoal hover:text-slate">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${business.phoneRaw}`}
            className="text-sm font-semibold text-charcoal hover:text-slate"
          >
            {business.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-95"
          >
            Get Free Estimate
          </Link>
        </div>

        <button
          className="flex h-12 w-12 items-center justify-center rounded-lg lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="#21262C"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-charcoal/10 bg-white px-4 py-4 lg:hidden">
          <Link href="/" className="block py-2 text-sm font-medium text-charcoal">
            Home
          </Link>
          <Link href="/about" className="block py-2 text-sm font-medium text-charcoal">
            About
          </Link>
          <p className="mt-2 px-0 py-1 text-xs font-semibold uppercase tracking-wide text-slate">
            Services
          </p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block py-1.5 pl-2 text-sm text-charcoal"
            >
              {s.navLabel}
            </Link>
          ))}
          <p className="mt-2 px-0 py-1 text-xs font-semibold uppercase tracking-wide text-slate">
            Service Areas
          </p>
          {areas.map((a) => (
            <Link
              key={a.slug}
              href={`/areas/${a.slug}`}
              className="block py-1.5 pl-2 text-sm text-charcoal"
            >
              {a.city}
            </Link>
          ))}
          <Link href="/reviews" className="block py-2 text-sm font-medium text-charcoal">
            Reviews
          </Link>
          <Link href="/specials" className="block py-2 text-sm font-medium text-charcoal">
            Specials
          </Link>
          <Link href="/contact" className="block py-2 text-sm font-medium text-charcoal">
            Contact
          </Link>
          <a
            href={`tel:${business.phoneRaw}`}
            className="mt-2 block py-2 text-sm font-semibold text-charcoal"
          >
            {business.phone}
          </a>
          <Link
            href="/contact"
            className="mt-2 block rounded-full bg-sage px-5 py-3 text-center text-sm font-semibold text-charcoal"
          >
            Get Free Estimate
          </Link>
        </nav>
      )}
    </header>
  );
}
