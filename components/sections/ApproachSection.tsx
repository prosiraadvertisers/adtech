"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { ApproachContent } from "@/types/content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface ApproachSectionProps {
  data: ApproachContent;
}

/**
 * Section 5 — Our Approach (01. DISCOVER -> 02. CONNECT -> 03. COLLABORATE -> 04. GROW)
 * Scroll-linked amber bearing rail echoing the ship-navigation language.
 */
export function ApproachSection({ data }: ApproachSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="matte-grain relative w-full overflow-x-clip border-b border-ink/12 bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl">
            <SectionEyebrow label={data.eyebrow} />
            <h2 className="mt-4 break-words font-display text-[clamp(26px,4.2vw,54px)] font-semibold uppercase leading-[1.0] text-ink">
              {data.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {data.description}
          </p>
        </div>

        {/* Scroll-animated amber horizontal navigation rail (desktop) */}
        <div className="relative mt-14 hidden h-[2px] w-full bg-ink/12 lg:block">
          <motion.div
            style={{ scaleX: lineScaleX }}
            className="h-full origin-left bg-amberx"
          />
        </div>

        {/* 4 Steps Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-8">
          {data.steps.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <motion.button
                key={step.index}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex min-w-0 flex-col items-start border-b pb-8 pt-6 text-left transition-colors duration-300 lg:border-b-0 lg:pt-10 ${
                  isActive ? "border-amberx" : "border-ink/15"
                }`}
              >
                {/* Node dot pinned onto the rail on desktop */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-[7px] left-0 hidden h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 lg:block ${
                    isActive
                      ? "scale-125 border-ink bg-amberx"
                      : "border-ink/30 bg-canvas group-hover:border-amberx"
                  }`}
                />

                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50">
                    {step.coord}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberx-deep">
                    {step.bearing}
                  </span>
                </div>

                <span
                  className={`mt-5 font-display text-[clamp(42px,4.2vw,60px)] font-normal leading-none transition-colors duration-300 ${
                    isActive ? "text-amberx" : "text-ink/25 group-hover:text-ink/60"
                  }`}
                >
                  {step.index}
                </span>

                <h3 className="mt-3 font-display text-2xl font-semibold uppercase tracking-[0.04em] text-ink">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>

                <div
                  className={`mt-6 h-[2px] transition-all duration-500 ${
                    isActive ? "w-16 bg-amberx" : "w-6 bg-ink/15 group-hover:w-10"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
