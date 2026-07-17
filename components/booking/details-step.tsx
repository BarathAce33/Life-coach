"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BookingData } from "./booking-flow";
import { cn } from "@/lib/utils";

interface Props {
  data: BookingData;
  update: (partial: Partial<BookingData>) => void;
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
}

const sessionLabels: Record<string, string> = {
  executive: "Executive Alignment",
  founder: "Founder Strategy",
  clarity: "Clarity Intensive",
  retainer: "Ongoing Retainer",
};

export function DetailsStep({ data, update, onNext, onPrev, canNext }: Props) {
  const summaryRows = [
    { label: "Type", value: sessionLabels[data.sessionType] || "—" },
    {
      label: "Date",
      value: data.sessionDate
        ? data.sessionDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          })
        : "—",
    },
    { label: "Time", value: data.sessionTime || "—" },
    { label: "Duration", value: "60 minutes" },
  ];

  return (
    <div>
      <h2 className="font-heading text-xl font-semibold text-charcoal mb-8">
        Your details
      </h2>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
        <div className="space-y-5">
          <InputField
            label="Full Name"
            id="booking-name"
            placeholder="Your full name"
            value={data.clientName}
            onChange={(v) => update({ clientName: v })}
          />
          <InputField
            label="Email Address"
            id="booking-email"
            type="email"
            placeholder="you@example.com"
            value={data.clientEmail}
            onChange={(v) => update({ clientEmail: v })}
          />
          <InputField
            label="Phone Number"
            id="booking-phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={data.clientPhone}
            onChange={(v) => update({ clientPhone: v })}
          />
          <div className="space-y-2">
            <label
              htmlFor="booking-goals"
              className="text-xs font-semibold text-charcoal block"
            >
              What are your primary goals for this session?
            </label>
            <textarea
              id="booking-goals"
              rows={4}
              placeholder="Tell Thesapriyan what you would like to work on..."
              className="w-full px-5 py-3.5 rounded-xl border border-grey-subtle bg-soft-grey font-body text-sm text-charcoal transition-all duration-300 focus:bg-white focus:border-gold focus:ring-4 focus:ring-gold-light outline-none resize-y min-h-[100px]"
              value={data.primaryGoal}
              onChange={(e) => update({ primaryGoal: e.target.value })}
            />
          </div>
        </div>

        <div className="bg-soft-grey rounded-2xl p-8 border border-grey-subtle max-md:order-first">
          <h4 className="font-semibold text-base text-charcoal mb-6">Session Summary</h4>
          <div className="space-y-0">
            {summaryRows.map((r) => (
              <div
                key={r.label}
                className="flex justify-between py-3 border-b border-grey-subtle text-sm last:border-b-0"
              >
                <span className="text-muted">{r.label}</span>
                <span className="font-medium text-charcoal">{r.value}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted italic mt-6">
            100% confidential. No third-party sharing. Cancel with 24h notice.
          </p>
        </div>
      </div>

      <div className="flex justify-between mt-12">
        <Button variant="secondary" onClick={onPrev}>
          <ChevronLeft size={16} />
          Back to Date & Time
        </Button>
        <Button variant="primary" disabled={!canNext} onClick={onNext}>
          Review Booking
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}

function InputField({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-xs font-semibold text-charcoal block">
        {label}
      </label>
      <input
        id={id}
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
