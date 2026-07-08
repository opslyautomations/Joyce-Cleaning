export type FAQ = { q: string; a: string };

export type Section = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: Section[];
  chooseRight: string[];
  serviceAreaLine?: string;
  faqs: FAQ[];
  cta: string;
};

export type AreaFAQ = FAQ;

export type Area = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  localLead: string;
  localAngle: string;
  serviceFraming: { slug: string; framing: string }[];
  coverage: string;
  review: { stars: number; name: string; city: string; quote: string };
  faqs: AreaFAQ[];
  localResources: { label: string; href: string }[];
  nearby: { city: string; slug: string }[];
  cta: string;
};

export type Review = {
  name: string;
  city: string;
  quote: string;
  stars: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  category: string;
  relatedServiceSlugs: string[];
  relatedAreaSlugs: string[];
};
