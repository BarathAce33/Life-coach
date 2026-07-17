"use client";

import Link from "next/link";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  { name: "Clarity Foundation", duration: "3 months · 12 sessions", desc: "For professionals and students seeking structured transformation with measurable outcomes.", featured: false },
  { name: "Executive Alignment", duration: "6 months · 24 sessions", desc: "Comprehensive developmental arc for leaders and founders undergoing major transitions.", featured: true, badge: "Most Popular" },
  { name: "Legacy Architecture", duration: "12 months · 48 sessions", desc: "Deep, ongoing partnership for sustained growth, legacy planning, and multi-dimensional prosperity.", featured: false },
];

export function PricingSection() {
  return (
    <RevealOnScroll>
      <section className="section-padding">
        <div className="container-page">
          <SectionHeading tag="Investment" title="Choose your engagement." center />
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={cn(
                  "p-10 flex flex-col gap-3 relative",
                  plan.featured && "border-gold shadow-[0_8px_30px_rgba(244,197,66,0.1)]"
                )}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-charcoal px-4 py-1 rounded-xl font-bold text-xs uppercase tracking-wider">
                    {plan.badge}
                  </span>
                )}
                <h3 className="font-heading text-xl font-semibold text-charcoal">{plan.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">{plan.duration}</p>
                <p className="text-sm leading-relaxed text-muted mb-4">{plan.desc}</p>
                <Link href="/book" className="mt-auto">
                  <Button variant={plan.featured ? "primary" : "secondary"} className="w-full justify-center">
                    Book Discovery Call
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted mt-8">
            All investment is discussed personally during your discovery session. No hidden fees. Cancel with 2-week notice.
          </p>
        </div>
      </section>
    </RevealOnScroll>
  );
}
