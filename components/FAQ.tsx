"use client";

import { useState } from "react";
import RichText from "./RichText";
import { FAQ as FAQType } from "@/lib/types";

export default function FAQ({ items, heading = "Frequently Asked Questions" }: { items: FAQType[]; heading?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">{heading}</h2>
      <div className="mt-6 divide-y divide-charcoal/10 rounded-2xl border border-charcoal/10 bg-white">
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={i}>
              <button
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
              >
                <span className="text-sm font-semibold text-charcoal sm:text-base">{item.q}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className={`shrink-0 transition-transform ${open ? "rotate-45" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M8 1v14M1 8h14" stroke="#21262C" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>
              {open && (
                <div className="px-5 pb-5 text-sm leading-relaxed text-slate">
                  <RichText text={item.a} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
