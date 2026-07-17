"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, Compass, RefreshCw } from "lucide-react";
import { sessionTypes } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={28} />,
  briefcase: <Briefcase size={28} />,
  compass: <Compass size={28} />,
  "refresh-cw": <RefreshCw size={28} />,
};

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

export function SessionTypeStep({ selected, onSelect }: Props) {
  return (
    <div>
      <h2 className="font-heading text-xl font-semibold text-charcoal mb-8">
        Choose your session type
      </h2>
      <div className="grid md:grid-cols-2 gap-5">
        {sessionTypes.map((s, i) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            onClick={() => onSelect(s.id)}
            className={cn(
              "relative text-left bg-white rounded-2xl border-2 p-8 transition-all duration-300 hover:-translate-y-0.5",
              selected === s.id
                ? "border-gold shadow-[0_8px_24px_rgba(244,197,66,0.12)]"
                : "border-grey-subtle hover:border-black/15"
            )}
          >
            <div className="w-11 h-11 rounded-xl bg-gold-light flex items-center justify-center mb-5 text-gold">
              {iconMap[s.icon]}
            </div>
            <h3 className="font-heading font-semibold text-lg text-charcoal mb-2">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted mb-4">{s.description}</p>
            <span className="text-xs font-semibold text-gold">{s.duration}</span>
            {selected === s.id && (
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gold flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
