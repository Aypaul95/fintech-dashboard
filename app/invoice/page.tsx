import InvoiceNavbar from "@/components/invoice/NavBar";
import InvoiceHero from "@/components/invoice/Hero";
import InvoiceFeatureSection from "@/components/invoice/FeatureSection";
import InvoiceUseCase from "@/components/invoice/UseCase";
import InvoiceCTA from "@/components/invoice/CTA";
import InvoiceFooter from "@/components/invoice/Footer";

export default function InvoicePage() {
  return (
    <main className="bg-white text-slate-900">
      <InvoiceNavbar />

      <InvoiceHero />


      <InvoiceFeatureSection
        eyebrow="Featuring"
        title="Instant invoice creation"
        description="Easily create professional invoices from your phone or laptop and share via WhatsApp, email or link."
        buttonText="Create Invoice"
       /> 

      <InvoiceFeatureSection
        reverse
        eyebrow="Featuring"
        title="Each invoice gets its own account"
        description="Assign a unique virtual account to every invoice so payments land exactly where they should."
        buttonText="Link Account"
      />

      <InvoiceFeatureSection
        eyebrow="Featuring"
        title="Real time payment notifications"
        description="Stay informed! Get notified instantly when a client pays, and watch your invoices update to PAID immediately."
        buttonText="Get Alerts"
      />

      <InvoiceUseCase />

      <InvoiceCTA />

      <InvoiceFooter />
    </main>
  );
}