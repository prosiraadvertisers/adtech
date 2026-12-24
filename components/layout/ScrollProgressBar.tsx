"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Crisp top amber scroll-progress bar.
 * Resets immediately to 0% on route navigation so progress never carries over between pages.
 */
export function ScrollProgressBar() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    let raf = 0;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <div
      style={{ transform: `scaleX(${progress})` }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-amberx will-change-transform"
      aria-hidden="true"
    />
  );
}
