import VisibilityNavbar from "@/components/visibility/NavBar";
import VisibilityHero from "@/components/visibility/Hero";
import VisibilityFeatures from "@/components/visibility/Features";
import VisibilityFeatureSection from "@/components/visibility/FeatureSection";
import VisibilityUseCase from "@/components/visibility/UseCase";
import VisibilityCTA from "@/components/visibility/CTA";
import VisibilityFooter from "@/components/visibility/Footer";

export default function SmartPayPage() {
  return (
    <main className="bg-white text-slate-900">
      <VisibilityNavbar />

      <VisibilityHero />

      <VisibilityFeatures />

      <VisibilityFeatureSection
        eyebrow="Featuring"
        title="Cashier Wallets"
        description="Assign individual wallets to staff devices or branches and track every inflow by source for complete accountability."
        buttonText="Create wallets"
       /> 

      <VisibilityFeatureSection
        reverse
        eyebrow="Featuring"
        title="Escrow Rules"
        description="Hold funds until approvals, conditions, or time-based rules are met built for control and compliance."
        buttonText="Configure Escrow"
      />

      <VisibilityFeatureSection
        eyebrow="Featuring"
        title="ERP Integration"
        description="Sync wallet and escrow data with your ERP for seamless reconciliation and audit-ready records"
        buttonText="Connect ERP"
      />

      <VisibilityUseCase />

      <VisibilityCTA />

      <VisibilityFooter />
    </main>
  );
}