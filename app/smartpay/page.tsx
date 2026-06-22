import SmartPayNavbar from "@/components/smartpay/Navbar";
import SmartPayHero from "@/components/smartpay/Hero";
import SmartPayFeatures from "@/components/smartpay/Features";
import SmartPayFeatureSection from "@/components/smartpay/FeatureSection";
import SmartPayUseCase from "@/components/smartpay/UseCase";
import SmartPayCTA from "@/components/smartpay/CTA";
import SmartPayFooter from "@/components/smartpay/Footer";

export default function SmartPayPage() {
  return (
    <main className="bg-white text-slate-900">
      <SmartPayNavbar />

      <SmartPayHero />

      <SmartPayFeatures />

      <SmartPayFeatureSection
        eyebrow="Featuring"
        title="Smart QR Generator"
        description="Generate branded and enriched QR codes for any profile, product, or payment flow."
        buttonText="Generate QR"
       /> 

      <SmartPayFeatureSection
        reverse
        eyebrow="Featuring"
        title="Dynamic Checkout Builder"
        description="Configure checkout flows with embedded pre-filling, pricing adjustment, and input QR parameters automatically."
        buttonText="Build Checkout"
      />

      <SmartPayFeatureSection
        eyebrow="Featuring"
        title="Auto Reconciliation"
        description="Match every QR scan to sales, books, or customer instantly with no manual work."
        buttonText="Enable Matching"
      />

      <SmartPayUseCase />

      <SmartPayCTA />

      <SmartPayFooter />
    </main>
  );
}