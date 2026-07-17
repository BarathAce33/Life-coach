"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Shield, Sparkles, CheckCircle } from "lucide-react";
import { discoveryBenefits } from "@/lib/data";

export function FreeSessionCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-gradient-to-br from-charcoal via-charcoal-soft to-charcoal rounded-3xl md:rounded-4xl overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-[-30%] right-[-20%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-30%] left-[-20%] w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 px-8 py-14 md:px-16 md:py-20 lg:px-24 lg:py-24">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <span className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-widest text-gold mb-5">
                    <Sparkles size={12} />
                    Free Discovery Session
                  </span>
                  <h2 className="font-heading font-semibold text-heading-xl text-white mb-4 leading-tight">
                    Not sure if coaching
                    <br />
                    is right for you?
                  </h2>
                  <p className="text-body-sm text-white/50 leading-relaxed mb-8 max-w-[480px]">
                    Claim your complimentary 15-minute clarity session. No
                    commitment. No hard sell. Just a confidential conversation to
                    explore where you are and what alignment could look like.
                  </p>
                </motion.div>

                <motion.ul
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="space-y-3 mb-10"
                >
                  {discoveryBenefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-3 text-sm text-white/60"
                    >
                      <CheckCircle size={16} className="text-gold shrink-0" />
                      {b}
                    </li>
                  ))}
                </motion.ul>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="flex flex-wrap gap-4"
                >
                  <Link
                    href="/discover"
                    className="group relative inline-flex items-center gap-2.5 bg-gold text-charcoal px-8 py-4 md:px-10 md:py-4.5 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-gold-hover overflow-hidden"
                  >
                    Claim Free Session
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-white px-6 py-4 rounded-full border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    Book directly
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="hidden lg:block"
              >
                <div className="bg-white/5 backdrop-blur rounded-3xl border border-white/10 p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                      <Clock size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">15 minutes</p>
                      <p className="text-caption text-white/40">Quick, focused, valuable</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                      <Shield size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">100% confidential</p>
                      <p className="text-caption text-white/40">Privacy guaranteed</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                      <Sparkles size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">No commitment</p>
                      <p className="text-caption text-white/40">Zero pressure, ever</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
