const features = [
  {
    icon: "🔗",
    title: "Cashier Wallets with Role-Based controls",
    description:
      "Track who's collecting money- by time shift, branch or device.",
  },
  {
    icon: "📱",
    title: "Programmable Escrow Logic",
    description:
      "hold funds until they're approved by managers or synced with erp systems..",
  },
  {
    icon: "⚡",
    title: "Automated End-of-Day Reconciliation ",
    description:
      "Generates shift based summaries and real-time cashflow logs-no spreadsheets needed.",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-50 py-16 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold">
          What SafeHands Enables
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border bg-white p-6"
            >
              <div className="mb-4 text-2xl">{feature.icon}</div>

              <h3 className="font-bold mb-2">{feature.title}</h3>

              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}