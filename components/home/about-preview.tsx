"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { coachFullName } from "@/lib/data";

export function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      <div className="container-page">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-[400px] mx-auto lg:mx-0 shadow-card border border-white/60">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-lighter via-cream to-grey-soft" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-28 h-28 rounded-full bg-white/80 backdrop-blur border border-white/60 flex items-center justify-center mb-5 shadow-glass">
                  <span className="font-heading font-bold text-4xl text-gold">S</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-charcoal">
                  {coachFullName}
                </h3>
                <p className="text-sm text-muted/80 mt-1">Executive Coach & Mentor</p>
                <div className="flex gap-6 mt-6 pt-6 border-t border-white/30 w-full max-w-[220px] justify-center">
                  <div className="text-center">
                    <span className="font-heading font-bold text-lg text-charcoal">8+</span>
                    <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Years</p>
                  </div>
                  <div className="text-center">
                    <span className="font-heading font-bold text-lg text-charcoal">200+</span>
                    <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Clients</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 glass-strong rounded-2xl p-4 shadow-glass-lg max-w-[200px]"
            >
              <Quote size={16} className="text-gold mb-2" />
              <p className="text-[10px] text-muted leading-relaxed">
                &ldquo;The only thing worse than being stuck is getting comfortable
                there.&rdquo;
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
              About the Mentor
            </span>
            <h2 className="font-heading font-semibold text-heading-xl text-charcoal mb-6 leading-tight">
              The architect behind
              <br />
              the framework.
            </h2>
            <div className="space-y-4 text-body-sm text-muted leading-relaxed">
              <p>
                With over a decade of experience at the intersection of cognitive
                performance, emotional architecture, and executive leadership,
                I have worked with C-suite executives, venture-backed founders,
                and elite academics navigating high-pressure trajectories.
              </p>
              <p>
                My methodology is not generic coaching. It is a surgical,
                research-backed developmental system — the{" "}
                <strong className="text-charcoal font-semibold">
                  Alignment System
                </strong>{" "}
                — designed for individuals who refuse to compromise on performance
                or well-being.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal px-6 py-3.5 rounded-full border border-grey-subtle hover:border-charcoal/30 hover:bg-charcoal/5 transition-all duration-300"
              >
                Read Full Story
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/book"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal px-6 py-3.5 rounded-full transition-all duration-300"
              >
                Book a session
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
