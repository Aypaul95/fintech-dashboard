export default function InvoiceUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">

        {/* Header */}
        <div className="text-xs text-gray-500 mb-4 font-semibold">
          Use Case
        </div>

        <span className="inline-block rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">
          Real Life Scenario
        </span>

        {/* Main layout */}
        <div className="mt-8 flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE */}
          <div className="flex-1">

            {/* Story */}
            <p className="text-gray-600 mb-6">
              <b>Raji</b>, CFO at MegaMart Nigeria, runs 70 grocery outlets. Each cashier uses a shared
              POS device Previously, they had
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-3 bg-white rounded-md">
                Zero visibility into who collected what
              </li>

              <li className="text-xs p-3 bg-white rounded-md">
                Reconciliation issues due to shift overlaps
              </li>

              <li className="text-xs p-3 bg-white rounded-md">
               Missing Funds or unresolved disputes
              </li>
            </ul>

            {/* DASHBOARD SECTION (NOW UNDER, NOT BESIDE) */}
            <div className="mt-10  bg-green-50 p-5 rounded-xl">
              <p className="text-gray-600 font-semibold mb-6">
              Now with <span className="text-xs text-blue-600">SafeHands</span>:
            </p>

              <ul className="space-y-3">
                <li className="text-xs p-3 rounded-md">
                  Each cashier gets a personal wallet
                </li>

                <li className="text-xs p-3 rounded-md">
                  Cash is Escrowed until the branch supervisor signs
                </li>

                <li className="text-xs p-3 rounded-md">
                  Daily logs show inflows by cashier device, time and shift
                </li>

                 <li className="text-xs p-3 rounded-md">
                  Frauds drops by 90%
                </li>

                 <li className="text-xs p-3 rounded-md">
                  End-of-day reports sync with MegaMart's ERP
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex-1">
            <div className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-blue-700" />
          </div>

        </div>
      </div>
    </section>
  );
}