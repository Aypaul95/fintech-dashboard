import Navbar from "@/components/reconcilex/Navbar";
import Hero from "@/components/reconcilex/Hero";
import Features from "@/components/reconcilex/Features";
import UseCase from "@/components/reconcilex/UseCase";
import CTA from "@/components/reconcilex/CTA";
import Footer from "@/components/reconcilex/Footer";

export default function ReconcileXPage() {
  return (
    <main className="bg-white text-slate-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <UseCase />
      <CTA />
      <Footer />
    </main>
  );
}