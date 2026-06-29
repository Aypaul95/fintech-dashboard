export default function PaymentsUseCase() {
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
                            <b>AgroBid,</b> is an agricultural input marketplace that connects over<br /> 100,000 farmers
                            to verified suppliers, and he wants
                        </p>

                        <ul className="space-y-1 mb-12">
                            <li className="text-xs px-2 rounded-md">
                                Branded checkout pages for each seller
                            </li>

                            <li className="text-xs px-2 rounded-md">
                                Custom payout rules to different suppliers
                            </li>

                            <li className="text-xs px-2 rounded-md">
                                Hold  buyer funds in escrow wallets until delivery
                            </li>

                            <li className="text-xs px-2 rounded-md">
                                Issue digital receipts for every transaction
                            </li>
                        </ul>

                        <div className="inline-block bg-green-50 px-4 py-1 text-xs">
                           <b> With</b> <span className="inline-block px-1 text-xs font-bold text-blue-600"> GateLite,</span>
                             <b>AgroBid</b> is able to

                            <ul className="mt-2">
                                <li className="text-xs p-2 rounded-md">
                                   Accepts collections via SmartQR
                                </li>

                                <li className="text-xs p-2 rounded-md">
                                    Route his transactions through ReconcileX
                                </li>

                                <li className="text-xs p-2 rounded-md">
                                    Settle funds to merchant wallets after delivery
                                </li>

                                <li className="text-xs p-2 rounded-md">
                                    Gain real-time control, no reconciliation team needed
                                </li>
                            </ul>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}