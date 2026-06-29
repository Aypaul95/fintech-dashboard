const features = [
  {
    title: "Invoice-linked virtual account matching",
    desc: "Assign unique virtual accounts per invoice for auto reconciliation.",
  },
  {
    title: "ERP integration & auto-posting",
    desc: "Sync payments directly into ERP systems automatically.",
  },
  {
    title: "Real-time business intelligence dashboards",
    desc: "Visualize cashflow and performance instantly.",
  },
];

export default function Features() {
  return (
    <section className="bg-blue-50 px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border bg-blue-100 p-6 shadow-sm transition hover:-translate-y-1"
          >
            <h3 className="text-sm font-bold">{f.title}</h3>
            <p className="mt-2 text-xs text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}