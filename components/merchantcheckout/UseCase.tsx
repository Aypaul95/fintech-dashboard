export default function MerchantCheckoutUseCase() {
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
            <p className="text-gray-600">
              <b>Uju</b>, a food content creator post a receipe reel on instagram and tags:
            </p>

            <ul className="mt-1 mb-6">
              <li className="text-xs px-3 rounded-md">
                Anambra Rice Mart(rice vendor)
              </li>

              <li className="text-xs px-3 rounded-md">
                Ajoke Palm Oil
              </li>

              <li className="text-xs px-3 rounded-md">
                 Yinka Pepper Supplies
              </li>
            </ul>

             <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold">
            <p className="text-gray-600 font-semibold">
              Each Merchant is on <span className="inline-block text-xs font-bold text-blue-600">
          CartLink </span>. Uju generates a multi- <br/>merchant cart link with preset SKUs. Her fans click, add<br/> all items 
          and checkout once.
            </p>

            <ul className="mt-4 space-y-3">
              <li className="text-xs p-3 rounded-md">
                Payment is automatiically split
              </li>

              <li className="text-xs p-3 rounded-md">
                Each vendor receives the exact line items ordered
              </li>

              <li className="text-xs p-3 rounded-md">
                Reconciliation is instant
              </li>

              <li className="text-xs p-3 rounded-md">
                Uju receives commission via tagged affiliate tracking
              </li>
            </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}