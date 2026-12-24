"use client";

import { useEffect, useState } from "react";
import type { LegalPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

interface LegalPageClientProps {
  apiEndpoint: string;
  initialData: LegalPageData;
}

export function LegalPageClient({
  apiEndpoint,
  initialData,
}: LegalPageClientProps) {
  const [data, setData] = useState<LegalPageData>(initialData);

  useEffect(() => {
    let active = true;
    fetchPageApi<LegalPageData>(apiEndpoint, initialData).then((fresh) => {
      if (active) setData(fresh);
    });
    return () => {
      active = false;
    };
  }, [apiEndpoint, initialData]);

  return (
    <>
      <PageHeaderBanner
        eyebrow={data.eyebrow}
        code={data.code}
        watermark="LEGAL"
        headline={data.title}
        intro={data.intro}
      />

      <section className="bg-canvas-soft py-14 lg:py-24">
        <div className="mx-auto max-w-[960px] px-4 sm:px-8">
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            Last Updated: {data.updatedAt}
          </p>

          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {data.sections.map((section) => (
              <article key={section.index} className="py-7 sm:py-10">
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="shrink-0 font-display text-xl text-amberx sm:text-2xl">
                    {section.index}
                  </span>
                  <h2 className="min-w-0 break-words font-display text-xl font-semibold text-ink sm:text-2xl">
                    {section.heading}
                  </h2>
                </div>
                <div className="mt-4 space-y-3 pl-0 text-sm leading-relaxed text-ink-muted sm:pl-9 sm:text-[15px]">
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
