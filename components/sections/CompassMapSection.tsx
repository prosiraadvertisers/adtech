"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import type { CompassBearing, PhilosophyContent } from "@/types/content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const ContainerShip3D = dynamic(
  () =>
    import("@/components/three/ContainerShip3D").then((m) => m.ContainerShip3D),
  { ssr: false }
);

interface CompassMapSectionProps {
  data: PhilosophyContent;
}

/**
 * Interactive Topographic Sea Map & Compass (used on /about).
 * Powered by the GLB 3D container ship model using React Three Fiber + Drei:
 *  - Mouse drag & touch 360° rotation (with mobile scroll-safe toggle)
 *  - Scroll wheel, pinch, and button zoom
 *  - Smooth camera swing on N / E / S / W compass clicks (auto-rotation disabled)
 *  - Container-aligned headlines matching the Navbar logo and CTA edges on all screens
 */
export function CompassMapSection({ data }: CompassMapSectionProps) {
  const [activeCardinal, setActiveCardinal] = useState<"N" | "E" | "S" | "W">("N");
  const [headingDeg, setHeadingDeg] = useState<number>(0);
  const [headingTarget, setHeadingTarget] = useState<number>(0);
  const [headingTrigger, setHeadingTrigger] = useState<number>(0);
  const lastDegRef = useRef<number>(0);
  const lastCardinalRef = useRef<"N" | "E" | "S" | "W">("N");

  const handleAzimuthChange = (deg: number) => {
    if (deg !== lastDegRef.current) {
      lastDegRef.current = deg;
      setHeadingDeg(deg);
    }
    const n = ((deg % 360) + 360) % 360;
    const nextCardinal: "N" | "E" | "S" | "W" =
      n >= 315 || n < 45 ? "N" : n >= 45 && n < 135 ? "E" : n >= 135 && n < 225 ? "S" : "W";
    if (nextCardinal !== lastCardinalRef.current) {
      lastCardinalRef.current = nextCardinal;
      setActiveCardinal(nextCardinal);
    }
  };

  const handleSelectBearing = (bearing: CompassBearing) => {
    lastCardinalRef.current = bearing.cardinal;
    lastDegRef.current = bearing.angle;
    setActiveCardinal(bearing.cardinal);
    setHeadingDeg(bearing.angle);
    setHeadingTarget(bearing.angle);
    setHeadingTrigger((t) => t + 1);
  };

  const activeInfo =
    data.bearings.find((b) => b.cardinal === activeCardinal) ?? data.bearings[0];

  const cardinalPos: Record<"N" | "E" | "S" | "W", string> = {
    N: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    S: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    W: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
    E: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
  };

  return (
    <section
      id="philosophy"
      className="relative z-10 w-full overflow-x-clip bg-canvas-soft"
    >
      {/* Full-Bleed Topographic Map Stage hosting Interactive 3D GLB Ship */}
      <div className="relative h-[460px] min-h-[420px] w-full select-none overflow-hidden sm:h-[560px] lg:h-[min(740px,82svh)]">
        {/* Seamless 3D white topographic relief map */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/topo-map-clean.jpg"
            alt="Minimalist white 3D topographic relief sea map"
            className="h-full w-full object-cover object-center"
            draggable={false}
          />
          <div className="chart-grid pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-canvas/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas/85 to-transparent" />
        </div>

        {/* Centered circular amber compass ring with cardinal buttons pinned directly to its perimeter */}
        <div
          aria-hidden="false"
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amberx/45 sm:h-[320px] sm:w-[320px] lg:h-[420px] lg:w-[420px]"
        >
          {data.bearings.map((bearing) => {
            const isActive = activeCardinal === bearing.cardinal;
            return (
              <button
                key={bearing.cardinal}
                type="button"
                onClick={() => handleSelectBearing(bearing)}
                aria-label={`Orbit camera to ${bearing.label}: ${bearing.title}`}
                className={`pointer-events-auto absolute flex h-10 w-10 items-center justify-center rounded-full font-display text-[clamp(24px,3.6vw,48px)] font-normal leading-none transition-all duration-300 focus:outline-none sm:h-12 sm:w-12 lg:h-14 lg:w-14 ${
                  cardinalPos[bearing.cardinal]
                } ${
                  isActive
                    ? "scale-110 text-amberx drop-shadow-[0_0_16px_rgba(245,155,20,0.45)]"
                    : "text-amberx/75 hover:scale-105 hover:text-amberx"
                }`}
              >
                {bearing.cardinal}
              </button>
            );
          })}
        </div>

        {/* Interactive React Three Fiber + Drei GLB Container Ship Viewer */}
        <div className="absolute inset-0 z-20">
          <ContainerShip3D
            headingDeg={headingTarget}
            headingTrigger={headingTrigger}
            onAzimuthChange={handleAzimuthChange}
            interactive
            allowWheelZoom
          />
        </div>

        {/* Aligned overlay container matching Navbar (max-w-[1600px] + px-4 sm:px-8 lg:px-12) */}
        <div className="pointer-events-none absolute inset-0 z-30">
          <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-4 py-5 sm:px-8 sm:py-8 lg:px-12">
            {/* Top-left telemetry */}
            <div className="flex flex-wrap items-center gap-2.5">
              <SectionEyebrow label={data.eyebrow} />
              <span className="rounded-[2px] border border-ink/15 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-ink backdrop-blur-sm">
                HDG {headingDeg.toString().padStart(3, "0")}°
              </span>
            </div>

            {/* Left & Right Display Headlines — desktop/large-tablet positioned cleanly outside compass perimeter */}
            <div className="my-auto hidden items-center justify-between gap-6 md:grid md:grid-cols-[1fr_auto_1fr]">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="justify-self-start"
              >
                <h2 className="font-display text-[clamp(18px,2.5vw,44px)] font-medium uppercase leading-[1.02] tracking-[0.02em] text-white drop-shadow-[0_2px_18px_rgba(20,21,23,0.28)]">
                  {data.headlineLeft.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </motion.div>

              <div aria-hidden="true" className="w-[348px] lg:w-[460px]" />

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="justify-self-end text-right"
              >
                <p className="font-display text-[clamp(18px,2.5vw,44px)] font-medium uppercase leading-[1.02] tracking-[0.02em] text-white drop-shadow-[0_2px_18px_rgba(20,21,23,0.28)]">
                  {data.headlineRight.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </motion.div>
            </div>

            <div className="h-6" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Editorial Brand Philosophy Strip directly beneath the map */}
      <div className="border-y border-ink/12 bg-canvas">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-4 py-10 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-16">
          <div className="border-l-2 border-amberx pl-4 sm:pl-5 lg:col-span-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
              {activeInfo.label} · {headingDeg.toString().padStart(3, "0")}°
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium text-ink">
              {activeInfo.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {activeInfo.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {data.bearings.map((b) => (
                <button
                  key={b.cardinal}
                  type="button"
                  onClick={() => handleSelectBearing(b)}
                  className={`h-8 w-8 rounded-[2px] border font-mono text-[11px] font-medium transition-colors ${
                    activeCardinal === b.cardinal
                      ? "border-ink bg-ink text-amberx"
                      : "border-ink/15 bg-transparent text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {b.cardinal}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <h3 className="break-words font-display text-[clamp(22px,2.8vw,38px)] font-semibold leading-[1.1] text-ink">
              {data.title}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 text-sm leading-relaxed text-ink-muted md:grid-cols-3 md:text-[15px]">
              {data.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
