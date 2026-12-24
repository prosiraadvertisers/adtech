"use client";

import { motion } from "framer-motion";
import { Compass, Cpu, GitBranch, Globe, Layers, Network } from "lucide-react";
import type { CapabilityItem, WhatWeDoContent } from "@/types/content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

interface WhatWeDoSectionProps {
  data: WhatWeDoContent;
}

const ICONS: Record<CapabilityItem["icon"], React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  layers: Layers,
  network: Network,
  cpu: Cpu,
  compass: Compass,
  gitBranch: GitBranch,
};

/**
 * Section 4 — What We Do ("Technology With Trade at Its Core.")
 * Hairline-bordered architectural matrix with mouse-reactive 3D tilt tiles.
 */
export function WhatWeDoSection({ data }: WhatWeDoSectionProps) {
  return (
    <section
      id="what-we-do"
      className="arch-grid relative w-full scroll-mt-24 border-b border-ink/12 bg-canvas-soft py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-ink/12 pb-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <SectionEyebrow label={data.eyebrow} />
            <h2 className="mt-4 break-words font-display text-[clamp(26px,4.2vw,56px)] font-semibold uppercase leading-[1.0] tracking-[-0.01em] text-ink">
              {data.headline}
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              {data.description}
            </p>
          </div>
        </div>

        {/* 6-Card 3D Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {data.items.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt3DCard maxTilt={5} className="h-full">
                  <article className="group relative flex h-full flex-col justify-between border border-ink/12 bg-white/60 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-amberx hover:bg-white/90 sm:p-7">
                    {/* Top amber corner accent tick */}
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-transparent transition-colors duration-300 group-hover:border-amberx"
                    />

                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-display text-3xl font-normal leading-none text-amberx">
                          {item.index}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-ink/12 bg-canvas/80 text-ink transition-colors duration-300 group-hover:border-amberx group-hover:bg-amberx group-hover:text-ink">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>

                      <h3 className="mt-7 font-display text-xl font-semibold text-ink sm:text-[22px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                      <span>{item.tag}</span>
                      <span className="h-1 w-6 bg-ink/15 transition-all duration-300 group-hover:w-10 group-hover:bg-amberx" />
                    </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
