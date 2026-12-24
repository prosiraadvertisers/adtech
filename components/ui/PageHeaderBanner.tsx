"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface PageHeaderBannerProps {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
}

export function PageHeaderBanner({
  eyebrow,
  code,
  watermark,
  headline,
  intro,
}: PageHeaderBannerProps) {
  return (
    <section className="matte-grain arch-grid relative overflow-hidden border-b border-ink/12 bg-canvas pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[16%] select-none font-display text-[clamp(70px,14vw,200px)] font-semibold uppercase leading-none tracking-[0.04em] text-white/65"
      >
        {watermark}
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="min-w-0 max-w-3xl">
            <SectionEyebrow label={eyebrow} />
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 break-words font-display text-[clamp(28px,5.2vw,68px)] font-semibold uppercase leading-[0.98] tracking-[-0.01em] text-ink"
            >
              {headline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base"
            >
              {intro}
            </motion.p>
          </div>

          <div className="shrink-0 select-none font-display text-[clamp(44px,7vw,96px)] font-normal leading-none tracking-[0.02em] text-amberx">
            <ScrambleText text={code} triggerKey={1} speedMs={40} />
          </div>
        </div>
      </div>
    </section>
  );
}
