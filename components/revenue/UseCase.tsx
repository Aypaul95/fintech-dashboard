export default function RevenueUseCase() {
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
            <p className="text-gray-600 mb-8">
              <b>Mrs Ekene</b> a fruit vendor in Aba gets a QR sticker frim the LGA<br/> labelled Fruit
              Line Stall 24. Every morning she pays 200 levey <br/> via wallet or transfer to her wallet virtual account. The LGA receives
            </p>

             <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold">

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-2 rounded-md">
                The exact stall,ward,time and agent
              </li>

              <li className="text-xs p-2 rounded-md">
                An escrowed Payment report
              </li>

              <li className="text-xs p-2 rounded-md">
              Zero Paper. Zero guesswork
              </li>

               <li className="text-xs p-2 rounded-md">
               Reconciliation across 15 wards in real time
              </li>
            </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}