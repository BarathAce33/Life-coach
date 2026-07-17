"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/shared/section-tag";

export function AboutHero() {
  return (
    <section className="pt-48 pb-20">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionTag>About Thesapriyan</SectionTag>
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
              The Architect
              <br />
              Behind the Framework.
            </h1>
            <p className="text-base leading-relaxed text-muted max-w-[520px]">
              A decade of research, hundreds of executive transformations, and one
              unwavering belief: that peak performance and profound peace are not
              mutually exclusive.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="rounded-2xl overflow-hidden aspect-square shadow-card border border-white/80 bg-soft-grey flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-28 h-28 mx-auto rounded-full bg-gold-light flex items-center justify-center mb-4">
                <span className="font-heading font-bold text-4xl text-gold">S</span>
              </div>
              <p className="font-medium text-charcoal">Thesapriyan</p>
              <p className="text-sm text-muted">Executive Mentor</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
