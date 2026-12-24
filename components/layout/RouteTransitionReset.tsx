"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Ensures clean, predictable route transitions across Next.js App Router:
 *  - Disables browser automatic scroll restoration so reloads & Back/Forward never fight GSAP.
 *  - Kills lingering ScrollTriggers when switching routes.
 *  - Resets window scroll cleanly to top on route navigation (preserving hash jumps).
 *  - Triggers a clean ScrollTrigger.refresh() after layout settles.
 */
export function RouteTransitionReset() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const isInitialMount = prevPathRef.current === null;
    const isRouteChange = prevPathRef.current !== null && prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    if (isRouteChange) {
      // Kill any stale ScrollTriggers left from the previous page
      ScrollTrigger.getAll().forEach((st) => st.kill(true));
      ScrollTrigger.clearScrollMemory();

      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    }

    // Refresh ScrollTrigger measurements once layout/fonts stabilize
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (isRouteChange && window.location.hash) {
          const target = document.querySelector(window.location.hash);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
        ScrollTrigger.refresh(true);
      });
    });

    if (isInitialMount && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh(true);
      });
    }

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [pathname]);

  return null;
}
