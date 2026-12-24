"use client";

import { useEffect, useState } from "react";
import type { EcosystemPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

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

      <FinalCtaSection data={data.finalCta} />
    </>
  );
}
