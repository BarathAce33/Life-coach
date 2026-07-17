"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/data";

function AccordionItem({
  q,
  i,
  open,
  toggle,
}: {
  q: { question: string; answer: string };
  i: number;
  open: boolean;
  toggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: i * 0.08, duration: 0.5 }}
      className={`border-b border-grey-subtle transition-all duration-300 ${
        open ? "border-gold/30" : ""
      }`}
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-6 text-left transition-colors duration-300 hover:text-gold"
      >
        <span className="font-heading font-medium text-heading-sm text-charcoal flex-1 pr-4">
          {q.question}
        </span>
        <span className="shrink-0 w-8 h-8 rounded-full bg-soft-grey flex items-center justify-center transition-all duration-300 group-hover:bg-gold-lighter">
          {open ? (
            <Minus size={14} className="text-gold" />
          ) : (
            <Plus size={14} className="text-charcoal/50" />
          )}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-body-sm text-muted leading-relaxed pb-6 max-w-[600px]">
              {q.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative section-padding bg-white overflow-hidden">
      <div className="container-page">
        <div className="max-w-[650px] mb-14 lg:mb-16 mx-auto text-center">
          <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
            FAQs
          </span>
          <h2 className="font-heading font-semibold text-heading-xl text-charcoal">
            Questions you may have.
          </h2>
        </div>

        <div className="max-w-[700px] mx-auto">
          {faqs.map((q, i) => (
            <AccordionItem
              key={i}
              q={q}
              i={i}
              open={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted mb-4">Still have questions?</p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2.5 bg-charcoal text-cream px-8 py-4 rounded-full text-sm font-semibold transition-all duration-500 hover:bg-gold hover:text-charcoal overflow-hidden"
          >
            <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <span className="relative z-10">Get in Touch</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
