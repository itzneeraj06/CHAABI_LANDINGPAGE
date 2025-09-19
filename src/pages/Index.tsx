import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import PricingPlans from "@/components/PricingPlans";
import LeadForm from "@/components/LeadForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { useRef } from "react";

const Index = () => {
  const formRef = useRef<HTMLDivElement | null>(null);
  const scrollToForm = () => {
    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="mb-6">
          <a href="#" className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity">
            Chaabi
          </a>
        </div>

        <HeroSection onGetInTouchClick={scrollToForm} />
        <HowItWorks />
        <Features />
        <PricingPlans />
        <div ref={formRef}>
          <LeadForm />
        </div>
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
