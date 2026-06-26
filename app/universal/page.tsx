import UniversalNavbar from "@/components/universal/Navbar";
import UniversalHero from "@/components/universal/Hero";
import UniversalFeatures from "@/components/universal/Features";
import UniversalFeatureSection from "@/components/universal/FeatureSection";
import UniversalUseCase from "@/components/universal/UseCase";
import UniversalCTA from "@/components/universal/CTA";
import UniversalFooter from "@/components/universal/Footer";

export default function UniversalPage() {
  return (
    <main className="bg-white text-slate-900">
      <UniversalNavbar />

      <UniversalHero />

      <UniversalFeatures />


      <UniversalFeatureSection
        reverse
        eyebrow="Featuring"
        title="Cross-platform payment acceptance"
        description="Send or receive payments via QR codes payment link POS terminal or Bluetooth irrespective of which app the buyer uses ."
        buttonText="Accept anywhere"
       /> 

      <UniversalFeatureSection
        eyebrow="Featuring"
        title="One wallet for all your merchants"
        description="Buyers top up once and pay accross all participating merchants without wallets or apps."
        buttonText="Start using Unipouch"
      />


      <UniversalUseCase />

      <UniversalCTA />

      <UniversalFooter />
    </main>
  );
}