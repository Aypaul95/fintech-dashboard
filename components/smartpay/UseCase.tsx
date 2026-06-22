export default function SmartPayUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">
        <span className="rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">
          New Here
        </span>

        <div className="mt-4 text-xs uppercase tracking-wide text-gray-500 font-semibold">
          Real Life Scenario
        </div>

        <div className="mt-8 flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <p className="text-gray-600">
              QRs are assigned per item, per profile, per device. Generate QR
              codes for each item in your store and track every scan.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="rounded-lg border-l-4 border-green-500 bg-green-50 p-3">
                Notify the right team member on each sale
              </li>

              <li className="rounded-lg border-l-4 border-green-500 bg-green-50 p-3">
                No more selling mistakes or lost claims
              </li>

              <li className="rounded-lg border-l-4 border-green-500 bg-green-50 p-3">
                Generate sales reports and commissions automatically
              </li>
            </ul>
          </div>

          <div className="flex-1">
            <div className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-blue-700" />
          </div>
        </div>
      </div>
    </section>
  );
}