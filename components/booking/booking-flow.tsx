"use client";

import { useState } from "react";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/shared/section-tag";
import { SessionTypeStep } from "./session-type-step";
import { CalendarStep } from "./calendar-step";
import { DetailsStep } from "./details-step";
import { ConfirmStep } from "./confirm-step";
import { cn } from "@/lib/utils";

export interface BookingData {
  sessionType: string;
  sessionDate: Date | null;
  sessionTime: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  primaryGoal: string;
  createdAt: string | null;
}

const steps = [
  { num: 1, label: "Session Type" },
  { num: 2, label: "Date & Time" },
  { num: 3, label: "Your Details" },
  { num: 4, label: "Confirm" },
];

export function BookingFlow() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<BookingData>({
    sessionType: "",
    sessionDate: null,
    sessionTime: "",
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    primaryGoal: "",
    createdAt: null,
  });
  const [confirmed, setConfirmed] = useState(false);

  const update = (partial: Partial<BookingData>) => setData((d) => ({ ...d, ...partial }));
  const next = () => setStep((s) => Math.min(s + 1, 4));
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  if (confirmed) {
    return (
      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-[520px] mx-auto text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gold-light flex items-center justify-center mb-8">
              <Check size={40} className="text-gold" />
            </div>
            <h2 className="font-heading text-3xl font-semibold text-charcoal mb-4">
              Alignment Session Confirmed
            </h2>
            <p className="text-base leading-relaxed text-muted mb-8">
              Thank you, <strong>{data.clientName}</strong>. A calendar invitation
              and confidential preparation workbook have been sent to{" "}
              <strong>{data.clientEmail}</strong>.
            </p>
            <div className="bg-soft-grey rounded-2xl p-6 text-left space-y-2 text-sm mb-8">
              <div>
                <strong>Session:</strong>{" "}
                {sessionLabels[data.sessionType] || "—"}
              </div>
              <div>
                <strong>Date:</strong>{" "}
                {data.sessionDate
                  ? data.sessionDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "—"}
              </div>
              <div>
                <strong>Time:</strong> {data.sessionTime || "—"}
              </div>
            </div>
            <a href="/">
              <Button variant="secondary">Return to Home</Button>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding pt-0">
      <div className="container-page max-w-[900px] mx-auto">
        {step === 1 && (
          <div className="mb-10">
            <SectionTag>Book Appointment</SectionTag>
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] text-charcoal mb-5">
              Schedule your alignment session.
            </h1>
            <p className="text-base leading-relaxed text-muted max-w-[560px]">
              Select your session type, preferred date, and time. You will receive
              a confirmation with calendar invite and preparation materials.
            </p>
          </div>
        )}

        {/* Step indicators */}
        <div className="flex items-center justify-center mb-16 gap-0 max-md:flex-wrap max-md:gap-3">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all duration-300",
                    step > s.num
                      ? "bg-gold border-gold text-charcoal"
                      : step === s.num
                      ? "bg-charcoal border-charcoal text-cream"
                      : "bg-white border-grey-subtle text-muted"
                  )}
                >
                  {step > s.num ? <Check size={14} /> : s.num}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-wider transition-all duration-300",
                    step === s.num ? "text-charcoal" : "text-muted"
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-16 h-px bg-grey-subtle mx-3 mb-7 max-md:hidden" />
              )}
            </div>
          ))}
        </div>

        {step === 1 && (
          <SessionTypeStep
            selected={data.sessionType}
            onSelect={(val) => {
              update({ sessionType: val });
              next();
            }}
          />
        )}
        {step === 2 && (
          <CalendarStep
            date={data.sessionDate}
            time={data.sessionTime}
            onDateSelect={(d) => update({ sessionDate: d })}
            onTimeSelect={(t) => update({ sessionTime: t })}
            onNext={next}
            onPrev={prev}
            canNext={!!data.sessionDate && !!data.sessionTime}
          />
        )}
        {step === 3 && (
          <DetailsStep
            data={data}
            update={update}
            onNext={next}
            onPrev={prev}
            canNext={!!data.clientName && !!data.clientEmail}
          />
        )}
        {step === 4 && (
          <ConfirmStep
            data={data}
            onPrev={prev}
            onConfirm={() => {
              update({ createdAt: new Date().toISOString() });
              try {
                const existing = JSON.parse(
                  localStorage.getItem("sapriyan_bookings") || "[]"
                );
                existing.push({ ...data, createdAt: new Date().toISOString() });
                localStorage.setItem(
                  "sapriyan_bookings",
                  JSON.stringify(existing)
                );
              } catch {}
              setConfirmed(true);
            }}
          />
        )}
      </div>
    </section>
  );
}

const sessionLabels: Record<string, string> = {
  executive: "Executive Alignment",
  founder: "Founder Strategy",
  clarity: "Clarity Intensive",
  retainer: "Ongoing Retainer",
};
