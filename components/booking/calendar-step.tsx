"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getNextAvailableDates } from "@/lib/utils";

interface Props {
  date: Date | null;
  time: string;
  onDateSelect: (d: Date) => void;
  onTimeSelect: (t: string) => void;
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
}

const TIME_SLOTS = ["09:00 AM", "11:00 AM", "02:00 PM", "04:30 PM"];

export function CalendarStep({ date, time, onDateSelect, onTimeSelect, onNext, onPrev, canNext }: Props) {
  const [monthOffset, setMonthOffset] = useState(0);

  const today = new Date();
  const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);

  const days = useMemo(() => {
    const firstDay = currentMonth.getDay();
    const totalDays = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    return { firstDay, totalDays };
  }, [currentMonth]);

  const monthLabel = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  function isDateDisabled(d: number) {
    const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
    const dayOfWeek = dateObj.getDay();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return dayOfWeek === 0 || dayOfWeek === 6 || dateObj < todayStart;
  }

  function handleDayClick(d: number) {
    const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
    onDateSelect(selected);
  }

  function isSelected(d: number) {
    if (!date) return false;
    return (
      date.getDate() === d &&
      date.getMonth() === currentMonth.getMonth() &&
      date.getFullYear() === currentMonth.getFullYear()
    );
  }

  return (
    <div>
      <h2 className="font-heading text-xl font-semibold text-charcoal mb-8">
        Select your preferred date & time
      </h2>

      <div className="bg-white rounded-2xl border border-grey-subtle p-6 shadow-card">
        <div className="flex items-center justify-between mb-6">
          <span className="font-heading font-bold text-lg text-charcoal">{monthLabel}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setMonthOffset((m) => m - 1)}
              className="w-9 h-9 rounded-full border border-grey-subtle flex items-center justify-center transition-all duration-300 hover:bg-charcoal hover:text-cream"
              aria-label="Previous month"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setMonthOffset((m) => m + 1)}
              className="w-9 h-9 rounded-full border border-grey-subtle flex items-center justify-center transition-all duration-300 hover:bg-charcoal hover:text-cream"
              aria-label="Next month"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center mb-6">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="text-[10px] font-semibold uppercase text-muted">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5 mb-6">
          {Array.from({ length: days.firstDay }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {Array.from({ length: days.totalDays }, (_, i) => i + 1).map((d) => {
            const disabled = isDateDisabled(d);
            return (
              <button
                key={d}
                disabled={disabled}
                onClick={() => handleDayClick(d)}
                className={cn(
                  "aspect-square flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200",
                  disabled && "opacity-20 cursor-not-allowed pointer-events-none",
                  !disabled && "hover:bg-soft-grey cursor-pointer",
                  isSelected(d) && "bg-charcoal text-cream font-bold hover:bg-charcoal"
                )}
              >
                {d}
              </button>
            );
          })}
        </div>

        {date && (
          <div className="border-t border-grey-subtle pt-6">
            <h4 className="font-heading font-semibold text-sm text-charcoal mb-4">
              Available Times:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => {
                const booked = false;
                return (
                  <button
                    key={slot}
                    disabled={booked}
                    onClick={() => onTimeSelect(slot)}
                    className={cn(
                      "py-3 px-4 rounded-xl text-sm font-semibold border transition-all duration-300",
                      booked && "opacity-30 line-through cursor-not-allowed pointer-events-none",
                      !booked && "border-grey-subtle bg-white hover:border-charcoal",
                      time === slot && "bg-gold-light border-gold text-charcoal"
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-12">
        <Button variant="secondary" onClick={onPrev}>
          <ChevronLeft size={16} />
          Back to Session Type
        </Button>
        <Button variant="primary" disabled={!canNext} onClick={onNext}>
          Continue to Details
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
