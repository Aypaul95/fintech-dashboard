export default function UseCase() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-xs uppercase tracking-widest text-gray-500">
        Use case
      </p>

      <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
        Real-life scenario
      </span>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-xl border bg-gray-50 p-5 text-sm">
            <strong>1.</strong> Manual invoice reconciliation process
          </div>

          <div className="rounded-xl border bg-gray-50 p-5 text-sm">
            <strong>2.</strong> With ReconcileX → automated matching
          </div>
        </div>

        <div className="hidden md:block rounded-2xl bg-blue-100 p-10 shadow-lg" />
      </div>
    </section>
  );
}