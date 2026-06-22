export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
          Streamline Payment <br />
          Matching with{" "}
          <span className="text-blue-600">ReconcileX</span>
        </h1>

        <p className="mt-4 max-w-md text-sm text-gray-600">
          ReconcileX automates payment matching to invoices, orders, and
          ledgers. Works online and offline seamlessly.
        </p>

        <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
          Get started
        </button>
      </div>

      {/* Mock UI */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-green-50 p-6 shadow-xl">
        <div className="rounded-xl bg-white p-4 shadow">
          <div className="mb-3 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-gray-300" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>

          <div className="flex h-24 items-end gap-2 rounded-lg bg-blue-50 p-2">
            {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
              <div
                key={i}
                className="w-4 bg-blue-600 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="mt-3 space-y-2">
            <div className="h-3 w-full rounded bg-gray-100" />
            <div className="h-3 w-2/3 rounded bg-gray-100" />
            <div className="h-3 w-full rounded bg-gray-100" />
          </div>
        </div>
      </div>
    </section>
  );
}