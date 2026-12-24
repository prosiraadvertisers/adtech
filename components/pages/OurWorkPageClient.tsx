"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImageIcon,
  MapPin,
  Play,
  Share2,
  Star,
  Users,
  X,
} from "lucide-react";
import type { OurWorkPageData, WorkItem } from "@/data/our-work";
import { fetchPageApi } from "@/lib/api";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";

const monthMap: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function parseEventDate(dateStr: string): number {
  const clean = dateStr
    .toLowerCase()
    .replace(/,/g, " ")
    .replace(/&/g, " ")
    .replace(/\bto\b/g, " ")
    .replace(/(\d+)(st|nd|rd|th)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  const yearMatch = clean.match(/\b(20\d{2})\b/);
  if (!yearMatch) return 0;
  const year = Number(yearMatch[1]);
  const monthKey = Object.keys(monthMap).find((m) => clean.includes(m));
  const month = monthKey ? monthMap[monthKey] : 0;
  const dayMatch = clean.match(/\b(\d{1,2})\b/);
  const day = dayMatch ? Number(dayMatch[1]) : 1;
  return new Date(year, month, day).getTime();
}

/** Graceful architectural frame shown until the user adds their image inside public/our-work/ */
function SafeMediaImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="arch-grid flex h-full w-full flex-col items-center justify-center bg-canvas-deep px-6 text-center">
        <div className="flex h-11 w-11 items-center justify-center border border-ink/15 bg-canvas/80 text-ink/50">
          <ImageIcon className="h-5 w-5" />
        </div>
        <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70">
          Image Placeholder
        </p>
        <p className="mt-1 break-all font-mono text-[10px] text-amberx-deep">
          public{src}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
      loading="lazy"
    />
  );
}

function WorkCard({
  item,
  index,
  onOpen,
}: {
  item: WorkItem;
  index: number;
  onOpen: () => void;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const photos = item.photos ?? [];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photos.length > 0) {
      setPhotoIdx((p) => (p - 1 + photos.length) % photos.length);
    }
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photos.length > 0) {
      setPhotoIdx((p) => (p + 1) % photos.length);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      className="group flex h-full cursor-pointer flex-col border border-ink/12 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:border-amberx hover:bg-white hover:shadow-glass"
    >
      {/* Media Stage */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden border-b border-ink/12 ${
          item.video ? "bg-canvas-dark" : "bg-canvas-deep"
        }`}
      >
        {item.video ? (
          <>
            {item.poster && (
              <img
                src={item.poster}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
                loading="lazy"
              />
            )}
            {isPlaying ? (
              <video
                src={item.video}
                poster={item.poster}
                className="relative z-10 h-full w-full object-contain"
                playsInline
                controls
                autoPlay
                preload="metadata"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <div className="relative z-10 flex h-full w-full items-center justify-center">
                {item.poster ? (
                  <img
                    src={item.poster}
                    alt={item.eventName}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : (
                  <video
                    src={item.video}
                    className="h-full w-full object-contain"
                    playsInline
                    muted
                    preload="metadata"
                  />
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(true);
                  }}
                  aria-label={`Play ${item.eventName} video`}
                  className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-ink/75 text-amberx shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-amberx hover:bg-amberx hover:text-ink"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </button>
              </div>
            )}
          </>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={photoIdx}
              initial={{ opacity: 0.25, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.35 }}
              className="h-full w-full"
            >
              {photos[photoIdx] && (
                <SafeMediaImage
                  src={photos[photoIdx].url}
                  alt={item.eventName}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Top-left Index Badge & Top-right Category */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 border border-ink/15 bg-canvas/90 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-ink backdrop-blur-sm">
          {String(item.id).padStart(2, "0")}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 z-20 border border-amberx/50 bg-ink/85 px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-amberx backdrop-blur-sm">
          {item.category}
        </div>

        {/* Photo Slider Controls */}
        {!item.video && photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-ink/15 bg-canvas/90 text-ink opacity-90 transition-all hover:border-amberx hover:bg-amberx md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-ink/15 bg-canvas/90 text-ink opacity-90 transition-all hover:border-amberx hover:bg-amberx md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIdx(idx);
                  }}
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-1.5 transition-all ${
                    idx === photoIdx ? "w-5 bg-amberx" : "w-1.5 bg-ink/35"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberx-deep">
            {item.clientName}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold uppercase leading-tight text-ink sm:text-2xl">
            {item.eventName}
          </h3>

          {/* Meta Row */}
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-y border-ink/10 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-amberx-deep" />
              {item.eventDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amberx-deep" />
              {item.venue}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-amberx-deep" />
              {item.stalls} Stalls
            </span>
          </div>

          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-muted">
            {item.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-amberx-deep">
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <span className="h-[2px] w-6 bg-ink/15 transition-all duration-300 group-hover:w-12 group-hover:bg-amberx" />
        </div>
      </div>
    </motion.article>
  );
}

function WorkDetailModal({
  item,
  onClose,
}: {
  item: WorkItem;
  onClose: () => void;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = item.photos ?? [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const prev = () => {
    if (photos.length > 0) setPhotoIdx((p) => (p - 1 + photos.length) % photos.length);
  };
  const next = () => {
    if (photos.length > 0) setPhotoIdx((p) => (p + 1) % photos.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/65 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto border border-ink/20 bg-canvas shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-ink/12 bg-canvas/95 px-4 py-4 backdrop-blur-md sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="break-words font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amberx-deep sm:tracking-[0.18em]">
              {item.category} · {item.clientName}
            </p>
            <h2 className="mt-1 break-words font-display text-xl font-semibold uppercase text-ink sm:text-3xl">
              {item.eventName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/20 bg-white/70 text-ink transition-colors hover:border-amberx hover:bg-amberx"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 sm:p-8">
          {/* 16:9 Gallery Stage */}
          <div
            className={`relative aspect-[16/9] w-full overflow-hidden border border-ink/12 ${
              item.video ? "bg-canvas-dark" : "bg-canvas-deep"
            }`}
          >
            {item.video ? (
              <>
                {item.poster && (
                  <img
                    src={item.poster}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
                  />
                )}
                <video
                  src={item.video}
                  poster={item.poster}
                  className="relative z-10 h-full w-full object-contain"
                  loop
                  playsInline
                  controls
                  preload="metadata"
                />
              </>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={photoIdx}
                  initial={{ opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full"
                >
                  {photos[photoIdx] && (
                    <SafeMediaImage src={photos[photoIdx].url} alt={item.eventName} />
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {!item.video && photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous gallery photo"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ink/15 bg-canvas/90 text-ink transition-colors hover:border-amberx hover:bg-amberx"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next gallery photo"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ink/15 bg-canvas/90 text-ink transition-colors hover:border-amberx hover:bg-amberx"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {!item.video && photos.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden border-2 transition-all ${
                    idx === photoIdx ? "border-amberx" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <SafeMediaImage src={photo.url} alt={`${item.eventName} ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}

          {/* Details & Highlights */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-ink/12 pt-7 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
                Event Overview
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {item.description}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-ink/10 pt-4 text-sm text-ink">
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-amberx-deep" />
                  <span>{item.eventDate}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-amberx-deep" />
                  <span>{item.venue}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-amberx-deep" />
                  <span>{item.stalls} Stalls</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
                Key Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 text-amberx" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {item.youtubeLinks && item.youtubeLinks.length > 0 && (
                <div className="mt-6 space-y-2.5">
                  {item.youtubeLinks.map((yt, i) => (
                    <a
                      key={i}
                      href={yt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-ink/15 bg-white/70 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-amberx hover:bg-white"
                    >
                      <span>{yt.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-amberx-deep" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Results Grid */}
          <div className="mt-8 border-t border-ink/12 pt-7">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amberx-deep">
              Event Results
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              <div className="min-w-0 border border-ink/12 bg-white/70 p-3.5 sm:p-4">
                <Star className="h-4 w-4 text-amberx" />
                <p className="mt-2 break-words font-display text-xl font-semibold text-ink sm:text-2xl">
                  {item.results.satisfaction || "—"}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:tracking-[0.14em]">
                  Satisfaction
                </p>
              </div>
              <div className="min-w-0 border border-ink/12 bg-white/70 p-3.5 sm:p-4">
                <Users className="h-4 w-4 text-amberx" />
                <p className="mt-2 break-words font-display text-xl font-semibold text-ink sm:text-2xl">
                  {item.results.impact || "—"}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:tracking-[0.14em]">
                  Impact
                </p>
              </div>
              <div className="min-w-0 border border-ink/12 bg-white/70 p-3.5 sm:p-4">
                <Share2 className="h-4 w-4 text-amberx" />
                <p className="mt-2 break-words font-display text-xl font-semibold text-ink sm:text-2xl">
                  {item.results.media || "—"}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:tracking-[0.14em]">
                  Media Coverage
                </p>
              </div>
              <div className="min-w-0 border border-ink/12 bg-white/70 p-3.5 sm:p-4">
                <Heart className="h-4 w-4 text-amberx" />
                <p className="mt-2 break-words font-display text-xl font-semibold text-ink sm:text-2xl">
                  {item.results.social || "—"}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:tracking-[0.14em]">
                  Social Reach
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function OurWorkPageClient({
  initialData,
}: {
  initialData: OurWorkPageData;
}) {
  const [data, setData] = useState<OurWorkPageData>(initialData);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selected, setSelected] = useState<WorkItem | null>(null);

  useEffect(() => {
    let active = true;
    fetchPageApi<OurWorkPageData>("/api/our-work", initialData).then((fresh) => {
      if (active) setData(fresh);
    });
    return () => {
      active = false;
    };
  }, [initialData]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.events.map((e) => e.category)));
    return ["ALL", ...unique];
  }, [data.events]);

  const filteredEvents = useMemo(() => {
    const list = [...data.events].sort(
      (a, b) => parseEventDate(b.eventDate) - parseEventDate(a.eventDate)
    );
    if (activeCategory === "ALL") return list;
    return list.filter((e) => e.category === activeCategory);
  }, [data.events, activeCategory]);

  return (
    <>
      <PageHeaderBanner
        eyebrow={data.eyebrow}
        code={data.code}
        watermark={data.watermark}
        headline={data.headline}
        intro={data.intro}
      />

      {/* Portfolio Filter & Cards Grid — exact same container alignment as Navbar */}
      <section className="arch-grid border-b border-ink/12 bg-canvas-soft py-14 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
          {/* Category Filters */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-[2px] border px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? "border-ink bg-ink text-amberx"
                        : "border-ink/15 bg-white/60 text-ink/70 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Showing {String(filteredEvents.length).padStart(2, "0")} Projects
            </p>
          </div>

          {/* Responsive Cards Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredEvents.map((item, idx) => (
              <WorkCard
                key={item.id}
                item={item}
                index={idx}
                onOpen={() => setSelected(item)}
              />
            ))}
          </div>

          {/* Subtle back/explore link */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            <Link href="/" className="transition-colors hover:text-ink">
              ← Back to Home
            </Link>
            <span>Edit cards in data/our-work.ts</span>
          </div>
        </div>
      </section>

      {/* Dark Carbon CTA matching site theme */}
      <section className="relative overflow-hidden bg-canvas-dark py-20 text-white lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-amberx/20 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SectionEyebrow label={data.cta.eyebrow} inverted />
            <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,56px)] font-semibold uppercase leading-[1.0] text-white">
              {data.cta.headline}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              {data.cta.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ArchitecturalButton
                href={data.cta.primaryCta.href}
                label={data.cta.primaryCta.label}
                variant="light"
              />
              <ArchitecturalButton
                href={data.cta.secondaryCta.href}
                label={data.cta.secondaryCta.label}
                variant="ghostLight"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <WorkDetailModal item={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
