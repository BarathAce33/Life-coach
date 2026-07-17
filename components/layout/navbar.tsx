"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data";

const navItems = siteConfig.nav;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const pathname = usePathname();

  const onScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 60);
    setHidden(y > 300 && y > lastY);
    setLastY(y);
  }, [lastY]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden && open ? 0 : hidden ? -120 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "top-0" : "top-4 md:top-6"
      )}
    >
      <nav className="container-page">
        <motion.div
          layout
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            scrolled
              ? "glass-strong rounded-2xl md:rounded-full px-4 md:px-6 py-2 md:py-2.5 shadow-glass-lg"
              : isHome
              ? "glass rounded-2xl md:rounded-full px-4 md:px-6 py-2 md:py-2.5"
              : "glass-strong rounded-2xl md:rounded-full px-4 md:px-6 py-2 md:py-2.5"
          )}
        >
          <Link
            href="/"
            className="font-heading font-bold text-lg md:text-xl tracking-tight text-charcoal flex items-center gap-2.5 shrink-0"
          >
            <span className="relative">
              {siteConfig.name}
              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block ml-0.5" />
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                      isActive
                        ? "text-charcoal bg-charcoal/5"
                        : "text-muted hover:text-charcoal hover:bg-charcoal/5"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full bg-charcoal/5"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="ml-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-gold hover:text-charcoal group"
              >
                Book Session
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </li>
            <li>
              <Link
                href="/discover"
                className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-charcoal px-3 py-2 transition-all duration-300"
              >
                Free Session
              </Link>
            </li>
          </ul>

          <button
            className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-full bg-charcoal/5 hover:bg-charcoal/10 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2 glass-strong rounded-3xl p-6 border border-black/5 shadow-hover"
            >
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-charcoal/5 text-charcoal"
                            : "text-muted hover:bg-charcoal/5 hover:text-charcoal"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-3 border-t border-grey-subtle space-y-2">
                  <Link
                    href="/book"
                    className="flex items-center justify-center gap-2 w-full bg-charcoal text-cream py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 hover:bg-gold hover:text-charcoal"
                  >
                    Book Session
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/discover"
                    className="flex items-center justify-center w-full py-2.5 text-xs font-semibold text-muted hover:text-charcoal transition-colors"
                  >
                    Free Discovery Session
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
