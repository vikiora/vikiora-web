"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { approachSteps } from "@/content/home";
import { Icon } from "@/components/ui/icon";

/**
 * Process timeline: horizontal on desktop, vertical on mobile.
 * The connector line draws itself when the timeline enters view.
 */
export function ApproachTimeline() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative">
      {/* Desktop connector */}
      <div className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-line lg:block" aria-hidden="true">
        <m.div
          className="h-full origin-left bg-gradient-to-r from-indigo via-violet to-cyan"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.6, ease }}
        />
      </div>
      {/* Mobile connector */}
      <div className="absolute top-7 bottom-7 left-7 w-px bg-line lg:hidden" aria-hidden="true">
        <m.div
          className="h-full w-full origin-top bg-gradient-to-b from-indigo via-violet to-cyan"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.6, ease }}
        />
      </div>

      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
        {approachSteps.map((step, i) => (
          <m.li
            key={step.number}
            className="relative grid grid-cols-[3.5rem_1fr] gap-5 lg:grid-cols-1 lg:gap-0 lg:text-center"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, delay: 0.25 + i * 0.18, ease }}
          >
            <div className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-line-strong bg-elevated text-indigo-soft shadow-[0_0_0_6px_var(--color-bg)] lg:mx-auto">
              <Icon name={step.icon} className="size-5" />
            </div>
            <div className="lg:mt-8 lg:px-2">
              <p className="font-mono text-xs tracking-[0.2em] text-muted">
                {step.number} <span className="text-indigo-soft">—</span>
              </p>
              <h3 className="mt-2 text-h3 font-semibold text-fg">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-2 lg:mx-auto lg:max-w-[16rem]">
                {step.description}
              </p>
            </div>
          </m.li>
        ))}
      </ol>
    </div>
  );
}
