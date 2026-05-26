import BeneficiosSection from "../components/landing/BeneficiosSection";
import CtaFinalSection from "../components/landing/CtaFinalSection";
import ComoFuncionaSection from "../components/landing/ComoFuncionaSection";
import DoresSection from "../components/landing/DoresSection";
import HeroSection from "../components/landing/HeroSection";
import LandingFooter from "../components/landing/LandingFooter";
import LandingHeader from "../components/landing/LandingHeader";
import OfertaSection from "../components/landing/OfertaSection";
import SolucaoSection from "../components/landing/SolucaoSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader />
      <HeroSection />
      <DoresSection />
      <SolucaoSection />
      <BeneficiosSection />
      <ComoFuncionaSection />
      <OfertaSection />
      <CtaFinalSection />
      <LandingFooter />
    </div>
  );
}
