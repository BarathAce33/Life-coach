"use client";

import { GraduationCap, Award, Star, Clock } from "lucide-react";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { SectionHeading } from "@/components/shared/section-heading";
import { credentials } from "@/lib/data";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ReactNode> = {
  "graduation-cap": <GraduationCap size={32} />,
  award: <Award size={32} />,
  star: <Star size={32} />,
  clock: <Clock size={32} />,
};

export function CredentialsSection() {
  return (
    <RevealOnScroll>
      <section className="section-padding">
        <div className="container-page">
          <SectionHeading
            tag="Credentials & Training"
            title="The foundation behind the method."
            center
          />
          <div className="grid md:grid-cols-2 gap-6">
            {credentials.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-2xl border border-grey-subtle p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-light flex items-center justify-center mb-5 text-gold">
                  {iconMap[c.icon]}
                </div>
                <h3 className="font-heading font-semibold text-lg text-charcoal mb-1.5">
                  {c.title}
                </h3>
                <p className="text-sm text-muted">{c.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
