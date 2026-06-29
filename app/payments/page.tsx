import PaymentsNavbar from "@/components/payments/Navbar";
import PaymentsHero from "@/components/payments/Hero";
import PaymentsFeatureSection from "@/components/payments/FeatureSection";
import PaymentsUseCase from "@/components/payments/UseCase";
import PaymentsCTA from "@/components/payments/CTA";
import PaymentsFooter from "@/components/payments/Footer";

export default function PaymentsPage() {
  return (
    <main className="bg-white text-slate-900">
      <PaymentsNavbar />

      <PaymentsHero />



      <PaymentsFeatureSection
        reverse
        eyebrow="Featuring"
        title="Multi channel payment acceptance"
        description="Allow users to pay how they prefer via codes, payment links, POS terminals, bank transfers or mobile wallets. One gateway, multiple channels, endless possibilities ."
        buttonText="Accept Payment"
       /> 

      <PaymentsFeatureSection
        eyebrow="Featuring"
        title="Built in offline support"
        description="No internet? No wahala. CareLite handles payments in low or no connectivity zones, then syncs everything once connection returns."
        buttonText="Offline mode"
      />

      <PaymentsUseCase />

      <PaymentsCTA />

      <PaymentsFooter />
    </main>
  );
}