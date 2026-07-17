"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Shield, Sparkles } from "lucide-react";
import { siteConfig, coachName, coachFullName } from "@/lib/data";

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-36 pb-16 md:pt-40 md:pb-20"
    >
      {/* Ambient background glow */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-gold-glow opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-charcoal-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_center,rgba(244,197,66,0.03)_0%,transparent_70%)]" />
      </motion.div>

      {/* Animated floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[20%] w-64 h-64 rounded-full bg-gold/5 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[20%] left-[10%] w-48 h-48 rounded-full bg-gold/5 blur-3xl"
        />
      </div>

      <motion.div style={{ opacity }} className="container-page relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <div className="max-w-[640px]">
            {/* Trust badges row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-widest text-charcoal/60 bg-charcoal/5 px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_#F4C542]" />
                Private 1:1 Mentorship
              </span>
              <span className="inline-flex items-center gap-1.5 text-caption text-muted">
                <Shield size={12} className="text-gold" />
                100% Confidential
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-display-lg text-charcoal mb-5"
            >
              Clarity That
              <br />
              <span className="text-outline-gold relative">
                Transforms
                <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gold/30 rounded-full hidden md:block" />
              </span>{" "}
              Everything.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-body-lg text-muted mb-8 leading-relaxed max-w-[540px]"
            >
              A bespoke developmental environment for high-achievers seeking
              strategic alignment, internal stability, and peak cognitive
              capacity — without sacrificing your well-being.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4 items-center"
            >
              <Link
                href="/book"
                className="group relative inline-flex items-center gap-2.5 bg-charcoal text-cream px-8 py-4 md:px-10 md:py-4.5 rounded-full text-sm font-semibold transition-all duration-500 hover:bg-gold hover:text-charcoal overflow-hidden"
              >
                <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Book Alignment Call
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal px-6 py-4 rounded-full border border-grey-subtle hover:border-charcoal/30 transition-all duration-300 group"
              >
                View Pathways
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-grey-subtle"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["SJ", "DL", "MV"].map((init, i) => (
                    <div
                      key={init}
                      className="w-7 h-7 rounded-full border-2 border-cream bg-charcoal/5 flex items-center justify-center text-[8px] font-bold text-charcoal/60"
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <span className="text-caption text-muted">
                  <strong className="text-charcoal font-semibold">200+</strong>{" "}
                  executives
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-caption text-muted">
                <Check size={12} className="text-gold" />
                98% alignment rate
              </div>
              <div className="flex items-center gap-1.5 text-caption text-muted">
                <Sparkles size={12} className="text-gold" />
                1,200+ hours coached
              </div>
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative">
              {/* Main portrait placeholder */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-[420px] mx-auto shadow-card border border-white/60">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-lighter via-cream to-grey-soft" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/80 backdrop-blur border border-white/60 flex items-center justify-center mb-5 shadow-glass">
                    <span className="font-heading font-bold text-4xl md:text-5xl text-gold">
                      S
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-charcoal">
                    {coachFullName}
                  </h3>
                  <p className="text-sm text-muted/80 mt-1">
                    Executive Coach & Mentor
                  </p>

                  {/* Stats row */}
                  <div className="flex gap-6 mt-6 pt-6 border-t border-white/30 w-full max-w-[240px] justify-center">
                    <div className="text-center">
                      <span className="font-heading font-bold text-lg text-charcoal">8+</span>
                      <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Years</p>
                    </div>
                    <div className="text-center">
                      <span className="font-heading font-bold text-lg text-charcoal">200+</span>
                      <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Clients</p>
                    </div>
                    <div className="text-center">
                      <span className="font-heading font-bold text-lg text-charcoal">4</span>
                      <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5">Continents</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 glass-strong rounded-2xl p-4 md:p-5 shadow-glass-lg max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-xs font-bold text-charcoal shrink-0">
                    S
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-charcoal leading-tight">
                      Next availability
                    </p>
                    <p className="text-[10px] text-muted mt-0.5">
                      September 2026 (2 Slots)
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating trust badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-3 -right-3 md:-top-4 md:-right-4 glass-strong rounded-xl px-3 py-2 md:px-4 md:py-2.5 shadow-glass"
              >
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Shield size={14} className="text-gold" />
                  </div>
                  <span className="text-[10px] font-semibold text-charcoal whitespace-nowrap">
                    Private & Confidential
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
