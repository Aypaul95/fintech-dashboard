export default function UseCase() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Use Case
      </p>

      <span className="mb-10 inline-block rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
        Real-Life Scenario
      </span>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="rounded-xl border bg-slate-50 p-5">
            <b>Ngozi</b> a yam seller in a village outside <b>Kaduna</b> accepts payment using basic Android phone with <span className =
            "text-blue-600">Airvend</span> Installed. A customer arrives with no cash. Ngozi generates a <span className ="text-blue-600">QR</span>  or <span className ="text-blue-600">Bluetooth</span> pairing signal. 
            The customer's phone sends a token offline via Bluetooth. The payment is confirmed instantly on <b>Ngozi's</b> phone
          </div>

          <div className="rounded-xl border bg-slate-50 p-5">
            Ahmed a dispatch rider in Ibadan collets #1,500 for a delivered bag of rice. 
            He receives it using his <span className ="text-blue-600">AirVend</span>. app in offline mode paired with the merchant's
            phone. The payment is immediately marked as paid and reflects in <b>Ahmed's</b> Ledger Balance
          </div>
        </div>

        <div className="hidden justify-center lg:flex">
          <div className="h-[300px] w-[160px] rounded-[30px] bg-gradient-to-b from-blue-600 to-blue-900 shadow-2xl" />
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border bg-slate-50 p-5">
            Transactions sync later when internet becomes available.
          </div>

          <div className="rounded-xl border bg-slate-50 p-5">
            Collections are reconciled automatically.
          </div>
        </div>
      </div>
    </section>
  );
}