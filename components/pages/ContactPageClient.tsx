"use client";

import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
        <div className="mx-auto max-w-[1100px] px-4 sm:px-8 lg:px-12">
          <div className="grid border border-ink/12 bg-white/65 backdrop-blur-sm lg:grid-cols-[0.82fr_1.18fr]">
            <div className="min-w-0 p-5 sm:p-7">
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
              </ul>
            </div>

            <div className="min-h-[380px] border-t border-ink/12 lg:min-h-[460px] lg:border-l lg:border-t-0">
              <iframe
                title="Prosira Adtech location at Patil Plaza, Swargate"
                src="https://www.google.com/maps?q=308%2C%20Patil%20Plaza%2C%20Mitra%20Mandal%20Chowk%2C%20Swargate%2C%20Pune%20411009&output=embed"
                className="h-full min-h-[380px] w-full border-0 lg:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
