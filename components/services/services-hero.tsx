"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/shared/section-tag";

export function ServicesHero() {
  return (
    <section className="pt-48 pb-20">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionTag>Services</SectionTag>
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
              Designed for your
              <br />
              stage of growth.
            </h1>
            <p className="text-base leading-relaxed text-muted max-w-[520px]">
              Three distinct tracks, each engineered for a specific developmental
              context. One unifying philosophy: your success should not cost you
              your sanity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="rounded-2xl overflow-hidden aspect-square shadow-card border border-white/80 bg-gold-light flex items-center justify-center"
          >
            <span className="font-heading font-bold text-6xl text-gold">S</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
