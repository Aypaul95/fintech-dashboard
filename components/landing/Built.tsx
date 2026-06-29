const items = [
    {
        title: "Offline QR ---> Bluetooth sync",
        description:
            "Empower agents and merchants to process payments on the go. Use QR codes and Bluetooth sync to confirm and share transactions .",
        icon: "📲",
        bgColor: "bg-red-100",
    },
    {
        title: "Field agent --> Merchant Wallet + ReconcileX",
        description:
            "Allows Field agents to collect and sync payments directly to wallets, even without connectivity. Transactions are confirmed on the spot using secure QR links.",
        icon: "📊",
        bgColor: "bg-blue-100",
    },
    {
        title: "Sync & Reconcile Engine",
        description:
            "Once back online, all offline transactions are automatically synced, matched and reconciled with your ledgers, no manual steps needed.",
        icon: "🔳",
        bgColor: "bg-green-100",
    },
];

export default function Built() {
    return (
        <section className="bg-slate-50 py-20  px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">
                Built for the real world. Ready for any <br /> condition
            </h2>
            <p className=" mb-6 max-w-xl mx-auto text-gray-600">
                From smart checkout to embedded banking and offline sync <br /> every layer is built,
                to perform even in low-connectivity, high-<br /> traffic,or remote environments
            </p>
            <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
                {items.map((item) => (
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