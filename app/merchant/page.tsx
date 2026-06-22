import MerchantNavbar from "@/components/merchant/NavBar";
import MerchantHero from "@/components/merchant/Hero";
import MerchantFeatureSection from "@/components/merchant/FeatureSection";
import MerchantUseCase from "@/components/merchant/UseCase";
import MerchantCTA from "@/components/merchant/CTA";
import MerchantFooter from "@/components/merchant/Footer";

export default function MerchantPage() {
  return (
    <main className="bg-white text-slate-900">
      <MerchantNavbar />

      <MerchantHero />

       <MerchantFeatureSection
        eyebrow="Smart Payment links"
        title="Shareable links for any sale"
        description="Create single-use or reusable links for products, carts or invoices-across web, chat, or in person sales."
        buttonText="Get Started"
       /> 

      <MerchantFeatureSection
        reverse
        eyebrow="Multi-Merchant Cart"
        title="One cart Multiple vendors one payment"
        description="Let buyers shop from multiple merchants in a single checkout UniTap splits and reconciles payments automatically."
        buttonText="Get started"
      />

      <MerchantFeatureSection
        eyebrow="Universal wallet"
        title="All payment types. One smooth experience"
        description="Accept cards, transfers, and digital wallets in a unified checkout optimized for how buyerswants to pay"
        buttonText="Get started"
      /> 

      <MerchantFeatureSection
        reverse
        eyebrow="Omnichannel Checkout"
        title="Web. WhatsApp. PoS. Even offline."
        description="Run a consistent checkout experience accross mobile apps. Social chat, Pos terminas, and offline sync environments"
        buttonText="Get started"
      /> 

      <MerchantUseCase />

      <MerchantCTA />

      <MerchantFooter />
    </main>
  );
}