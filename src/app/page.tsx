import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ProductShowcase from "@/components/ProductShowcase";
import HowItWorks from "@/components/HowItWorks";
import TrustMetrics from "@/components/TrustMetrics";
import PricingSection from "@/components/PricingSection";
import DiscoveryCTA from "@/components/DiscoveryCTA";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <ProblemSection />
      <ProductShowcase />
      <HowItWorks />
      <TrustMetrics />
      <PricingSection />
      <DiscoveryCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}
