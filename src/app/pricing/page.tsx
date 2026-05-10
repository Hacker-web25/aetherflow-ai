import Nav from "@/components/Nav";
import PricingSection from "@/components/PricingSection";
import DiscoveryCTA from "@/components/DiscoveryCTA";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — AetherFlow AI",
  description:
    "Startup-friendly pricing for enterprise-grade AI automation. No setup fees, no surprise invoices. Cancel anytime.",
};

export default function PricingPage() {
  return (
    <main style={{ background: "var(--bg)" }}>
      <Nav />
      <div style={{ paddingTop: "100px" }}>
        <PricingSection />
        <DiscoveryCTA />
      </div>
      <Footer />
    </main>
  );
}
