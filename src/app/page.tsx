import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PharmacyFirstSection } from "@/components/sections/PharmacyFirstSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyIClickSection } from "@/components/sections/WhyIClickSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <WhyIClickSection />
        <ServicesSection />
        <HowItWorksSection />
        <PharmacyFirstSection />
        <BlogSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
