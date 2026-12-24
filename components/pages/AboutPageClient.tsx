"use client";

import { useEffect, useState } from "react";
import type { AboutPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { CompassMapSection } from "@/components/sections/CompassMapSection";
import { WhyProsiraSection } from "@/components/sections/WhyProsiraSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface AboutPageClientProps {
  initialData: AboutPageData;
}

export function AboutPageClient({ initialData }: AboutPageClientProps) {
  const [data, setData] = useState<AboutPageData>(initialData);

  useEffect(() => {
    let active = true;
    fetchPageApi<AboutPageData>("/api/about", initialData).then((fresh) => {
      if (active) setData(fresh);
    });
    return () => {
      active = false;
    };
  }, [initialData]);

  return (
    <>
      <PageHeaderBanner
        eyebrow={data.eyebrow}
        code={data.code}
        watermark={data.watermark}
        headline={data.headline}
        intro={data.intro}
      />

      {/* Key Architectural Metrics Strip */}
      <section className="border-b border-ink/12 bg-canvas-soft">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4">
          {data.visionMetrics.map((m, idx) => (
            <div
              key={m.label}
              className={`border-ink/12 px-4 py-7 sm:px-8 sm:py-10 lg:px-12 ${
                idx % 2 === 0 ? "border-r" : "md:border-r"
              } ${idx < 2 ? "border-b md:border-b-0" : ""} ${
                idx === 3 ? "md:border-r-0" : ""
              }`}
            >
              <p className="font-display text-[clamp(28px,4.5vw,56px)] font-normal leading-none text-amberx">
                {m.value}
              </p>
              <p className="mt-3 break-words font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink sm:tracking-[0.18em]">
                {m.label}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <CompassMapSection data={data.philosophy} />
      {/* <WhyProsiraSection data={data.whyProsira} /> */}
      <FinalCtaSection data={data.finalCta} />
    </>
  );
}
