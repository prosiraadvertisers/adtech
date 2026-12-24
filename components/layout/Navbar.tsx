
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "@/types/content";
import { ProsiraLogo } from "@/components/ui/ProsiraLogo";

interface NavbarProps {
  config: SiteConfig;
}

export function Navbar({ config }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const allLinks = [...config.navLeft, ...config.navRight];

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? "border-b border-ink/10 bg-canvas/85 backdrop-blur-md"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-8 lg:px-12">
        {/* Left: Brand emblem */}
        <div className="flex min-w-0 items-center gap-6 lg:gap-8 xl:gap-14">
          <Link
            href="/"
            className="flex shrink-0 items-center focus:outline-none"
            aria-label={`${config.companyName} Home`}
          >
            <ProsiraLogo size={30} className="sm:hidden" />
            <ProsiraLogo size={34} className="hidden sm:block lg:hidden" />
            <ProsiraLogo size={36} className="hidden lg:block" />
          </Link>

          {/* Center-left micro links */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-9"
            aria-label="Primary left"
          >
            {config.navLeft.map((link) => {
              const active = pathname === link.href;

              return link.target === "_blank" ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel={link.rel || "noopener noreferrer"}
                  className={`relative whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors xl:tracking-[0.16em] ${active
                      ? "text-ink"
                      : "text-ink/65 hover:text-ink"
                    }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-amberx" />
                  )}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors xl:tracking-[0.16em] ${active
                      ? "text-ink"
                      : "text-ink/65 hover:text-ink"
                    }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-amberx" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Secondary links + dark action button */}
        <div className="flex shrink-0 items-center gap-5 lg:gap-6 xl:gap-9">
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-9"
            aria-label="Primary right"
          >
            {config.navRight.map((link) => {
              const active = pathname === link.href;

              return link.target === "_blank" ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel={link.rel || "noopener noreferrer"}
                  className={`relative whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors xl:tracking-[0.16em] ${active
                      ? "text-ink"
                      : "text-ink/65 hover:text-ink"
                    }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-amberx" />
                  )}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors xl:tracking-[0.16em] ${active
                      ? "text-ink"
                      : "text-ink/65 hover:text-ink"
                    }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-amberx" />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            href={config.navCta.href}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-[2px] bg-ink px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-amberx hover:text-ink lg:inline-flex"
          >
            <span>{config.navCta.label}</span>
          </Link>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-ink/15 bg-canvas/80 text-ink transition-colors hover:bg-ink hover:text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-ink/15 bg-canvas/95 backdrop-blur-lg sm:max-h-[calc(100svh-70px)] lg:hidden"
          >
            <nav
              className="flex flex-col px-4 py-5 sm:px-8 sm:py-6"
              aria-label="Mobile navigation"
            >
              {allLinks.map((link, idx) => {
                const active = pathname === link.href;

                const linkContent = (
                  <>
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 font-mono text-[10px] text-ink/40">
                        0{idx + 1}
                      </span>
                      <span className="truncate">{link.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50" />
                  </>
                );

                const className = `flex items-center justify-between border-b border-ink/10 py-3.5 font-display text-base font-medium uppercase tracking-[0.06em] transition-colors sm:text-lg ${active ? "text-amberx" : "text-ink"
                  }`;

                return link.target === "_blank" ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel={link.rel || "noopener noreferrer"}
                    className={className}
                  >
                    {linkContent}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={className}
                  >
                    {linkContent}
                  </Link>
                );
              })}

              <Link
                href={config.navCta.href}
                className="mt-6 flex items-center justify-center gap-2 rounded-[2px] bg-ink px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white"
              >
                <span>Connect With Prosira</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>

              <p className="mt-4 break-words text-center font-mono text-[10px] tracking-[0.12em] text-ink-muted">
                {config.contact.email} · {config.contact.phone}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
