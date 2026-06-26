export default function DiscoveryUseCase() {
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
                            <b>Emeka</b> a phone accessories vendor at Onitsha Main Market:
                        </p>

                        <ul className="space-y-3">
                            <li className="text-xs px-2 rounded-md">
                                Register on CrediFind
                            </li>

                            <li className="text-xs px-2 rounded-md">
                                Links his POS QR, CartLink profile, and FieldSync ledger
                            </li>
                        </ul>

                        <div className="inline-block bg-green-50 px-4 py-1 text-xs font-bold mt-8">
                            <p className="text-gray-600 mb-6">
                            Customers scanning his checkout QR can view:
                        </p>

                        <ul className="space-y-3">
                            <li className="text-xs p-2 rounded-md">
                                800+ transactions reconciled
                            </li>

                            <li className="text-xs p-2 rounded-md">
                                Top buyer feedback, fast delivery
                            </li>

                            <li className="text-xs p-2 rounded-md">
                                96% transaction match rate
                            </li>

                            <li className="text-xs py-2 rounded-md">
                                Emeka's weekly sales rise 25% due to increase in trust from buyers who previously hesitated
                            </li>
                        </ul>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}