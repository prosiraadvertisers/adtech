import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "@/types/content";
import { ProsiraLogo } from "@/components/ui/ProsiraLogo";

interface FooterProps {
  config: SiteConfig;
}

export function Footer({ config }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-ink/15 bg-canvas text-ink">
      {/* Faint giant background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(84px,16vw,240px)] font-semibold leading-none tracking-[0.06em] text-white/60"
      >
        {config.shortName}
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-ink/12 pb-12 sm:gap-12 sm:pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="min-w-0 lg:col-span-4">
            <Link href="/" className="inline-flex flex-col items-start gap-2">
              <ProsiraLogo size={38} className="sm:hidden" />
              <ProsiraLogo size={42} className="hidden sm:block" />
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberx-deep">
                {config.contact.cityCode}
              </p>
            </Link>

            <p className="mt-5 font-display text-lg font-medium text-ink">
              {config.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-ink-muted">
              {config.description}
            </p>
          </div>

          {/* Media & Collaborate */}
          <div className="min-w-0 lg:col-span-2 lg:col-start-6">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
              <span className="h-1.5 w-1.5 shrink-0 bg-amberx" />
              Quick &amp; Links
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/media-collaborate"
                  className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Media &amp; Collaborate</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
              <li>
                <Link
                  href="/career"
                  className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Career</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
              <li>
                <Link
                  href="/our-team"
                  className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Our Team</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            </ul>
          </div>


          {/* Our Platforms */}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
              <span className="h-1.5 w-1.5 shrink-0 bg-amberx" />
              Our Platforms
            </h3>
            <ul className="space-y-2.5">
              {config.platformLinks.map((item) => (
                <li key={item.href}>
                  {item.target === "_blank" ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel={item.rel ?? "noopener noreferrer"}
                      className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>


          {/* Contact Details */}
          <div className="min-w-0 lg:col-span-3">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
              <span className="h-1.5 w-1.5 shrink-0 bg-amberx" />
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex min-w-0 items-start gap-2.5 transition-colors hover:text-ink"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <span className="min-w-0 break-all">{config.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${config.contact.phone}`}
                  className="flex min-w-0 items-start gap-2.5 transition-colors hover:text-ink"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                  <span className="min-w-0 break-words">{config.contact.phone}</span>
                </a>
              </li>
              <li className="flex min-w-0 items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amberx-deep" />
                <span className="min-w-0 break-words">{config.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-3 py-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:flex-row sm:items-center">
          <p className="break-words">{config.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
            {config.legalLinks.map((link, idx) => (
              <span key={link.href} className="inline-flex items-center gap-4 sm:gap-5">
                <Link
                  href={link.href}
                  className="whitespace-nowrap transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
                {idx === 0 && <span className="text-ink/25">|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
