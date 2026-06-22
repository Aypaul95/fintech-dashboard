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
              <b>Tomi</b>, a graphic designer in Osogbo, used to send clients screenshots
              with her bank account number and hope they paid.
            </p>

            <p className="text-gray-600 font-semibold">
              Now with <span className="text-xs text-blue-600">InvoIQ</span>:
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-3 bg-white rounded-md">
                She sends a branded invoice via WhatsApp
              </li>

              <li className="text-xs p-3 bg-white rounded-md">
                Each invoice is tied to a P-UP virtual account
              </li>

              <li className="text-xs p-3 bg-white rounded-md">
                Payment automatically updates invoice status to PAID
              </li>
            </ul>

            {/* DASHBOARD SECTION (NOW UNDER, NOT BESIDE) */}
            <div className="mt-10">
              <p className="text-gray-600 font-semibold mb-4">
                Tomi opens her dashboard and sees:
              </p>

              <ul className="space-y-3">
                <li className="text-xs p-3 bg-white rounded-md">
                  3 open invoices
                </li>

                <li className="text-xs p-3 bg-white rounded-md">
                  ₦20,000 in receivables
                </li>

                <li className="text-xs p-3 bg-white rounded-md">
                  ₦200,000 collected this month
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