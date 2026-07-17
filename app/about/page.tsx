import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";
import { CredentialsSection } from "@/components/about/credentials-section";
import { PhilosophySection } from "@/components/about/philosophy-section";
import { CTABanner } from "@/components/shared/cta-banner";

export const metadata: Metadata = {
  title: "About Thesapriyan — Private Executive Mentorship",
  description:
    "Learn about Thesapriyan — a decade of research, hundreds of executive transformations, and the Alignment Framework.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <CredentialsSection />
      <PhilosophySection />
      <CTABanner
        title="Ready to work together?"
        description="Book a complimentary discovery session to explore alignment and see if this is the right fit for you."
        href="/discover"
        label="Book Free Discovery Call"
        variant="gold"
      />
    </>
  );
}
