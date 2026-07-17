"use client";

import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

export function AboutStory() {
  return (
    <RevealOnScroll>
      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-[720px]">
            <h2 className="font-heading font-semibold text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] text-charcoal mb-8">
              From burnout to breakthrough.
            </h2>
            <p className="text-base leading-relaxed text-muted mb-5">
              The journey began not in a boardroom, but in the aftermath
              of a personal collapse. At 28, Thesapriyan was a high-performing consultant
              working 90-hour weeks, externally successful and internally
              fractured. The therapy industry offered sympathy. The coaching
              industry offered platitudes. Neither offered a system.
            </p>
            <p className="text-base leading-relaxed text-muted mb-5">
              The next seven years were spent studying cognitive neuroscience,
              behavioral psychology, and elite performance frameworks. Training
              under organizational psychologists at MIT and completing advanced
              certifications in Cognitive Behavioral Coaching and Neuro-Linguistic
              Architecture.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Today, the Alignment Framework is used by
              Fortune 500 executives, venture-backed founders, and scholars at
              top-tier institutions. It is not based on opinion. It is based on
              what actually works.
            </p>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
