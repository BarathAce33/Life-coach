"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/shared/section-tag";
import { cn } from "@/lib/utils";

const focusOptions = [
  "Scaling my career or business",
  "Building internal confidence",
  "Finding direction & purpose",
  "Work-life integration & burnout",
];

const outcomeOptions = [
  "A clear action plan",
  "A new perspective on my situation",
  "Understanding if coaching is right for me",
  "Immediate mental relief",
];

const dates = ["Jul 28 (Mon)", "Jul 29 (Tue)", "Jul 30 (Wed)"];
const times = ["09:00 AM", "11:00 AM", "02:00 PM", "04:30 PM"];

export function DiscoveryFlow() {
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const canSubmit = q1 && q2 && date && time && name && email;

  if (confirmed) {
    return (
      <section className="section-padding">
        <div className="container-page max-w-[520px] mx-auto text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold-light flex items-center justify-center mb-8">
            <Check size={40} className="text-gold" />
          </div>
          <h2 className="font-heading text-3xl font-semibold text-charcoal mb-4">
            Your Discovery Session is Confirmed
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Thank you, <strong>{name}</strong>. A calendar invite has been sent
            to <strong>{email}</strong>. Thesapriyan looks forward to speaking with
            you.
          </p>
          <a href="/" className="inline-block mt-8">
            <Button variant="secondary">Return to Home</Button>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding pt-0">
      <div className="container-page">
        <div className="mb-12">
          <SectionTag>Free Discovery Session</SectionTag>
          <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
            15 minutes.
            <br />
            No commitment. Clarity.
          </h1>
          <p className="text-base leading-relaxed text-muted max-w-[560px]">
            A brief, confidential conversation to examine your current alignment,
            identify roadblocks, and determine if this mentorship is right for
            you.
          </p>
        </div>

        <div className="max-w-[680px] mx-auto">
          {/* Quiz */}
          <div className="mb-12">
            <h3 className="font-heading text-lg font-semibold text-charcoal mb-2">
               1. Help Thesapriyan prepare for your session
            </h3>
            <p className="text-sm text-muted mb-6">
              Two quick questions so she can tailor the conversation to you.
            </p>

            <div className="mb-6">
              <h4 className="font-medium text-sm text-charcoal mb-3">
                What best describes your current focus?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {focusOptions.map((o) => (
                  <button
                    key={o}
                    onClick={() => setQ1(o)}
                    className={cn(
                      "px-4 py-3 rounded-xl border text-sm font-medium text-center transition-all duration-300",
                      q1 === o
                        ? "border-gold bg-gold-light text-charcoal"
                        : "border-grey-subtle bg-white hover:border-charcoal"
                    )}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-sm text-charcoal mb-3">
                What outcome would make this session worthwhile?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {outcomeOptions.map((o) => (
                  <button
                    key={o}
                    onClick={() => setQ2(o)}
                    className={cn(
                      "px-4 py-3 rounded-xl border text-sm font-medium text-center transition-all duration-300",
                      q2 === o
                        ? "border-gold bg-gold-light text-charcoal"
                        : "border-grey-subtle bg-white hover:border-charcoal"
                    )}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Date selection */}
          <div className="mb-12">
            <h3 className="font-heading text-lg font-semibold text-charcoal mb-2">
              2. Pick a date & time
            </h3>
            <div className="flex gap-3 mb-4">
              {dates.map((d) => (
                <button
                  key={d}
                  onClick={() => setDate(d)}
                  className={cn(
                    "flex-1 px-4 py-3 rounded-xl border text-center transition-all duration-300",
                    date === d
                      ? "border-gold bg-gold-light"
                      : "border-grey-subtle bg-white hover:border-charcoal"
                  )}
                >
                  <span className="text-[10px] uppercase text-muted font-semibold">
                    {d}
                  </span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {times.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={cn(
                    "py-3 rounded-xl border text-sm font-semibold text-center transition-all duration-300",
                    time === t
                      ? "border-gold bg-gold-light text-charcoal"
                      : "border-grey-subtle bg-white hover:border-charcoal"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="mb-12 max-w-[480px]">
            <h3 className="font-heading text-lg font-semibold text-charcoal mb-6">
              3. Almost done — just your details
            </h3>
            <div className="space-y-4">
              <InputField
                label="Full Name"
                value={name}
                onChange={setName}
                placeholder="Your full name"
              />
              <InputField
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
              <InputField
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={setPhone}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            disabled={!canSubmit}
            className="w-full justify-center"
            onClick={() => {
              try {
                const existing = JSON.parse(
                  localStorage.getItem("sapriyan_bookings") || "[]"
                );
                existing.push({
                  sessionType: "discovery",
                  sessionDate: date,
                  sessionTime: time,
                  clientName: name,
                  clientEmail: email,
                  clientPhone: phone,
                  isDiscovery: true,
                  createdAt: new Date().toISOString(),
                });
                localStorage.setItem(
                  "sapriyan_bookings",
                  JSON.stringify(existing)
                );
              } catch {}
              setConfirmed(true);
            }}
          >
            Claim Free Session
          </Button>
        </div>
      </div>
    </section>
  );
}

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-charcoal block">{label}</label>
      <input
        type={type}
        required
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none"
      />
    </div>
  );
}
