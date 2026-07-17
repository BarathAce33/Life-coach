"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZoneName: "short",
        })
      );
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
    { label: "Book Appointment", href: "/book" },
    { label: "Free Discovery Session", href: "/discover" },
  ];

  const socialLinks = [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "YouTube", href: siteConfig.social.youtube },
  ];

  return (
    <footer className="relative bg-charcoal text-white overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-page pt-20 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          <div className="lg:col-span-1">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white flex items-center gap-2 mb-5">
              {siteConfig.name}
              <span className="w-2 h-2 rounded-full bg-gold inline-block" />
            </h2>
            <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-[280px]">
              Confidential mentorship designed for clarity, capability, and modern
              leadership evolution.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 transition-all duration-300 hover:text-gold hover:border-gold/30 hover:bg-gold/5 group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-xs font-semibold group-hover:text-gold transition-colors">
                    {s.label.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-300 flex items-center gap-1.5 group"
                  >
                    {l.label}
                    <ArrowUpRight size={10} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-gold transition-colors duration-300 group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Mail size={14} className="text-white/30 group-hover:text-gold" />
                  </span>
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-gold transition-colors duration-300 group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Phone size={14} className="text-white/30 group-hover:text-gold" />
                  </span>
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <MapPin size={14} className="text-white/30" />
                  </span>
                  <span>{siteConfig.location}</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-gold transition-colors duration-300"
                    >
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-white/20 text-[10px] uppercase tracking-widest font-medium">
            Designed &amp; Developed by{" "}
            <a
              href="#"
              className="text-white/40 hover:text-gold transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              CasperLabs
            </a>
          </p>
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="tabular-nums">{time}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
