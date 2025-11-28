import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import ResumeScanner from "@/components/ResumeScanner";
import WhyChoose from "@/components/WhyChoose";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <Features />
      <UseCases />
      <ResumeScanner />
      <WhyChoose />
      <Pricing />
      <Testimonials />
      <TechStack />
      <Footer />
    </div>
  );
};

export default Index;
