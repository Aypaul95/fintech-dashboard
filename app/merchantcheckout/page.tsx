import MerchantCheckoutNavbar from "@/components/merchantcheckout/Navbar";
import MerchantCheckoutHero from "@/components/merchantcheckout/Hero";
import MerchantCheckoutFeatureSection from "@/components/merchantcheckout/FeatureSection";
import MerchantCheckoutUseCase from "@/components/merchantcheckout/UseCase";
import MerchantCheckoutCTA from "@/components/merchantcheckout/CTA";
import MerchantCheckoutFooter from "@/components/merchantcheckout/Footer";

export default function InvoicePage() {
  return (
    <main className="bg-white text-slate-900">
      <MerchantCheckoutNavbar />

      <MerchantCheckoutHero />


      <MerchantCheckoutFeatureSection
        eyebrow="Featuring"
        title="Smartlink Checkout for group sales"
        description="Generate a sigle checkout link that combines multiple merchants. Products, and services making group selling fast and seamless ."
        buttonText="Create SmartLink"
       /> 

      <MerchantCheckoutFeatureSection
        reverse
        eyebrow="Featuring"
        title="Automated Payment splitting"
        description="Funds are instantly distributed to each seller's wallet or bank account- no manual work needed."
        buttonText="Split Payments"
      />

      <MerchantCheckoutFeatureSection
        eyebrow="Featuring"
        title="Order level reconciliation"
        description="Each merchant receives a detailed breakdown of items sold complete with quantity, value and buyer details for every order"
        buttonText="Track Orders"
      />

      <MerchantCheckoutUseCase />

      <MerchantCheckoutCTA />

      <MerchantCheckoutFooter />
    </main>
  );
}