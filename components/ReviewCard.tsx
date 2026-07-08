export default function ReviewCard({
  name,
  city,
  quote,
  stars,
}: {
  name: string;
  city: string;
  quote: string;
  stars: number;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm">
      <div className="flex gap-0.5 text-sage" aria-label={`${stars} out of 5 stars`}>
        {Array.from({ length: stars }).map((_, i) => (
          <svg key={i} width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5l2.6 5.6 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L1.4 7.8l6-.7L10 1.5z" />
          </svg>
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal">&ldquo;{quote}&rdquo;</p>
      <p className="mt-4 text-sm font-semibold text-charcoal">
        {name}, <span className="font-normal text-slate">{city}</span>
      </p>
    </div>
  );
}
