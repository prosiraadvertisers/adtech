"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { WhyProsiraContent } from "@/types/content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface WhyProsiraSectionProps {
  data: WhyProsiraContent;
}

/**
 * Section 6 — Why Prosira Adtech?
 * Mirrors the reference video's split composition using our cohesive 3D modular
 * trade-hub container render on the left and 5 hairline-ruled pillars on the right.
 */
export function WhyProsiraSection({ data }: WhyProsiraSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.03, 0.99]);

  return (
    <section
      id="why-prosira"
      ref={sectionRef}
      className="relative w-full overflow-x-clip border-b border-ink/12 bg-canvas-soft"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Column: 3D Modular Trade Hub Render */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#EAECEF] px-4 py-12 sm:px-8 sm:py-14 lg:col-span-6 lg:min-h-[720px] lg:px-12 lg:py-16">
          {/* Ghost vertical watermark */}
          <div
            aria-hidden="true"
            className="vertical-watermark absolute right-3 top-10 hidden font-display text-[120px] font-semibold leading-none tracking-[0.06em] text-white/70 lg:block"
          >
            {data.watermark}
          </div>

          <div className="relative z-10 min-w-0">
            <SectionEyebrow label={data.eyebrow} />
            <h2 className="mt-4 max-w-md break-words font-display text-[clamp(26px,3.8vw,50px)] font-semibold uppercase leading-[1.02] text-ink">
              {data.headline}
            </h2>
          </div>

          {/* 3D Trade Hub Image with scroll parallax & seamless light blend */}
          <motion.div
            style={{ y: imgY, scale: imgScale }}
            className="relative z-10 my-8 flex items-center justify-center will-change-transform lg:my-4"
          >
            <div className="relative w-full max-w-[560px]">
              <div
                aria-hidden="true"
                className="amber-bloom animate-amberPulse pointer-events-none absolute left-[38%] top-[44%] h-32 w-32 rounded-full sm:h-40 sm:w-40"
              />
              <img
                src="/assets/trade-hub.jpg"
                alt="Modular dark steel shipping container trade gateway illuminated with warm amber light"
                className="relative z-10 h-auto w-full select-none object-contain mix-blend-multiply"
                draggable={false}
              />
            </div>
          </motion.div>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-3">
            <span className="font-display text-[clamp(40px,5vw,68px)] font-normal leading-none text-amberx">
              {data.code}
            </span>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted sm:tracking-[0.18em]">
              DIGITAL-FIRST · EXIM READY
            </p>
          </div>
        </div>

        {/* Right Editorial Pillars Column */}
        <div className="frosted-pane flex flex-col justify-center border-t border-white/70 px-4 py-12 sm:px-8 sm:py-14 lg:col-span-6 lg:border-l lg:border-t-0 lg:px-14 lg:py-20">
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {data.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid grid-cols-12 items-start gap-3 py-5 transition-colors hover:bg-white/40 sm:gap-4 sm:px-3 sm:py-6"
              >
                <div className="col-span-3 sm:col-span-2">
                  <span className="font-display text-2xl font-normal text-amberx sm:text-3xl">
                    {pillar.index}
                  </span>
                </div>
                <div className="col-span-9 min-w-0 sm:col-span-8">
                  <h3 className="break-words font-display text-lg font-semibold text-ink sm:text-[22px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
                <div className="hidden justify-end sm:col-span-2 sm:flex">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45 transition-colors group-hover:text-amberx-deep">
                    {pillar.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
