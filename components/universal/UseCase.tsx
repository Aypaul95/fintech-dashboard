export default function UniversalUseCase() {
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
                            <b>Kunle</b> a buyer, shops at a Food and Fashion Fair:
                        </p>

                        <ul className="">
                            <li className="text-xs px-2 rounded-md">
                                Buyers suya from vendor A using QR
                            </li>

                            <li className="text-xs px-2 rounded-md">
                                Links his POS QR, CartLink profile, and FieldSync ledger
                            </li>
                        </ul>

                        <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold mt-8">

                        <ul className="space-y-3">
                            <li className="text-xs p-2 rounded-md">
                                Buyers skincare from an Instagram merchant using CartLink
                            </li>

                            <li className="text-xs p-2 rounded-md">
                                Sends #5,000 to a co-op for weekly contribution
                            </li>

                            <li className="text-xs p-2 rounded-md">
                                Gets cashback of 150, a loyalty badge, and receipts for all
                            </li>

                            <li className="text-xs py-2 rounded-md">
                               Unipouch lets Zahara live fully cashless- without <br/> needing a dozen apps or bank logins
                            </li>
                        </ul>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}