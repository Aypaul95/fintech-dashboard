export default function ReconcileXUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">

        <div className="px-4 py-1 text-xs font-bold text-black-600 mb-6">
          Use Case
        </div>

        <span className="inline-block bg-blue-600 mt-4 text-xs uppercase tracking-wide text-white">
          Real-Life Scenario
        </span>

        {/* MAIN LAYOUT */}
        <div className="mt-8 flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE (STACKED) */}
          <div className="flex-1 flex flex-col gap-10">

            {/* SECTION 1 */}
            <div>
              <p className="text-gray-600">
                <b>Tunde</b>,owner of TundeTyres, a car parts distributor in Akure, <br /> uses Odoo ERP to track inventory
                and generate invoices
              </p>

              <ul className="space-y-3 mb-8">
                <li className="px-3 rounded-lg">
                  Send <b>invoices</b> via email or WhatsApp
                </li>

                <li className="px-3 rounded-lg">
                  Wait for customers to pay (often by generic transfer)
                </li>

                <li className="px-3 rounded-lg">
                  Manually open his bank app and reconcile payments daily
                </li>

                <li className="px-3 rounded-lg">
                  Match payments to invoices based on narration and <br/> guesswork
                </li>
              </ul>
            </div>

            {/* SECTION 2 (MOVED UNDER ENABLE SECTION) */}
            <div className="bg-green-50">
              <p className="text-ink-600 ">
                <b>Now with ReconcileX:</b>
              </p>

              <ul className="mt-4 space-y-3">
                <li className="rounded-lg p-3">
                  Tunde's Odoo dashboard updates the invoice <br/> status to "PAID"
                  instantly, no manual <br/>checking needed
                </li>

                <li className="rounded-lg p-3">
                  He also receives a daily summary report <br/> and cashflow chart
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT SIDE (SINGLE SECTION) */}
          <div className="flex-1 bg-green-50">
            <p className="text-gray-600">
              <b>Now with ReconcileX:</b>
              </p>

              <ul className="space-y-3 mb-8">
                <li className="px-3 rounded-lg">
                  Each invoice get a dedicated virtual <br/> account
                </li>

                <li className="px-3 rounded-lg">
                  When a payment comes in, the system <br/> auto-matches it to the invoice
                </li>
                </ul>

            <div className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-blue-700 mt-12" />
          </div>

        </div>
      </div>
    </section>
  );
}