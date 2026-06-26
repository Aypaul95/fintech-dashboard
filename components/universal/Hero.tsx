export default function UniversalHero() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            One wallet. Any Vendor<br/> Every platform
          </h1>

          <p className="mt-5 text-gray-600 max-w-lg">
           With Unipouch, make secure payments across QR, POS, Cartlink or<br/>Bluetooth-
           enabled vendors. Merchant receive instant payouts <br/> buyers receive a comprehensive
           ledger, loyalty rewards, and a reliable transaction history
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