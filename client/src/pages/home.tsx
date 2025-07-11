import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Features from "@/components/features";
import BrandsSection from "@/components/brands-section";
import InventorySection from "@/components/inventory-section";
import ServicesSection from "@/components/services-section";
import FinancingSection from "@/components/financing-section";
import AboutSection from "@/components/about-section";
import Testimonials from "@/components/testimonials";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    document.title = "NJ Golf Carts - New Jersey's Premier Golf Cart Dealership | New & Used Golf Carts";
  }, []);

  return (
    <div>
      <Navigation />
      <Hero />
      <Features />
      <BrandsSection />
      <InventorySection />
      <ServicesSection />
      <FinancingSection />
      <AboutSection />
      <Testimonials />
      <ContactSection />
      <Footer />
    </div>
  );
}
