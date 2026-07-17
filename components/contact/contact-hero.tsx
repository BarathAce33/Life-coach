"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";
import { SectionTag } from "@/components/shared/section-tag";
import { siteConfig } from "@/lib/data";

export function ContactHero() {
  const items = [
    { icon: <Mail size={18} />, text: siteConfig.email },
    { icon: <MapPin size={18} />, text: siteConfig.location },
    { icon: <Clock size={18} />, text: siteConfig.responseTime },
  ];

  return (
    <section className="pt-48 pb-20">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionTag>Contact</SectionTag>
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
              Let&apos;s begin
              <br />
              the conversation.
            </h1>
            <p className="text-base leading-relaxed text-muted max-w-[480px] mb-8">
              Whether you have a question, a specific goal, or simply want to
              explore if this is the right fit — every inquiry is personally
              reviewed within 24 hours.
            </p>
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div key={item.text} className="flex items-center gap-3.5 text-sm text-charcoal">
                  <span className="text-gold">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <div className="bg-white rounded-2xl border border-grey-subtle p-10 shadow-card">
      <h3 className="font-heading font-semibold text-lg text-charcoal mb-6">
        Send a message
      </h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const data = new FormData(form);
          try {
            const inquiries = JSON.parse(
              localStorage.getItem("sapriyan_contact") || "[]"
            );
            inquiries.push({
              name: data.get("name"),
              email: data.get("email"),
              subject: data.get("subject"),
              message: data.get("message"),
              createdAt: new Date().toISOString(),
            });
            localStorage.setItem("sapriyan_contact", JSON.stringify(inquiries));
          } catch {}
          const btn = form.querySelector("button");
          if (btn) {
            btn.textContent = "Message Sent ✓";
            btn.setAttribute("disabled", "true");
            setTimeout(() => {
              form.reset();
              btn.textContent = "Send Message";
              btn.removeAttribute("disabled");
            }, 3000);
          }
        }}
        className="space-y-5"
      >
        <div className="space-y-2">
          <label htmlFor="contact-name" className="text-xs font-semibold text-charcoal block">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            placeholder="Your name"
            className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className="text-xs font-semibold text-charcoal block">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-subject" className="text-xs font-semibold text-charcoal block">
            Subject
          </label>
          <select
            id="contact-subject"
            name="subject"
            className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none"
          >
            <option value="">Select a topic...</option>
            <option value="general">General Inquiry</option>
            <option value="booking">Booking Question</option>
            <option value="corporate">Corporate / Group Programs</option>
            <option value="press">Press / Media</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-message" className="text-xs font-semibold text-charcoal block">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="How can Thesapriyan help you?"
            className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none resize-y min-h-[120px]"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm transition-all duration-300 px-9 py-4 bg-charcoal text-cream border border-charcoal hover:text-charcoal hover:border-gold relative overflow-hidden group"
        >
          <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] -z-10" />
          Send Message
        </button>
      </form>
    </div>
  );
}
