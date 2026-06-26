import DiscoveryNavbar from "@/components/discovery/Navbar";
import DiscoveryHero from "@/components/discovery/Hero";
import DiscoveryFeatureSection from "@/components/discovery/FeatureSection";
import DiscoveryUseCase from "@/components/discovery/UseCase";
import DiscoveryCTA from "@/components/discovery/CTA";
import DiscoveryFooter from "@/components/discovery/Footer";

export default function WalletsPage() {
  return (
    <main className="bg-white text-slate-900">
      <DiscoveryNavbar />

      <DiscoveryHero />



      <DiscoveryFeatureSection
        eyebrow="Featuring"
        title="Get verified once Trusted everywhere"
        description="Merchants register once and get verified across platforms - no repeats, no confusion ."
        buttonText="Verify Now"
       /> 

      <DiscoveryFeatureSection
        reverse
        eyebrow="Featuring"
        title="Your storefront of trust"
        description="Each merchant gets a unique profile page showing order stats, ratings, badges and platform links."
        buttonText="View Profile"
      />

      <DiscoveryFeatureSection
        eyebrow="Featuring"
        title="Trust at the point of payment"
        description="SmartLinks, QR codes, and checkouts display merchant trust badges and scores - so buyers know who they're paying."
        buttonText="Share Trusted Link"
      />

      <DiscoveryFeatureSection
        reverse
        eyebrow="Featuring"
        title="Verified Badges"
        description=" Dynamic badges showcase real merchant stats like 1000+ Orders Reconciled or Verified by 3 platforms"
        buttonText="Monitor Agents"
      />

      <DiscoveryUseCase />

      <DiscoveryCTA />

      <DiscoveryFooter />
    </main>
  );
}