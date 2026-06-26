export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-20">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white">
                🌐
              </div>

              <span className="font-extrabold text-blue-600">
                P-UP
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              P-UP Financial Innovation Services
            </p>

             <p className="text-sm text-gray-600">
              Powered by P-UP Microfinance 
              <br />
              Bank Fully Regulated by CBN
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Use Cases</h4>

            <ul className="space-y-2 text-sm text-gray-600">
              <li>ReconcileX</li>
              <li>Offline Stack</li>
              <li>Smart Checkout</li>
              <li>Embedded Finance</li>
              <li>Wallets & Escrow</li>
              <li>QR & Tap-to-Pay</li>
              <li>Smart Invoicing</li>
              <li>BI Dashboards</li>
              <li>Multi-Merchant Checkout</li>
              <li>AgentIQ</li>
              <li>Merchant Wallets</li>
              <li>Revenue Assurance</li>
              <li>Merchant Discovery</li>
              <li>Universal Wallets</li>
              <li>Payment Gateway Kit</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Company</h4>

            <ul className="space-y-2 text-sm text-gray-600">
              <li>About Us</li>
              <li>Pricing</li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4 font-bold">Get in touch</h5>
            <p className="text-sm text-gray-600 mb-3">
              7 Ibiyinka Olorunbe Close Victoria Island Lagos
            </p>
            <button className="w-full rounded-lg border px-4 py-3">
              Contact Sales
            </button>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-sm text-gray-500">
          © 2026 P-UP. All rights reserved.
        </div>
      </div>
    </footer>
  );
}