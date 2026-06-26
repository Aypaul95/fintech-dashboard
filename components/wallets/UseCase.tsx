export default function WalletsUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">

        {/* Header */}
        <div className="text-xs text-gray-500 mb-4 font-semibold mb-8">
          Use Case
        </div>

        <span className="inline-block bg-blue-600 px-4 py-1 text-xs font-bold text-white">
          Real Life Scenario
        </span>

        {/* Main layout */}
        <div className="mt-8 flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE */}
          <div className="flex-1">

            {/* Story */}
            <p className="text-gray-600">
              <b>Unity</b> Women's Coop has 300 members. Each has
            </p>

            <ul className="space-y-3 mb-12">
              <li className="text-xs px-3 rounded-md">
                A personal wallet(for savings)
              </li>

              <li className="text-xs px-3 rounded-md">
                A loan wallet(for disbursement tracking)
              </li>

              <li className="text-xs px-3 rounded-md">
                A welfare wallet (for death benefit contributios)
              </li>
            </ul>

             <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold">
            <p className="text-gray-600 font-semibold">
              <span className="inline-block text-xs font-bold text-blue-600">
               ValutIQ</span> allows the coop to
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-2 rounded-md">
                Automate deductions from savings - loan repayment
              </li>

              <li className="text-xs p-2 rounded-md">
                Show separate wallet balances with clear labels
              </li>

              <li className="text-xs p-2 rounded-md">
               Export ledgers for audit or grant reporting
              </li>

               <li className="text-xs p-2 rounded-md">
               Tag wallet activity by purpose, period and member ID
              </li>

               <li className="text-xs py-2 rounded-md">
               No accountants. No Excelsheets. 100% traceable money
              </li>
            </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}