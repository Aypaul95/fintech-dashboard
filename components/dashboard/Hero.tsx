export default function InvoiceHero() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            ClariFi: Real-time <br/> financial clarity for <br/> everyday business <br/> decisions
          </h1>

          <p className="mt-5 text-gray-600 max-w-lg">
            Plug-and-play dashboard that speaks your language litrally. ClariFi <br/> turns messy
            transaction data into clear insights, real-time alerts and <br/> audit ready reports. No
            coding. No spreadsheets. Just clarity
          </p>

          <button className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold">
            Get started
          </button>
        </div>

        <div className="flex-1">
          <div className="h-[300px] rounded-2xl bg-gradient-to-br from-orange-100 to-yellow-200" />
        </div>
      </div>
    </section>
  );
}