"use client";

import { useEffect, useState } from "react";
import type { ServicesPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface ServicesPageClientProps {
  initialData: ServicesPageData;
}

export function ServicesPageClient({ initialData }: ServicesPageClientProps) {
  const [data, setData] = useState<ServicesPageData>(initialData);

  useEffect(() => {
    let active = true;
    fetchPageApi<ServicesPageData>("/api/services", initialData).then((fresh) => {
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
      <WhatWeDoSection data={data.whatWeDo} />
      <ApproachSection data={data.approach} />
      <FinalCtaSection data={data.finalCta} />
    </>
  );
}
