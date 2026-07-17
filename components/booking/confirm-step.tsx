"use client";

import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BookingData } from "./booking-flow";

interface Props {
  data: BookingData;
  onPrev: () => void;
  onConfirm: () => void;
}

const sessionLabels: Record<string, string> = {
  executive: "Executive Alignment",
  founder: "Founder Strategy",
  clarity: "Clarity Intensive",
  retainer: "Ongoing Retainer",
};

export function ConfirmStep({ data, onPrev, onConfirm }: Props) {
  const rows = [
    { label: "Session", value: sessionLabels[data.sessionType] || "—" },
    {
      label: "Date",
      value: data.sessionDate
        ? data.sessionDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "—",
    },
    { label: "Time", value: data.sessionTime || "—" },
    { label: "Name", value: data.clientName || "—" },
    { label: "Email", value: data.clientEmail || "—" },
    { label: "Phone", value: data.clientPhone || "—" },
  ];

  return (
    <div>
      <h2 className="font-heading text-xl font-semibold text-charcoal mb-8">
        Review your booking
      </h2>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
        <div className="bg-soft-grey rounded-2xl p-8">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex justify-between items-center py-4 border-b border-grey-subtle last:border-b-0"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                {r.label}
              </span>
              <span className="font-semibold text-sm text-charcoal">
                {r.value}
              </span>
            </div>
          ))}
          {data.primaryGoal && (
            <div className="pt-4 mt-2 border-t border-grey-subtle">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted block mb-2">
                Goals
              </span>
              <p className="text-sm text-charcoal">{data.primaryGoal}</p>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm text-muted mb-6 leading-relaxed">
            By confirming, you agree to the session terms and privacy policy. You
            will receive a calendar invite and preparation guide via email.
          </p>
          <Button
            variant="primary"
            className="w-full justify-center text-base py-[18px]"
            onClick={onConfirm}
          >
            Confirm Booking
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Button>
          <Button
            variant="secondary"
            className="w-full justify-center mt-3"
            onClick={onPrev}
          >
            <ChevronLeft size={16} />
            Edit Details
          </Button>
        </div>
      </div>
    </div>
  );
}
