import { business, serviceAreaCities } from "./business";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: business.url,
    telephone: business.phoneRaw,
    email: business.email,
    areaServed: serviceAreaCities.map((city) => ({
      "@type": "City",
      name: `${city}, WA`,
    })),
    sameAs: [business.googleBusinessUrl, business.facebookUrl],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    url: business.url,
  };
}

export function localBusinessJsonLd(opts?: { areaServed?: string; path?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "HouseCleaningService",
    name: business.name,
    url: `${business.url}${opts?.path ?? ""}`,
    telephone: business.phoneRaw,
    email: business.email,
    areaServed: opts?.areaServed
      ? { "@type": "City", name: `${opts.areaServed}, WA` }
      : serviceAreaCities.map((city) => ({ "@type": "City", name: `${city}, WA` })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marysville",
      addressRegion: "WA",
      addressCountry: "US",
    },
    sameAs: [business.googleBusinessUrl, business.facebookUrl],
  };
}

export function serviceJsonLd(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: `${business.url}${opts.path}`,
    provider: {
      "@type": "LocalBusiness",
      name: business.name,
      telephone: business.phoneRaw,
      url: business.url,
    },
    areaServed: serviceAreaCities.map((city) => ({ "@type": "City", name: `${city}, WA` })),
  };
}

export function placeJsonLd(opts: { city: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${opts.city}, WA`,
    url: `${business.url}${opts.path}`,
  };
}

export function blogPostingJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: `${business.url}${opts.path}`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: {
      "@type": "Organization",
      name: business.name,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
      url: business.url,
    },
  };
}
