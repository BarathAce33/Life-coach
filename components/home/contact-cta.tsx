"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl border border-grey-subtle p-8 md:p-14 shadow-card"
        >
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block text-caption font-semibold uppercase tracking-widest text-gold mb-4">
                Get in Touch
              </span>
              <h2 className="font-heading font-semibold text-heading-xl text-charcoal mb-6">
                Ready to begin
                <br />
                your alignment?
              </h2>
              <p className="text-body-sm text-muted leading-relaxed mb-8 max-w-[440px]">
                Whether you have a question, a specific goal in mind, or simply
                want to explore if coaching is the right next step — the
                conversation starts here.
              </p>

              <div className="space-y-4 mb-10">
                <a
                  href="mailto:thesapriyan456@gmail.com"
                  className="flex items-center gap-3 text-sm text-muted hover:text-charcoal transition-colors duration-300 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-gold-lighter flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-all duration-300">
                    <Mail size={15} className="text-gold" />
                  </span>
                  <div>
                    <p className="text-caption text-muted/60">Email</p>
                    <p className="font-medium text-charcoal">thesapriyan456@gmail.com</p>
                  </div>
                </a>
                <a
                  href="tel:+918608592217"
                  className="flex items-center gap-3 text-sm text-muted hover:text-charcoal transition-colors duration-300 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-gold-lighter flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-all duration-300">
                    <Phone size={15} className="text-gold" />
                  </span>
                  <div>
                    <p className="text-caption text-muted/60">Phone</p>
                    <p className="font-medium text-charcoal">+91 86085 92217</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-sm text-muted group">
                  <span className="w-10 h-10 rounded-xl bg-gold-lighter flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-gold" />
                  </span>
                  <div>
                    <p className="text-caption text-muted/60">Location</p>
                    <p className="font-medium text-charcoal">Remote worldwide</p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2.5 bg-charcoal text-cream px-8 py-4 md:px-10 md:py-4.5 rounded-full text-sm font-semibold transition-all duration-500 hover:bg-gold hover:text-charcoal overflow-hidden"
              >
                <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Send a Message
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden shadow-glass-lg h-[320px] relative"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3158.019820172859!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjIiTiA3M8KwNTknMDguNSJX!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.02)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office location"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
