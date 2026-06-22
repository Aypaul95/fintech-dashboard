import Navbar from "@/components/home/Navbar";
import HomeHero from "@/components/home/Hero";
import HomeFeatures from "@/components/home/Features";
import HomeUseCase from "@/components/home/UseCase";
import HomeCTA from "@/components/home/CTA";
import HomeFooter from "@/components/home/Footer";

export default function HomePage() {
  return (
    <main className="bg-white text-slate-900">
      <Navbar />
      <HomeHero />
      <HomeFeatures />
      <HomeUseCase />
      <HomeCTA />
      <HomeFooter />
    </main>
  );
}