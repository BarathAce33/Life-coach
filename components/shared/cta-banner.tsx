"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "./reveal-on-scroll";

interface Props {
  title: string;
  description: string;
  href: string;
  label: string;
  variant?: "primary" | "gold";
}

export function CTABanner({ title, description, href, label, variant = "primary" }: Props) {
  return (
    <RevealOnScroll>
      <section className="section-padding">
        <div className="container-page text-center">
          <h2 className="font-heading font-semibold text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] text-charcoal mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-muted max-w-[480px] mx-auto mb-8 leading-relaxed">
              {description}
            </p>
          )}
          <Link href={href}>
            <Button variant={variant === "gold" ? "gold" : "primary"} size="lg">
              {label}
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}
