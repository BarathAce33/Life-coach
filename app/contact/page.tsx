import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/contact-hero";

export const metadata: Metadata = {
  title: "Contact — Get in Touch",
  description:
    "Reach out to Thesapriyan. Whether you have a question or want to explore if this is the right fit — responses within 24 hours.",
};

export default function ContactPage() {
  return <ContactHero />;
}
