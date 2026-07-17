"use client";

import { Clock, FileText, MessageSquare, BarChart3 } from "lucide-react";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";

const methods = [
  { icon: <Clock size={28} />, title: "60-Minute Sessions", desc: "Weekly or bi-weekly, via secure video. Each session follows a structured protocol with actionable takeaways." },
  { icon: <FileText size={28} />, title: "Session Workbooks", desc: "Written summaries, exercises, and frameworks delivered after every session for continuous integration." },
  { icon: <MessageSquare size={28} />, title: "Between-Session Support", desc: "Secure asynchronous messaging for urgent alignment questions, recalibrations, and accountability." },
  { icon: <BarChart3 size={28} />, title: "Quarterly Audits", desc: "Deep-dive progress assessments every 12 weeks with recalibration of goals, frameworks, and success metrics." },
];

export function MethodologySection() {
  return (
    <RevealOnScroll>
      <section className="section-padding bg-white">
        <div className="container-page">
          <SectionHeading tag="Methodology" title="How the Alignment System works." center />
          <div className="grid md:grid-cols-2 gap-6">
            {methods.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-2xl border border-grey-subtle p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-light flex items-center justify-center mb-5 text-gold">
                  {m.icon}
                </div>
                <h3 className="font-heading font-semibold text-lg text-charcoal mb-2">{m.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
