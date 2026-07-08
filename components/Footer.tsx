import Link from "next/link";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";

export default function Footer() {
  return (
    <footer className="bg-charcoal-deep text-offwhite">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-heading text-xl font-bold text-white">Joyce Cleaning</p>
            <p className="mt-3 text-sm leading-relaxed text-offwhite/80">{business.tagline}</p>
            <div className="mt-4 space-y-1 text-sm text-offwhite/80">
              <p>
                <a href={`tel:${business.phoneRaw}`} className="hover:text-sage">
                  {business.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${business.email}`} className="hover:text-sage">
                  {business.email}
                </a>
              </p>
              <p>{business.location}</p>
            </div>
            <a
              href={business.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joyce Cleaning on Facebook"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-sage hover:text-charcoal"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.23 10.44 22v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22C18.34 21.23 22 17.08 22 12.06z" />
              </svg>
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sage">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-offwhite/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-sage">
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sage">
              Service Areas
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-offwhite/80">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="hover:text-sage">
                    {a.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sage">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-offwhite/80">
              <li>
                <Link href="/" className="hover:text-sage">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sage">
                  About
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-sage">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/specials" className="hover:text-sage">
                  Specials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sage">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-sage">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-offwhite/60">
          <p>© 2026 Joyce Cleaning. All rights reserved.</p>
          <p className="mt-1">Serving Marysville, WA & surrounding areas.</p>
        </div>
      </div>
    </footer>
  );
}
