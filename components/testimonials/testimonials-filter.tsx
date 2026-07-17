"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionTag } from "@/components/shared/section-tag";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All" },
  { key: "professionals", label: "Professionals" },
  { key: "entrepreneurs", label: "Entrepreneurs" },
  { key: "students", label: "Students" },
];

export function TestimonialsPageContent() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? testimonials
      : testimonials.filter((t) => t.category === active);

  return (
    <section className="pt-48 pb-20">
      <div className="container-page">
        <div className="max-w-[600px] mb-16">
          <SectionTag>Testimonials</SectionTag>
          <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
            Real transformations.
            <br />
            Real people.
          </h1>
          <p className="text-base leading-relaxed text-muted">
            These are the actual outcomes of the Alignment System —
            measured, verified, and deeply human.
          </p>
        </div>

        <div className="flex gap-3 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300",
                active === f.key
                  ? "bg-charcoal text-cream border-charcoal"
                  : "bg-white border-grey-subtle text-muted hover:border-charcoal hover:text-charcoal"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="bg-white rounded-2xl border border-grey-subtle p-8 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-hover"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full bg-gold-light flex items-center justify-center font-bold text-sm text-gold">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-charcoal">{t.name}</h4>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
                <span className="inline-block bg-gold-light text-charcoal px-2.5 py-1 rounded-lg font-bold text-[10px] mb-4">
                  {t.metric}
                </span>
                <p className="text-sm leading-relaxed text-charcoal/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
