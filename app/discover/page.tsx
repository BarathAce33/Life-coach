import type { Metadata } from "next";
import { DiscoveryFlow } from "@/components/shared/discovery-flow";

export const metadata: Metadata = {
  title: "Free Discovery Session — 15-Minute Clarity Call",
  description:
    "Claim your complimentary 15-minute clarity session with Thesapriyan. No commitment. No hard sell. Just a confidential conversation.",
};

export default function DiscoverPage() {
  return <DiscoveryFlow />;
}
