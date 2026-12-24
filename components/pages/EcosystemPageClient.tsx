"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { EcosystemPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";

interface EcosystemPageClientProps {
  initialData: EcosystemPageData;
}

export function EcosystemPageClient({ initialData }: EcosystemPageClientProps) {
  const [data, setData] = useState<EcosystemPageData>(initialData);

  useEffect(() => {
    let active = true;
    fetchPageApi<EcosystemPageData>("/api/ecosystem", initialData).then((fresh) => {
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

      <EcosystemSection data={data.ecosystem} />

      {/* Detailed Platform Breakdown Cards */}
      <section className="arch-grid border-b border-ink/12 bg-canvas-soft py-16 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.ecosystem.platforms.map((platform) => (
              <div key={platform.id} id={platform.id} className="min-w-0 scroll-mt-24">
                <Tilt3DCard maxTilt={4} className="h-full">
                  <article className="flex h-full flex-col justify-between border border-ink/12 bg-white/75 p-5 backdrop-blur-sm sm:p-8 lg:p-9">
                    <div>
                      <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-5">
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amberx-deep">
                            {platform.code}
                          </span>
                          <h2 className="mt-1.5 break-words font-display text-2xl font-semibold uppercase text-ink sm:text-3xl">
                            {platform.name}
                          </h2>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                            {platform.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 font-display text-3xl font-normal leading-none text-amberx sm:text-4xl">
                          {platform.index}
                        </span>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                        {platform.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
                        {platform.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex min-w-0 items-center gap-2 border border-ink/10 bg-canvas/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink"
                          >
                            <Check className="h-3 w-3 shrink-0 text-amberx-deep" />
                            <span className="min-w-0 break-words">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <ArchitecturalButton
                        href="/contact"
                        label={`Inquire About ${platform.name}`}
                        variant="secondary"
                        className="w-full sm:w-auto"
                      />
                    </div>
                  </article>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection data={data.finalCta} />
    </>
  );
}
