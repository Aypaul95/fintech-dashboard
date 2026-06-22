import BankNavbar from "@/components/bank/NavBar";
import BankHero from "@/components/bank/Hero";
// import SmartPayFeatures from "@/components/smartpay/Features";
import BankFeatureSection from "@/components/bank/FeatureSection";
import BankUseCase from "@/components/bank/UseCase";
import BankCTA from "@/components/bank/CTA";
import BankFooter from "@/components/bank/Footer";

export default function SmartPayPage() {
  return (
    <main className="bg-white text-slate-900">
      <BankNavbar />

      <BankHero />

      <BankFeatureSection
        eyebrow="Virtual accounts"
        title="Virtual accounts at scale"
        description="Instantly generate unique Nuban accounts mapped to each user, invoice, or transaction at scale."
        buttonText="Issue account"
       /> 

      <BankFeatureSection
        reverse
        eyebrow="Wallet system"
        title="Custom wallets & internal transfer"
        description="Create smart wallets with internal transfer rules, role based access, and full transaction traceability."
        buttonText="Set-up wallet"
      />

      <BankFeatureSection
        eyebrow="Payout"
        title="Payout automation"
        description="Automate disbursements to banks or wallets using schedules thresholds, or custom triggers."
        buttonText="Automate payout"
      />

      <BankUseCase />

      <BankCTA /> 

      <BankFooter />
    </main>
  );
}