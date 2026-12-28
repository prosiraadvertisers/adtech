"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { EcosystemContent } from "@/types/content";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface EcosystemSectionProps {
  data: EcosystemContent;
}

/**
 * Clean, zero-overlap Split Ecosystem Showcase (used on /ecosystem).
 * FIXED:
 *  - Moved the rotating containers-ring.png into its OWN dedicated left column (top zone on mobile)
 *    instead of absolutely positioning it behind the right frosted panel's text!
 *  - Removed any risk of text obstruction across desktop, tablet, and small mobile viewports.
 */
export function EcosystemSection({ data }: EcosystemSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ringSpinRef = useRef<HTMLDivElement>(null);
  const autoSpinDegRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const activePlatform = data.platforms[activeIndex] ?? data.platforms[0];
  const activeAngleRef = useRef(activePlatform.angleDeg);

  useEffect(() => {
    activeAngleRef.current = activePlatform.angleDeg;
  }, [activePlatform.angleDeg]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ringScrollRotate = useTransform(scrollYProgress, [0, 1], [-24, 68]);
  const ringScale = useTransform(scrollYProgress, [0, 0.35], [0.92, 1]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    let isVisible = false;
    let isPageVisible = !document.hidden;
    let last = performance.now();
    const loop = (now: number) => {
      if (!isVisible || !isPageVisible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      autoSpinDegRef.current = (autoSpinDegRef.current + dt * 4.6) % 360;
      if (ringSpinRef.current) {
        ringSpinRef.current.style.transform = `rotate(${(
          autoSpinDegRef.current +
          activeAngleRef.current * 0.45
        ).toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(loop);
    };
    const startLoop = () => {
      if (raf === 0 && isVisible && isPageVisible) {
        raf = window.requestAnimationFrame(loop);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startLoop();
      else if (raf !== 0) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    observer.observe(section);
    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
      else if (raf !== 0) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      if (raf !== 0) window.cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const cyclePlatform = () => {
    setActiveIndex((prev) => (prev + 1) % data.platforms.length);
  };

  const platformDestination = (platformId: string) => {
    switch (platformId) {
      case "doexim":
        return "https://www.doexim.com/";
      case "doexim-expo":
        return "https://www.doeximexpo.com/";
      case "doexim-network":
        return "https://www.doeximnetwork.com/";
      default:
        return "/";
    }
  };

  const isExternalPlatform = (platformId: string) => platformId !== "prosira-tech";

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="matte-grain relative z-20 w-full scroll-mt-24 overflow-x-clip border-b border-ink/12 bg-canvas"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* DEDICATED LEFT VISUAL ZONE: Rotating container ecosystem ring — ZERO text overlap! */}
        <div className="relative flex flex-col justify-between px-4 pb-8 pt-12 sm:px-8 lg:col-span-5 lg:min-h-[720px] lg:pl-12 lg:pr-10 lg:py-16">
          <div className="min-w-0">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              <span className="h-1.5 w-1.5 shrink-0 bg-amberx" />
              {data.eyebrow}
            </p>
            <h2 className="select-none break-words font-display text-[clamp(30px,4.5vw,66px)] font-semibold uppercase leading-[0.94] tracking-[0.01em] text-ink/90">
              {data.displayTitle.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Clean unobstructed spinning ring contained inside this column */}
          <motion.div
            style={{ scale: ringScale }}
            className="relative mx-auto my-8 flex w-full max-w-[260px] items-center justify-center sm:max-w-[360px] lg:max-w-[440px]"
          >
            <div
              aria-hidden="true"
              className="amber-bloom animate-amberPulse pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-56 sm:w-56"
            />
            <motion.div
              style={{ rotate: ringScrollRotate }}
              className="relative w-full will-change-transform"
            >
              <div
                ref={ringSpinRef}
                className="relative w-full cursor-pointer will-change-transform"
                onClick={cyclePlatform}
                title="Click to rotate through Prosira ecosystem platforms"
              >
                <img
                  src="/assets/containers-ring.png"
                  alt="Circular 3D ring of dark shipping containers with glowing amber doors symbolizing the connected Prosira EXIM ecosystem"
                  className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_28px_40px_rgba(20,21,23,0.26)]"
                  draggable={false}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Telemetry Control */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <button
              type="button"
              onClick={cyclePlatform}
              className="group text-left focus:outline-none"
              aria-label="Cycle ecosystem platform"
            >
              <span className="block font-display text-[clamp(34px,4.5vw,60px)] font-normal leading-none tracking-[0.02em] text-amberx transition-transform duration-300 group-hover:translate-x-1">
                <ScrambleText text={data.code} triggerKey={activeIndex} speedMs={36} />
              </span>
              <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                {activePlatform.code} · CLICK TO ROTATE
              </span>
            </button>

            <div className="min-w-0 border-l border-amberx pl-3 pb-1 text-left">
              {isExternalPlatform(activePlatform.id) ? (
                <a
                  href={platformDestination(activePlatform.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] font-semibold normal-case tracking-[0.14em] text-ink transition-colors hover:text-amberx-deep"
                >
                  {activePlatform.name}
                </a>
              ) : (
                <Link
                  href="/"
                  className="font-mono text-[10px] font-semibold normal-case tracking-[0.14em] text-ink transition-colors hover:text-amberx-deep"
                >
                  {activePlatform.name}
                </Link>
              )}
              <p className="mt-0.5 text-xs text-ink-muted">
                {activePlatform.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* DEDICATED RIGHT PANEL: Crisp high-contrast frosted glass — 100% readable! */}
        <div className="frosted-pane relative flex flex-col justify-between border-t border-ink/12 px-4 py-12 sm:px-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:px-12 lg:py-16">
          <div
            aria-hidden="true"
            className="vertical-watermark absolute right-3 top-10 hidden select-none font-display text-[clamp(96px,12vw,160px)] font-semibold leading-[0.82] tracking-[0.02em] text-white/60 lg:block"
          >
            {data.watermarkYear}
          </div>

          {/* Direct platform navigation replaces the former card grid */}
          <div className="relative z-10 mt-8 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
            {data.platforms.map((platform, idx) => {
              const isActive = idx === activeIndex;
              const content = (
                <div
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group cursor-pointer border-b py-5 transition-colors duration-300 ${
                    isActive ? "border-amberx" : "border-ink/15 hover:border-ink/40"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-display text-[clamp(28px,2.8vw,40px)] font-normal leading-none transition-colors ${
                        isActive ? "text-amberx-deep" : "text-ink/80"
                      }`}
                    >
                      {platform.index}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-amberx-deep">
                      {platform.code}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold normal-case tracking-[0.04em] text-ink">
                      {platform.name}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 text-ink/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amberx-deep" />
                  </div>
                </div>
              );

              return isExternalPlatform(platform.id) ? (
                <a
                  key={platform.id}
                  href={platformDestination(platform.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${platform.name}`}
                >
                  {content}
                </a>
              ) : (
                <Link key={platform.id} href="/" aria-label="Open Prosira homepage">
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
