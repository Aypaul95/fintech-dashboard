export default function Hero() {
  return (
    <section>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 px-6 py-16 lg:flex-row lg:px-20">
        <div className="max-w-xl">
          <h1 className="mb-6 text-5xl font-extrabold leading-tight">
            No Airtime?
            <br />
            No Internet?
            <br />
            Still Paid
          </h1>

          <p className="mb-8 text-gray-600">
            AirVend empowers merchants and field agents to collect, sync,
            and reconcile payments completely offline.
          </p>

          <button className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700">
            Get Started
          </button>
        </div>

        <div className="relative">
          <div className="flex h-[320px] w-[360px] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-200 via-blue-300 to-blue-500">
            <span className="mb-4 text-xs text-white/70">
              Merchant Photo
            </span>
          </div>

          <div className="absolute left-[-20px] top-5 flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-xl">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-semibold">
              Offline Transaction
            </span>
          </div>

          <div className="absolute bottom-5 right-[-10px] rounded-lg bg-white p-3 shadow-xl">
            📶
          </div>
        </div>
      </div>
    </section>
  );
}