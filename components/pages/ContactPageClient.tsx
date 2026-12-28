"use client";

import { useEffect, useState } from "react";
import { Clock, Compass, Mail, MapPin, Phone } from "lucide-react";
import type { ContactPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

interface ContactPageClientProps {
  initialData: ContactPageData;
}

export function ContactPageClient({ initialData }: ContactPageClientProps) {
  const [data, setData] = useState<ContactPageData>(initialData);

  useEffect(() => {
    let active = true;
    fetchPageApi<ContactPageData>("/api/contact", initialData).then((fresh) => {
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

      <section className="arch-grid relative border-b border-ink/12 bg-canvas-soft py-14 lg:py-24">
<div className="mx-auto max-w-[1000px] px-4 sm:px-8 lg:px-12">          {/* Left Office Details */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="border border-ink/12 bg-white/65 p-5 backdrop-blur-sm sm:p-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
                {data.cityCode}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold uppercase text-ink">
                Prosira Headquarters
              </h2>

              <ul className="mt-6 space-y-5 text-sm text-ink-muted">
                <li className="flex min-w-0 items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      Email
                    </span>
                    <a
                      href={`mailto:${data.email}`}
                      className="break-all text-ink transition-colors hover:text-amberx-deep"
                    >
                      {data.email}
                    </a>
                  </div>
                </li>
                <li className="flex min-w-0 items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      Phone
                    </span>
                    <a
                      href={`tel:${data.phone}`}
                      className="break-words text-ink transition-colors hover:text-amberx-deep"
                    >
                      {data.phone}
                    </a>
                  </div>
                </li>
                <li className="flex min-w-0 items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      Address
                    </span>
                    <span className="break-words text-ink">{data.address}</span>
                  </div>
                </li>
                <li className="flex min-w-0 items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      Hours
                    </span>
                    <span className="break-words text-ink">{data.businessHours}</span>
                  </div>
                </li>
                <li className="flex min-w-0 items-start gap-3">
                  {/* <Compass className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" /> */}
                  <div className="min-w-0">
                    {/* <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                      Coordinates
                    </span>
                    <span className="break-words font-mono text-xs text-ink">
                      {data.coordinates}
                    </span> */}
                  </div>
                </li>
              </ul>
            </div>

            {/* Cohesive 3D Hub visual */}
            <div className="overflow-hidden border border-ink/12 bg-[#EAECEF] p-4">
              <img
                src="/assets/trade-hub.jpg"
                alt="Prosira Adtech modular trade hub"
                className="h-auto w-full object-contain mix-blend-multiply"
              />
            </div>
          </div>

          
        </div>
      </section>
    </>
  );
}
