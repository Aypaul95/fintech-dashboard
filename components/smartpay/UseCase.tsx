export default function SmartPayUseCase() {
  return (
    <section className="px-5 md:px-10 pb-16">
      <div className="max-w-6xl mx-auto rounded-2xl bg-slate-50 p-10">
        <div className="px-4 py-1 text-xs font-bold text-black-600">
          New Here
        </div>

        <span className="inline-block bg-blue-600 mt-4 text-xs uppercase tracking-wide text-white">
          Real Life Scenario
        </span>

        <div className="mt-8 flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <p className="text-gray-600 mb-12">
              Goke, a transport park manager in ilorin, prints dynamic QR codes for each <br/> route and bus. 
              Riders scan the QR on arrival, select their seat, pay using <br/> their wallet, and receive a ticket via SMS.
            </p>

            <ul className="space-y-3 bg-green-50">
              <li className="rounded-lg p-3">
                Goke sees, in real time: Route, vehicle, <br/> collector, amount
              </li>

              <li className="rounded-lg p-3">
                  Reconciliation is automated
              </li>

              <li className="rounded-lg p-3">
                No more cash leakage or lost tickets
              </li>

              <li className="rounded-lg p-3">
                He even knows which driver's route earned <br/> #18,000 by 2:30PM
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