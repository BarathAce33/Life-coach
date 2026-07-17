"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Sparkles, Zap, Compass, ArrowRight } from "lucide-react";
import Link from "next/link";
import { benefits } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  layers: <Layers size={24} />,
  sparkles: <Sparkles size={24} />,
  zap: <Zap size={24} />,
  compass: <Compass size={24} />,
};

function BenefitCard({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-white rounded-3xl border border-grey-subtle p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover hover:border-charcoal/10"
    >
      <div className="flex items-start gap-5">
        <div className="w-12 h-12 rounded-2xl bg-gold-lighter flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors duration-500 shrink-0">
          {icon}
        </div>
        <div className="space-y-2.5">
          <h3 className="font-heading font-semibold text-heading-md text-charcoal">
            {title}
          </h3>
          <p className="text-body-sm text-muted leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl" />
    </motion.div>
  );
}

export function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-lighter/30 to-transparent pointer-events-none" />
      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-[650px] mb-16 lg:mb-20"
        >
          <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
            Why This Works
          </span>
          <h2 className="font-heading font-semibold text-heading-xl text-charcoal">
            The tangible outcomes
            <br />
            of structured mentorship.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {benefits.map((b, i) => (
            <BenefitCard
              key={b.title}
              icon={iconMap[b.icon]}
              title={b.title}
              description={b.description}
              index={i}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/book"
            className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-charcoal transition-colors duration-300 group"
          >
            Start your transformation
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
