const features = [
  {
    title: "Assign Every Payer a Unique ID",
    description:
      "Exchange tokens between phones with no SIM, no airtime and no Wi-Fi.",
    icon: "📲",
    bgColor: "bg-red-100",
  },
  {
    title: "Collect Taxes - With or Without Network",
    description:
      "Log sales, issue receipts and sync data when online.",
    icon: "📊",
    bgColor: "bg-blue-100",
  },
  {
    title: "Track Who Paid, When, Where",
    description:
      "Generate QR codes that adjust based on transaction state.",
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