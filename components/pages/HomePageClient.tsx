"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import type { HomePageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { WhyProsiraSection } from "@/components/sections/WhyProsiraSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

const MaritimeScrollExperience = dynamic(
  () =>
    import("@/components/three/MaritimeScrollExperience").then(
      (module) => module.MaritimeScrollExperience,
    ),
);

interface HomePageClientProps {
  initialData: HomePageData;
}

export function HomePageClient({ initialData }: HomePageClientProps) {
  const pathname = usePathname();
  const [data, setData] = useState<HomePageData>(initialData);

  // Sync live data from dedicated /api/home endpoint without disturbing active 3D mount
  useEffect(() => {
    let active = true;
    fetchPageApi<HomePageData>("/api/home", initialData).then((fresh) => {
      if (active) setData(fresh);
    });
    return () => {
      active = false;
    };
  }, [initialData]);

  return (
    <>
      <MaritimeScrollExperience
        key={pathname}
        hero={data.hero}
        philosophy={data.philosophy}
        ecosystem={data.ecosystem}
      />
      <ApproachSection data={data.approach} />
      <WhyProsiraSection data={data.whyProsira} />
      <FinalCtaSection data={data.finalCta} />
    </>
  );
}
