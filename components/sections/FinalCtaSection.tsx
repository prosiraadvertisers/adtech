"use client";

import { motion } from "framer-motion";
import type { FinalCtaContent } from "@/types/content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";

interface FinalCtaSectionProps {
  data: FinalCtaContent;
}

/**
 * Section 7 — Final Call To Action
 * Bold dark-carbon architectural slab contrasting against the light matte sections above,
 * accented with warm amber light bloom echoing the glowing container doors.
 */
export function FinalCtaSection({ data }: FinalCtaSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-canvas-dark py-24 text-white lg:py-32">
      {/* Subtle architectural grid lines on dark surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />

      {/* Warm ambient amber glow behind right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-amberx/20 blur-[110px]"
      />

      {/* Faint oversized background typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-6 select-none font-display text-[clamp(80px,15vw,210px)] font-semibold uppercase leading-none tracking-[0.04em] text-white/[0.03]"
      >
        2027
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-8"
        >
          <SectionEyebrow label={data.eyebrow} inverted />
          <h2 className="mt-5 break-words font-display text-[clamp(28px,5vw,66px)] font-semibold uppercase leading-[1.0] tracking-[-0.01em] text-white">
            {data.headline}
          </h2>
          <div className="mt-6 max-w-2xl space-y-3 text-sm leading-relaxed text-white/70 sm:text-base">
            {data.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <ArchitecturalButton
              href={data.primaryCta.href}
              label={data.primaryCta.label}
              variant="light"
            />
            <ArchitecturalButton
              href={data.secondaryCta.href}
              label={data.secondaryCta.label}
              variant="ghostLight"
            />
          </div>
        </motion.div>

        {/* Right subtle rotating ship/ring accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="hidden items-center justify-end lg:col-span-4 lg:flex"
        >
          <div className="relative w-full max-w-[340px]">
            <div className="animate-slowSpin">
              <img
                src="/assets/containers-ring.png"
                alt="Prosira connected trade ecosystem ring"
                className="h-auto w-full select-none object-contain opacity-90 drop-shadow-[0_0_48px_rgba(245,155,20,0.22)]"
                draggable={false}
              />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
