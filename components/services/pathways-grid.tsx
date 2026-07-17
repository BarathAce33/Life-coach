"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, Users, Briefcase, GraduationCap, Zap, Target, Layout, Gem, Compass, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pathways } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={24} />,
  briefcase: <Briefcase size={24} />,
  "graduation-cap": <GraduationCap size={24} />,
  zap: <Zap size={24} />,
  target: <Target size={24} />,
  layout: <Layout size={24} />,
  gem: <Gem size={24} />,
  compass: <Compass size={24} />,
  rocket: <Rocket size={24} />,
};

const tabs = [
  { key: "professionals", label: "For Professionals" },
  { key: "entrepreneurs", label: "For Entrepreneurs" },
  { key: "students", label: "For Students" },
];

export function PathwaysGrid() {
  const [active, setActive] = useState("professionals");

  return (
    <section className="section-padding">
      <div className="container-page">
        <div className="flex gap-4 mb-12 border-b border-grey-subtle pb-4 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={cn(
                "font-body font-semibold text-base text-muted px-4 py-2 transition-all duration-300 relative",
                active === t.key && "text-charcoal"
              )}
            >
              {t.label}
              {active === t.key && (
                <motion.div
                  layoutId="services-indicator"
                  className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-charcoal"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6"
          >
            {pathways[active].map((card) => (
              <Card
                key={card.title}
                className={cn(
                  "p-10 flex flex-col justify-between",
                  card.size === "full" && "lg:col-span-2"
                )}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-soft-grey flex items-center justify-center mb-8 text-charcoal">
                    {iconMap[card.icon]}
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-charcoal mb-4">{card.title}</h3>
                  <p className="text-base leading-relaxed text-muted mb-6 max-w-[500px]">{card.description}</p>
                  <ul className="space-y-3 mb-8">
                    {card.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium">
                        <Check size={16} className="text-gold flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/book">
                  <Button variant="secondary" size="sm">
                    Book Session
                    <ArrowRight size={14} />
                  </Button>
                </Link>
              </Card>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
