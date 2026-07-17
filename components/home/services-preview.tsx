"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, Users, Briefcase, GraduationCap, Zap, Target, Layout, Gem, Compass, Rocket } from "lucide-react";
import { pathways } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={22} />,
  briefcase: <Briefcase size={22} />,
  "graduation-cap": <GraduationCap size={22} />,
  zap: <Zap size={22} />,
  target: <Target size={22} />,
  layout: <Layout size={22} />,
  gem: <Gem size={22} />,
  compass: <Compass size={22} />,
  rocket: <Rocket size={22} />,
};

const tabs = [
  { key: "professionals", label: "For Professionals" },
  { key: "entrepreneurs", label: "For Entrepreneurs" },
  { key: "students", label: "For Students" },
];

function BentoCard({
  card,
  index,
}: {
  card: { title: string; description: string; features: string[]; size: string; icon: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative bg-white rounded-3xl border border-grey-subtle p-8 md:p-10 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover flex flex-col justify-between",
        card.size === "full" && "lg:col-span-2"
      )}
    >
      <div>
        <div className="w-11 h-11 rounded-2xl bg-soft-grey flex items-center justify-center mb-6 text-charcoal group-hover:bg-gold-lighter group-hover:text-gold transition-all duration-500">
          {iconMap[card.icon]}
        </div>
        <h3 className="font-heading font-semibold text-heading-md text-charcoal mb-3">
          {card.title}
        </h3>
        <p className="text-body-sm text-muted leading-relaxed mb-6 max-w-[500px]">
          {card.description}
        </p>
        <ul className="space-y-2.5 mb-8">
          {card.features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-body-sm font-medium text-charcoal/80">
              <span className="w-5 h-5 rounded-full bg-gold-lighter flex items-center justify-center shrink-0">
                <Check size={10} className="text-gold" />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <Link
        href="/book"
        className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal transition-colors duration-300 group/link"
      >
        Book This Pathway
        <ArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1" />
      </Link>
    </motion.div>
  );
}

export function ServicesPreview() {
  const [active, setActive] = useState("professionals");

  return (
    <section className="relative section-padding bg-white/50 overflow-hidden">
      <div className="container-page">
        <div className="max-w-[650px] mb-12 lg:mb-16">
          <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
            Coaching Services
          </span>
          <h2 className="font-heading font-semibold text-heading-xl text-charcoal">
            Designed for your
            <br />
            current stage of growth.
          </h2>
        </div>

        <div className="flex gap-1 mb-10 p-1 bg-charcoal/5 rounded-2xl w-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                active === t.key
                  ? "bg-white text-charcoal shadow-sm"
                  : "text-muted hover:text-charcoal"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid md:grid-cols-2 gap-5"
          >
            {pathways[active].map((card, i) => (
              <BentoCard key={card.title} card={card} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal px-6 py-3.5 rounded-full border border-grey-subtle hover:border-charcoal/30 transition-all duration-300 group"
          >
            View All Services & Pricing
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
