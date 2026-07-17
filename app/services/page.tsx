import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/services-hero";
import { PathwaysGrid } from "@/components/services/pathways-grid";
import { MethodologySection } from "@/components/services/methodology-section";
import { PricingSection } from "@/components/services/pricing-section";

export const metadata: Metadata = {
  title: "Services — Executive Mentorship Programs",
  description:
    "Three distinct tracks engineered for professionals, entrepreneurs, and students. Each pathway is tailored to your specific developmental context.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <PathwaysGrid />
      <MethodologySection />
      <PricingSection />
    </>
  );
}
