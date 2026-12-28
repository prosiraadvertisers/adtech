"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import type { HeroContent } from "@/types/content";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";

interface HeroSectionProps {
  data: HeroContent;
}

/**
 * Section 1 — Hero (matches reference video frames 00:00.000 – 00:01.000).
 * Features:
 *  - Giant white ghost watermark behind navbar ("PROSIRA")
 *  - Top-right scrambling amber display code ("EXM")
 *  - Center-left editorial headline + copy + CTAs
 *  - Lower-left amber bracket code ("(26 P1)")
 *  - Right-side 3D stacked glowing containers with mouse-reactive tilt,
 *    scroll-linked parallax lift overlapping into the topographic map, and
 *    breathing amber volumetric light bloom.
 */
export function HeroSection({ data }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax for the hero containers & background watermark
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const containerY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const containerScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Mouse-driven 3D tilt values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 20,
  });
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 100,
    damping: 24,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="matte-grain arch-grid relative z-20 min-h-[100svh] w-full overflow-x-clip bg-canvas pt-20 sm:pt-24"
    >
      {/* Giant subtle white ghost watermark top-left (echoing "NLRTM" in video) */}
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[6%] z-0 select-none font-display text-[clamp(76px,15vw,210px)] font-semibold uppercase leading-[0.88] tracking-[0.04em] text-white/65"
      >
        {data.watermark}
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] max-w-[1600px] flex-col justify-between px-4 pb-10 sm:px-8 lg:px-12 lg:pb-12">
        {/* Top Row: Technical micro-eyebrow */}
        <div className="flex items-start justify-between gap-4 pt-2 sm:pt-4">
          <div className="mt-2 inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink/70 sm:text-[11px]">
            <span className="h-1.5 w-1.5 bg-amberx" />
            {/* <span>{data.eyebrow}</span> */}
          </div>
        </div>

        {/* Center Main Grid */}
        <div className="relative mt-6 grid flex-1 grid-cols-1 items-center gap-10 lg:mt-0 lg:grid-cols-12 lg:gap-6">
          {/* Left Content Column */}
          <div className="relative z-20 lg:col-span-6 lg:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6"
            >
              {/* Small vertical meta label on far left (like "WEEKLY CONTAINER SERVICES") */}
              <div className="sm:col-span-3">
                <p className="whitespace-pre-line font-mono text-[10px] font-medium uppercase leading-[1.6] tracking-[0.16em] text-ink-muted">
                  {data.sideLabel}
                </p>
              </div>

              {/* Headline & narrative */}
              <div className="sm:col-span-9">
                <h1 className="font-display text-[clamp(36px,4.8vw,64px)] font-semibold uppercase leading-[0.98] tracking-[-0.01em] text-ink">
                  {data.headline}
                </h1>
                <p className="mt-3 font-display text-[clamp(18px,2vw,24px)] font-medium text-ink/85">
                  {data.subheadline}
                </p>

                <div className="mt-5 space-y-3 max-w-[52ch] text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {data.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                  <ArchitecturalButton
                    href={data.primaryCta.href}
                    label={data.primaryCta.label}
                    variant="primary"
                  />
                  <ArchitecturalButton
                    href={data.secondaryCta.href}
                    label={data.secondaryCta.label}
                    variant="secondary"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Stacked Glowing Containers Stage */}
          <div className="stage-3d relative z-20 flex items-center justify-center lg:col-span-6 lg:justify-end">
            <motion.div
              style={{
                y: containerY,
                scale: containerScale,
                x: shiftX,
                rotateX: tiltX,
                rotateY: tiltY,
              }}
              initial={{ opacity: 0, y: 48, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[380px] sm:max-w-[480px] lg:-mb-16 lg:max-w-[580px] xl:max-w-[640px] will-change-transform"
            >
              {/* Soft breathing amber light blooms mimicking glowing open doors */}
              <div
                aria-hidden="true"
                className="amber-bloom animate-amberPulse pointer-events-none absolute left-[18%] top-[24%] h-36 w-36 rounded-full sm:h-48 sm:w-48"
              />
              <div
                aria-hidden="true"
                className="amber-bloom animate-amberPulse pointer-events-none absolute right-[12%] top-[46%] h-40 w-40 rounded-full [animation-delay:1.2s] sm:h-52 sm:w-52"
              />
              <div
                aria-hidden="true"
                className="amber-bloom animate-amberPulse pointer-events-none absolute bottom-[12%] left-[22%] h-32 w-32 rounded-full [animation-delay:2.1s] sm:h-40 sm:w-40"
              />

              {/* Ground contact shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 h-10 w-[72%] -translate-x-1/2 rounded-full bg-ink/25 blur-2xl"
              />

              {/* Gentle continuous 3D levitation */}
              <div className="animate-floatSlow">
                <img
                  src="/assets/containers-stack.png"
                  alt="Stacked dark corrugated shipping containers with glowing amber interiors representing Prosira digital trade infrastructure"
                  className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_32px_48px_rgba(20,21,23,0.34)]"
                  draggable={false}
                />
              </div>

              {/* Technical coordinate callout attached subtly in 3D space */}
              <div className="pointer-events-none absolute bottom-[8%] right-[2%] z-20 hidden border-l border-amberx bg-canvas/75 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ink backdrop-blur-sm sm:block">
                <span className="block text-amberx-deep">NODE · 01</span>
                <span className="block text-ink/75">GLOBAL TRADE HUB</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Technical Meta Strip (echoing "CARGO ON THE WATER" row) */}
        <div className="relative z-10 mt-10 border-t border-ink/12 pt-5 lg:mt-8 lg:max-w-[56%]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                {data.metaRowLabel}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:col-span-8">
              {data.metaColumns.map((col, ci) => (
                <ul key={ci} className="space-y-1">
                  {col.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
