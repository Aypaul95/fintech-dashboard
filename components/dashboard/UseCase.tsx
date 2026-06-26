export default function DashboardUseCase() {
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
              <b>Unity Women's Cooperative</b>, a thrift savings group in Ilorin manages #15m/ <br/>month
              in savings and load repayments. Prior to ClariFi
            </p>

            <ul className="mt-4 space-y-3 mb-6">
              <li className="text-xs p-3 rounded-md">
                They Used Excel and handwritten ledgers
              </li>

              <li className="text-xs p-3 rounded-md">
                Reporting was done quarterly, manually
              </li>

              <li className="text-xs p-3 rounded-md">
                Fraud and omission were common
              </li>
            </ul>

             <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold">
            <p className="text-gray-600 font-semibold">
              Now
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-3 rounded-md">
                Every collection, loan disbursement and <br/> repayment shows on their dashboard
              </li>

              <li className="text-xs p-3 rounded-md">
                The treasurer gets SMS alerts if cash <br/>falls below safety thereshold
              </li>

              <li className="text-xs p-3 rounded-md">
                Monthly reports are auto-generated and <br/> submitted to the auditor
              </li>
            </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}