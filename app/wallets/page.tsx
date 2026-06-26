import WalletsNavbar from "@/components/wallets/Navbar";
import WalletsHero from "@/components/wallets/Hero";
import WalletsFeatureSection from "@/components/wallets/FeatureSection";
import WalletsUseCase from "@/components/wallets/UseCase";
import WalletsCTA from "@/components/wallets/CTA";
import WalletsFooter from "@/components/wallets/Footer";

export default function WalletsPage() {
  return (
    <main className="bg-white text-slate-900">
      <WalletsNavbar />

      <WalletsHero />


      <WalletsFeatureSection
        eyebrow="Featuring"
        title="Multi-purpose sub-wallets"
        description="Create wallets by member, product fund type, or business goal each with its own rules and visibility ."
        buttonText="Create Sub-Wallets"
       /> 

      <WalletsFeatureSection
        reverse
        eyebrow="Featuring"
        title="Automated money movement"
        description="Schedule or trigger internal transfers based on conditions like, commissions, repayments or contributions."
        buttonText="Set Rules"
      />

      <WalletsFeatureSection
        eyebrow="Featuring"
        title="Traceable ledger with smart metadata"
        description="Track every money movement with details on who made the transaction, why, and when. Every credit and debit is logged with metadata"
        buttonText="View Ledger"
      />

      <WalletsUseCase />

      <WalletsCTA />

      <WalletsFooter />
    </main>
  );
}