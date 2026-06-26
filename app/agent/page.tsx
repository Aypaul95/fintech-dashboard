import AgentNavbar from "@/components/agent/Navbar";
import AgentHero from "@/components/agent/Hero";
import AgentFeatureSection from "@/components/agent/FeatureSection";
import AgentUseCase from "@/components/agent/UseCase";
import AgentCTA from "@/components/agent/CTA";
import AgentFooter from "@/components/agent/Footer";

export default function AgentPage() {
  return (
    <main className="bg-white text-slate-900">
      <AgentNavbar />

      <AgentHero />


      <AgentFeatureSection
        eyebrow="Featuring"
        title="GPS-Based territory assignment"
        description="Assign agents to specific zones or routes with built-in GPS tracking monitor movements, reduce overlap, and ensure complete territory coverage ."
        buttonText="Assign Territory"
       /> 

      <AgentFeatureSection
        reverse
        eyebrow="Featuring"
        title="Mobile dashboards for field teams "
        description="Give agents access to collections, disbursements, deposits customer details, etc right from their phones. While you stay updated even they are on the move."
        buttonText="Launch Dashboard"
      />

      <AgentFeatureSection
        eyebrow="Featuring"
        title="Detailed order reconciliation"
        description="Merchant gets a full breakdown of every order collected in the field, including items sold, quantities, values and customer details. No guesswork, no gaps"
        buttonText="View Logs"
      />

      <AgentFeatureSection
        reverse
        eyebrow="Featuring"
        title="Wallet & bank settlements by merchant"
        description="Choose where payments land. Wheather funds go to agents wallet or directly to merchant accounts, settlements are flexible and built around your flow"
        buttonText="Set Up Payouts"
      />

      <AgentUseCase />

      <AgentCTA />

      <AgentFooter />
    </main>
  );
}