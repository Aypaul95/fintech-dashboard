import RevenueNavbar from "@/components/revenue/Navbar";
import RevenueHero from "@/components/revenue/Hero";
import RevenueFeatures from "@/components/revenue/Features";
import RevenueFeatureSection from "@/components/revenue/FeatureSection";
import RevenueUseCase from "@/components/revenue/UseCase";
import RevenueCTA from "@/components/revenue/CTA";
import RevenueFooter from "@/components/revenue/Footer";

export default function WalletsPage() {
  return (
    <main className="bg-white text-slate-900">
      <RevenueNavbar />

      <RevenueHero />

      <RevenueFeatures />


      <RevenueFeatureSection
        reverse
        eyebrow="Featuring"
        title="Virtual accounts for each payer"
        description="Assign unique, traceable accounts or QR codes to stalls, buses, shops or co-ops linked by ward, agent or tax type ."
        buttonText="Assign Accounts"
       /> 

      <RevenueFeatureSection
        eyebrow="Featuring"
        title="QR & wallet-based payments"
        description="Accept payments via mobile wallet,bank transfer or QR scan- even with no internet. Syncs automatically when back online."
        buttonText="Accept Payments"
      />

      <RevenueFeatureSection
        reverse
        eyebrow="Featuring"
        title="Field agent monitoring"
        description="Track agent collection in real-time by location, role and cashflow. Trigger wallet top-ups, reviews or audits instantly"
        buttonText="Monitor Agents"
      />

      <RevenueUseCase />

      <RevenueCTA />

      <RevenueFooter />
    </main>
  );
}