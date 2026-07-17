"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, ArrowRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export function TestimonialsPreview() {
  const slides = testimonials.slice(0, 3);
  const [idx, setIdx] = useState(0);

  const next = useCallback(() => setIdx((i) => (i + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setIdx((i) => (i - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const s = slides[idx];

  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-lighter/20 to-transparent pointer-events-none" />
      <div className="container-page relative z-10">
        <div className="max-w-[650px] mb-12 lg:mb-16 mx-auto text-center">
          <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
            Client Testimonials
          </span>
          <h2 className="font-heading font-semibold text-heading-xl text-charcoal">
            Real results from real people.
          </h2>
        </div>

        <div className="max-w-[800px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative bg-white rounded-3xl border border-grey-subtle p-8 md:p-12 shadow-card">
                <Quote size={32} className="text-gold/20 absolute top-6 left-6" />
                <div className="flex items-center gap-1.5 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <blockquote className="font-heading font-medium text-heading-md text-charcoal mb-8 leading-relaxed relative z-10">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-lighter flex items-center justify-center font-bold text-sm text-gold shrink-0">
                    {s.initials}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-charcoal">{s.name}</h4>
                    <p className="text-caption text-muted">{s.role}</p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1.5 bg-gold-lighter text-charcoal px-3 py-1.5 rounded-lg text-[10px] font-bold">
                    <Star size={10} className="fill-gold text-gold" />
                    {s.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === idx ? "w-8 bg-charcoal" : "w-1.5 bg-charcoal/15"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-grey-subtle bg-white flex items-center justify-center transition-all duration-300 hover:bg-charcoal hover:text-cream hover:border-charcoal"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-grey-subtle bg-white flex items-center justify-center transition-all duration-300 hover:bg-charcoal hover:text-cream hover:border-charcoal"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal transition-colors duration-300 group"
          >
            Read All Success Stories
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
