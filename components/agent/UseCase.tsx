export default function AgentUseCase() {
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
            <p className="text-gray-600 mb-12">
              <b>Chinedu</b>, a sales manager for AgroLink Fertilizers, uses <span className="inline-block text-xs font-bold text-blue-600">
                AgentIq</span> to <br/> monitor 120 <b>field agents across Nigeria</b>
            </p>

             <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold">
            <p className="text-gray-600 font-semibold">
              He Sees
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-3 rounded-md">
                Which agents visited farmers in Nassarawa today
              </li>

              <li className="text-xs p-3 rounded-md">
                How much each agent collected via POS
              </li>

              <li className="text-xs p-3 rounded-md">
                Settlement status for each collections
              </li>

              <li className="text-xs p-3 rounded-md">
                How many refunds were issued in Enugu
              </li>

              <li className="text-xs p-3 rounded-md">
                Which agents are outperforming
              </li>
            </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}