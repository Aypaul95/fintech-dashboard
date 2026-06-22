export default function BankUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">

        <span className="rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">
          Use Case
        </span>

        <div className="mt-4 text-xs uppercase tracking-wide text-gray-500 font-semibold">
          Real Life Scenario
        </div>

        {/* MAIN LAYOUT */}
        <div className="mt-8 flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE (STACKED) */}
          <div className="flex-1 flex flex-col gap-10">

            {/* SECTION 1 */}
            <div>
              <p className="text-gray-600">
                <b>Sandra</b>, a buyer in Lagos visit an instagram page selling <br /> groceries. She selects items:
              </p>

              <ul className="mt-4 space-y-3">
                <li className="px-3 bg-white rounded-lg">
                  Rice from ObinnaRiceHub
                </li>

                <li className="px-3 bg-white rounded-lg">
                  Groundnut oil from MamaFatimaStores
                </li>

                <li className="px-3 bg-white rounded-lg">
                  Detergent from EkitiMart
                </li>
              </ul>
            </div>

            {/* SECTION 2 (MOVED UNDER ENABLE SECTION) */}
            <div className="bg-green-50">

              <ul className="mt-4 space-y-3">
                <li className="rounded-lg p-3">
                  Splits payments automatically per merchant
                </li>

                <li className="rounded-lg p-3">
                  Reconciles each order independently
                </li>

                <li className="rounded-lg p-3">
                  Generates receipts per vendor
                </li>

                <li className="rounded-lg p-3">
                  Sends confirmation to each seller's dashboard
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT SIDE (SINGLE SECTION) */}
          <div className="flex-1">
            <p className="text-gray-600 bg-green-50">
                Each merchant has P-UP merchant profile<br />linked to , 
                UniTap. Sandra adds all items to a <br /> single cart and checks out via her mobile <br /> wallet. Behind the scenes, the system
              </p>
            <div className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-blue-700 mt-12" />
          </div>

        </div>
      </div>
    </section>
  );
}