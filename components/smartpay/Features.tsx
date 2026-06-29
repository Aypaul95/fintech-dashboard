const features = [
  {
    icon: "🔗",
    title: "Add Context to Every Payment",
    description:
      "Embed metadata that ties every agent transaction to your local template.",
       bgColor: "bg-red-100",
  },
  {
    icon: "📱",
    title: "Checkout Starts with a Single Scan",
    description:
      "Auto-trigger checkout pages from a single, weightless scan.",
       bgColor: "bg-blue-100",
  },
  {
    icon: "⚡",
    title: "Track Every Payment and Reconcile in Real Time",
    description:
      "See every payment, who paid, and what auto-matches.",
       bgColor: "bg-green-100",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-50 py-16 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold">
          Smart QR payments built for any scenario
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className= {`rounded-xl border p-6 ${feature.bgColor}`}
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