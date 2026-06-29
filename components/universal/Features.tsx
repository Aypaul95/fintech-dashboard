const features = [
  {
    title: "Top up once, pay everwhere",
    description:
      "Use one wallet to pay accross all platforms and vendors, no app switching, no hassle.",
    icon: "📲",
    bgColor: "bg-red-100",
  },
  {
    title: "Accept payments No app barriers",
    description:
      "Merchants get paid via QR payment link or POS NO apps required, just what works.",
    icon: "📊",
    bgColor: "bg-blue-100",
  },
  {
    title: "Earn loyalty instantly",
    description:
      "Cashback and loyalty are auto-applied per purchase.",
    icon: "🔳",
    bgColor: "bg-green-100",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {features.map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl border p-8 text-center transition hover:-translate-y-1 hover:shadow-xl ${item.bgColor}`}
          >
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-xl bg-blue-100 text-2xl">
              {item.icon}
            </div>

            <h3 className="mb-3 font-bold">{item.title}</h3>

            <p className="text-sm text-gray-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}