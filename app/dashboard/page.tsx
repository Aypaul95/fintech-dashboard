import DashboardNavbar from "@/components/dashboard/Navbar";
import DashboardHero from "@/components/dashboard/Hero";
import DashboardFeatureSection from "@/components/dashboard/FeatureSection";
import DashboardUseCase from "@/components/dashboard/UseCase";
import DashboardCTA from "@/components/dashboard/CTA";
import DashboardFooter from "@/components/dashboard/Footer";

export default function InvoicePage() {
  return (
    <main className="bg-white text-slate-900">
      <DashboardNavbar />

      <DashboardHero />


      <DashboardFeatureSection
        eyebrow="Featuring"
        title="Know your numbers no Banking & Finance degree needed"
        description="Track, revenue, expense, profit and cashflow in a clean mobile-friendly dashboard. No educational qualifications needed."
        buttonText="View KPIs"
       /> 

      <DashboardFeatureSection
        reverse
        eyebrow="Featuring"
        title="Reports made for everyday people not just accountants"
        description="Pie charts, trend lines, bar graphs automatically created to support smarter decisions and better presentations."
        buttonText="See Reports"
      />

      <DashboardFeatureSection
        eyebrow="Featuring"
        title="Voice-Enabled & Multilanguage"
        description="Team members can get updates or summaries in local languages even through WhatsApp voice commands"
        buttonText="Learn More"
      />

       <DashboardFeatureSection
        reverse
        eyebrow="Featuring"
        title="Tap-to-export reports for taxes and audits"
        description="One-tap download of audit friendly summaries built for cooperatives. NGOs and growing teams."
        buttonText="Export files"
      />

      <DashboardUseCase />

      <DashboardCTA />

      <DashboardFooter />
    </main>
  );
}