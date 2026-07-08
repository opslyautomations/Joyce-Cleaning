const stats = [
  { value: "5.0 ★", label: "Google Rating" },
  { value: "200+", label: "Customers Served" },
  { value: "100%", label: "Satisfaction Guarantee" },
  { value: "24hr", label: "Response Time" },
];

export default function TrustBar() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">{s.value}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate sm:text-sm">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
