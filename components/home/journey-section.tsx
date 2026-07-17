"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journeySteps } from "@/lib/data";

function JourneyStepCard({
  step,
  index,
  isLast,
}: {
  step: { number: string; title: string; description: string };
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-6 md:gap-10 pb-12 last:pb-0 group"
    >
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gold-lighter flex items-center justify-center font-heading font-bold text-lg md:text-xl text-gold group-hover:bg-gold/20 transition-all duration-500 shrink-0">
          {step.number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-gold/30 to-transparent mt-3" />
        )}
      </div>
      <div className="pb-8 md:pb-4">
        <h3 className="font-heading font-semibold text-heading-md text-charcoal mb-3 group-hover:text-gold transition-colors duration-500">
          {step.title}
        </h3>
        <p className="text-body-sm text-muted leading-relaxed max-w-[480px]">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function JourneySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative section-padding bg-white overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-[650px] mb-16 lg:mb-20 mx-auto text-center"
        >
          <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
            The Process
          </span>
          <h2 className="font-heading font-semibold text-heading-xl text-charcoal">
            Your transformation arc.
          </h2>
          <p className="text-body-sm text-muted mt-4 max-w-[480px] mx-auto">
            A structured path from where you are now to where you want to be.
            Every step is designed to compound on the last.
          </p>
        </motion.div>

        <div className="max-w-[640px] mx-auto">
          {journeySteps.map((step, i) => (
            <JourneyStepCard
              key={step.number}
              step={step}
              index={i}
              isLast={i === journeySteps.length - 1}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <Link
            href="/book"
            className="group relative inline-flex items-center gap-2.5 bg-charcoal text-cream px-8 py-4 md:px-10 md:py-4.5 rounded-full text-sm font-semibold transition-all duration-500 hover:bg-gold hover:text-charcoal overflow-hidden"
          >
            <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <span className="relative z-10 flex items-center gap-2.5">
              Begin Your Journey
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
