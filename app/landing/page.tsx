import LandingNavbar from "@/components/landing/Navbar";
import LandingHero from "@/components/landing/Hero";
import LandingFeatures from "@/components/landing/Features";
import LandingFeatureSection from "@/components/landing/FeatureSection";
import LandingBuilt from "@/components/landing/Built";
import LandingOperators from "@/components/landing/Operators";
import LandingCTA from "@/components/landing/CTA";
import LandingFooter from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="bg-white text-slate-900">
      <LandingNavbar />

      <LandingHero />

      <LandingFeatures />


      <LandingFeatureSection
        reverse
        eyebrow="Smart Checkout"
        title="Check out that works like you do"
        description="Built with logic based routing, embedded flows, fee handling, commissions, and more. It is designed to simplify merchant experiences ."
        buttonText="Try Checkout"
       /> 

      <LandingFeatureSection
        eyebrow="Offline Stack"
        title="Stay connected even without internet"
        description=" AirVend lets merchants and agents accept, sync, and reconcile payments offline so business doesn't stop when the internet does. Seamless offline-first infrastructure for markets where connectivity can't be counted on"
        buttonText="Try Checkout"
      />

      <LandingFeatureSection
        reverse
        eyebrow="ReconcileX"
        title="Reconciliation that handles itself"
        description="No more spreadsheets or second guessing. ReconcileX automatically matches payments to the right invoices, orders, or account across bank transfers, wallets, and offline channels"
        buttonText="View ReconcileX"
      />

      <LandingFeatureSection
        eyebrow="Embedded Finance"
        title="Smart payouts, built into your flow"
        description="Move money exactly how your business needs with programmable, rules-based payouts that eliminate manual work and power new financial experiences"
        buttonText="Explore BankBox"
      />

    <LandingBuilt />

    <LandingOperators />

      <LandingCTA />

      <LandingFooter />
    </main>
  );
}