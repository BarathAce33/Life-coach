import type { Metadata } from "next";
import { TestimonialsPageContent } from "@/components/testimonials/testimonials-filter";
import { CTABanner } from "@/components/shared/cta-banner";

export const metadata: Metadata = {
  title: "Testimonials — Real Client Transformations",
  description:
    "Hear from executives, founders, and students who have transformed their lives through the Alignment System.",
};

export default function TestimonialsPage() {
  return (
    <>
      <TestimonialsPageContent />
      <CTABanner
        title="Ready to write your own story?"
        description="The only variable missing is your decision to begin."
        href="/discover"
        label="Start Your Transformation"
      />
    </>
  );
}
