export default function BankUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">

        <span className="rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">
          New Here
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
                <b>EasyBid</b>, a transport fleet management platform, serves <br /> 20,000 drivers. They want to:
              </p>

              <ul className="mt-4 space-y-3">
                <li className="px-3 bg-white rounded-lg">
                  Assign each driver a virtual account for fare collection
                </li>

                <li className="px-3 bg-white rounded-lg">
                  Hold balances in internal wallets
                </li>

                <li className="px-3 bg-white rounded-lg">
                  Automate daily payouts to drivers' bank accounts
                </li>

                <li className="px-3 bg-white rounded-lg">
                  Enable the platform to charge commissions automatically before payouts
                </li>
              </ul>
            </div>

            {/* SECTION 2 (MOVED UNDER ENABLE SECTION) */}
            <div className="bg-green-50">
              <p className="text-gray-600 ">
                Each driver now has:
              </p>

              <ul className="mt-4 space-y-3">
                <li className="rounded-lg p-3">
                  A wallet
                </li>

                <li className="rounded-lg p-3">
                  A programmable payout rule
                </li>

                <li className="rounded-lg p-3">
                  A unique NUBAN virtual account
                </li>

                <li className="rounded-lg p-3">
                  Visibility into transactions, balances and scheduled transfers
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT SIDE (SINGLE SECTION) */}
          <div className="flex-1">
            <p className="text-gray-600 bg-red-50">
                Instead of appying for a license or <br />building banking rails, 
                EasyBid integrates <br /> with BankBox's API and goes 
                live in a week
              </p>
            <div className="h-[280px] rounded-2xl bg-gradient-to-br from-slate-800 to-blue-700 mt-12" />
          </div>

        </div>
      </div>
    </section>
  );
}