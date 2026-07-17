"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { SectionTag } from "@/components/shared/section-tag";

export function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const words = [
    "True leadership does not demand you burn yourself down to secure performance. ",
    "It is built upon dynamic internal silence, flawless boundary alignment, ",
    "and structural confidence. Together we build frameworks that serve your entire lifepath.",
  ];

  return (
    <RevealOnScroll>
      <section className="section-padding bg-charcoal text-white">
        <div className="container-page">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">
            <div>
              <SectionTag className="text-gold">Core Belief</SectionTag>
              <h2 className="font-heading font-semibold text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] text-white mb-8">
                The philosophy behind every session.
              </h2>
              <p
                ref={ref}
                className="font-heading text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.3] font-normal"
              >
                {words.map((segment, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0.25 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0.25 }}
                    transition={{ duration: 0.8, delay: i * 0.3 }}
                    className="text-white"
                  >
                    {segment}
                  </motion.span>
                ))}
              </p>
            </div>
            <div className="bg-charcoal-light rounded-2xl border border-white/10 p-10 shadow-dark">
              <p className="text-lg italic leading-relaxed text-white/90 mb-6">
                &ldquo;Thesapriyan shifted my approach from raw, exhausting hustle to an
                elegant, highly-aligned output. My business doubled, but my mental
                peace tripled.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center font-bold text-sm text-charcoal">
                  MV
                </div>
                <div>
                  <h4 className="font-semibold text-white">Marcus Vance</h4>
                  <p className="text-xs text-white/50">Founder, Hyperion Systems</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
