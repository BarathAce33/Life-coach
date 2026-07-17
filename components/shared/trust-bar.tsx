"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const stats = [
    { value: "1,200+", label: "Coaching Hours" },
    { value: "98%", label: "Client Alignment Rate" },
    { value: "200+", label: "Executives Mentored" },
    { value: "8+", label: "Years Experience" },
  ];

  const logos = ["Forbes", "Inc.", "Fast Company", "Bloomberg"];

  return (
    <section ref={ref} className="py-14 md:py-16 border-y border-grey-subtle bg-white/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-lighter to-transparent opacity-30" />
      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12"
        >
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <span className="font-heading font-bold text-3xl md:text-4xl text-charcoal tabular-nums">
                  {s.value}
                </span>
                <p className="text-caption font-semibold uppercase tracking-wider text-muted mt-1.5">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-6 md:gap-10 flex-wrap justify-center"
          >
            <span className="text-caption font-bold uppercase tracking-widest text-muted">
              Featured in
            </span>
            {logos.map((name) => (
              <span
                key={name}
                className="text-sm md:text-base font-bold tracking-tight text-charcoal/25 grayscale transition-all duration-500 hover:grayscale-0 hover:text-charcoal/60 cursor-default"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
