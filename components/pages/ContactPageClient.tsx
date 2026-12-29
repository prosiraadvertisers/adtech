
"use client";

import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ContactPageData } from "@/types/content";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

interface ContactPageClientProps {
  initialData: ContactPageData;
}

export function ContactPageClient({
  initialData,
}: ContactPageClientProps) {
  const [data, setData] = useState<ContactPageData>(initialData);

  useEffect(() => {
    let active = true;

    fetchPageApi<ContactPageData>("/api/contact", initialData).then(
      (fresh) => {
        if (active) setData(fresh);
      }
    );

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

      <section className="arch-grid relative border-b border-ink/12 bg-canvas-soft py-10 sm:py-14 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10">

          {/* SECTION HEADING */}
          <div className="mb-8 sm:mb-10">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
              {data.cityCode}
            </p>

            <h2 className="mt-2 font-display text-2xl font-semibold uppercase text-ink sm:text-3xl">
              Connect With Prosira
            </h2>
          </div>

          {/* DETAILS + MAP */}
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

            {/* HEADQUARTERS DETAILS */}
            <div className="min-w-0 border border-ink/12 bg-white/75 p-5 shadow-sm backdrop-blur-sm sm:p-7 lg:p-8">

              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
                Headquarters
              </p>

              <h3 className="mt-2 font-display text-xl font-semibold uppercase text-ink sm:text-2xl">
                Prosira Adtech
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Get in touch with our team for advertising,
                marketing and business enquiries.
              </p>

              <ul className="mt-7 space-y-6 text-sm text-ink-muted sm:mt-9 sm:space-y-7">

                {/* EMAIL */}
                <li className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/10 bg-canvas-soft">
                    <Mail className="h-4 w-4 text-amberx-deep" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                      Email Address
                    </span>

                    <a
                      href={`mailto:${data.email}`}
                      className="break-all text-sm font-medium text-ink transition-colors hover:text-amberx-deep"
                    >
                      {data.email}
                    </a>
                  </div>
                </li>

                {/* PHONE */}
                <li className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/10 bg-canvas-soft">
                    <Phone className="h-4 w-4 text-amberx-deep" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                      Phone Number
                    </span>

                    <a
                      href={`tel:${data.phone}`}
                      className="break-words text-sm font-medium text-ink transition-colors hover:text-amberx-deep"
                    >
                      {data.phone}
                    </a>
                  </div>
                </li>

                {/* ADDRESS */}
                <li className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/10 bg-canvas-soft">
                    <MapPin className="h-4 w-4 text-amberx-deep" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                      Office Address
                    </span>

                    <span className="break-words text-sm leading-relaxed text-ink">
                      {data.address}
                    </span>
                  </div>
                </li>

                {/* BUSINESS HOURS */}
                <li className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/10 bg-canvas-soft">
                    <Clock className="h-4 w-4 text-amberx-deep" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                      Business Hours
                    </span>

                    <span className="break-words text-sm leading-relaxed text-ink">
                      {data.businessHours}
                    </span>
                  </div>
                </li>

              </ul>
            </div>

            {/* GOOGLE MAP */}
            <div className="flex min-h-[320px] min-w-0 flex-col border border-ink/12 bg-white p-2 shadow-sm sm:min-h-[400px] sm:p-3 lg:min-h-[500px]">

              <div className="flex items-center justify-between gap-3 px-2 py-3 sm:px-3">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-amberx-deep">
                    Our Location
                  </p>

                  <h3 className="mt-1 text-sm font-semibold uppercase text-ink sm:text-base">
                    Visit Our Headquarters
                  </h3>
                </div>

                <MapPin className="h-5 w-5 shrink-0 text-amberx-deep" />
              </div>

              <div className="min-h-[280px] flex-1 overflow-hidden sm:min-h-[350px]">
                <iframe
                  title="Prosira Adtech location at Patil Plaza, Swargate, Pune"
                  src="https://www.google.com/maps?q=308%2C%20Patil%20Plaza%2C%20Mitra%20Mandal%20Chowk%2C%20Swargate%2C%20Pune%20411009&output=embed"
                  className="h-full min-h-[280px] w-full border-0 sm:min-h-[350px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
