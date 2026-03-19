import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AuthorityVideoSection from "@/components/AuthorityVideoSection";
import WhatIsSection from "@/components/WhatIsSection";
import BenefitsSection from "@/components/BenefitsSection";
import WellbeingSection from "@/components/WellbeingSection";
import DoctorSection from "@/components/DoctorSection";
import SafetySection from "@/components/SafetySection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <div id="procedimento">
        <AuthorityVideoSection />
        <WhatIsSection />
      </div>
      <div id="beneficios">
        <BenefitsSection />
      </div>
      <WellbeingSection />
      <div id="medica">
        <DoctorSection />
      </div>
      <SafetySection />
      <div id="faq">
        <FAQSection />
      </div>
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
