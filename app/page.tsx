import { HeroSection } from "@/components/home/hero-section";
import { TrustBar } from "@/components/shared/trust-bar";
import { BenefitsSection } from "@/components/home/benefits-section";
import { JourneySection } from "@/components/home/journey-section";
import { AboutPreview } from "@/components/home/about-preview";
import { ServicesPreview } from "@/components/home/services-preview";
import { TestimonialsPreview } from "@/components/home/testimonials-preview";
import { FreeSessionCTA } from "@/components/home/free-session-cta";
import { FAQSection } from "@/components/home/faq-section";
import { ContactCTA } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <BenefitsSection />
      <JourneySection />
      <AboutPreview />
      <ServicesPreview />
      <TestimonialsPreview />
      <FreeSessionCTA />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
