"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  LockOpen,
  Move3d,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type {
  CompassBearing,
  EcosystemContent,
  HeroContent,
  PhilosophyContent,
} from "@/types/content";
import { buildMaritimeScene } from "@/components/three/buildMaritimeScene";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { ArchitecturalButton } from "@/components/ui/ArchitecturalButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

gsap.registerPlugin(ScrollTrigger);

const ContainerShip3D = dynamic(
  () =>
    import("@/components/three/ContainerShip3D").then((m) => m.ContainerShip3D),
  { ssr: false },
);

interface MaritimeScrollExperienceProps {
  hero: HeroContent;
  philosophy: PhilosophyContent;
  ecosystem: EcosystemContent;
}

/**
 * Responsive, artifact-free Three.js + GSAP ScrollTrigger cinematic showcase
 * built directly around the user's ACTUAL supplied assets:
 *  - Chapter 1 (0%–34%): containers-stack.png sweeping dynamically in X/Y/Z
 *  - Chapter 2 (34%–66%): 3D displaced topo-map-clean.jpg + large centered ship.png + GLSL wake
 *  - Chapter 3 (66%–100%): Clean, unobstructed rotating containers-ring.png in the left zone
 *    (top zone on mobile) — zero oversized torus rings, zero duplicated/overlapping container,
 *    zero text overlap with the frosted glass Ecosystem panel!
 */
export function MaritimeScrollExperience({
  hero,
  philosophy,
  ecosystem,
}: MaritimeScrollExperienceProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shipCompassRingRef = useRef<HTMLDivElement>(null);

  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const shipOverlayRef = useRef<HTMLDivElement>(null);
  const ecoOverlayRef = useRef<HTMLDivElement>(null);

  const [stageIndex, setStageIndex] = useState<0 | 1 | 2>(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeCardinal, setActiveCardinal] = useState<"N" | "E" | "S" | "W">(
    "N",
  );
  const [headingDeg, setHeadingDeg] = useState(0);
  const [shipHeadingTarget, setShipHeadingTarget] = useState(0);
  const [shipHeadingTrigger, setShipHeadingTrigger] = useState(0);
  const [shipZoomToken, setShipZoomToken] = useState<{
    dir: -1 | 1;
    seq: number;
  }>({
    dir: 1,
    seq: 0,
  });
  const [shipResetTrigger, setShipResetTrigger] = useState(0);
  const [shipTouchOrbit, setShipTouchOrbit] = useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const [activeEcoIdx, setActiveEcoIdx] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [shipRequested, setShipRequested] = useState(false);

  useEffect(() => {
    const handleRingWheel = (event: WheelEvent) => {
      if (stageIndex !== 1 || event.ctrlKey || event.deltaY === 0) return;

      const ring = shipCompassRingRef.current;
      if (!ring) return;

      const rect = ring.getBoundingClientRect();

      if (rect.width <= 0 || rect.height <= 0) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const radiusX = rect.width / 2;
      const radiusY = rect.height / 2;

      const dx = (event.clientX - centerX) / radiusX;
      const dy = (event.clientY - centerY) / radiusY;

      const isInsideRing = dx * dx + dy * dy <= 1;

      if (!isInsideRing) return;

      if (event.cancelable) {
        event.preventDefault();
      }

      setShipZoomToken((prev) => ({
        dir: event.deltaY > 0 ? 1 : -1,
        seq: prev.seq + 1,
      }));
    };

    window.addEventListener("wheel", handleRingWheel, {
      passive: false,
      capture: true,
    });

    return () => {
      window.removeEventListener("wheel", handleRingWheel, true);
    };
  }, [stageIndex]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: coarse)");
    const sync = () => setIsCoarsePointer(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (stageIndex !== 1 && shipTouchOrbit) setShipTouchOrbit(false);
  }, [stageIndex, shipTouchOrbit]);

  const pointerNormRef = useRef({ x: 0, y: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0 });
  const userShipYawTargetRef = useRef(0);
  const userShipYawCurrentRef = useRef(0);
  const ecoYawTargetRef = useRef(0);
  const ecoYawCurrentRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const lastDegRef = useRef(0);
  const lastCardinalRef = useRef<"N" | "E" | "S" | "W">("N");

  useEffect(() => {
    // Always reset ephemeral interaction refs fresh on mount
    pointerNormRef.current = { x: 0, y: 0 };
    pointerSmoothRef.current = { x: 0, y: 0 };
    userShipYawTargetRef.current = 0;
    userShipYawCurrentRef.current = 0;
    ecoYawTargetRef.current = 0;
    ecoYawCurrentRef.current = 0;
    scrollProgressRef.current = 0;
    lastDegRef.current = 0;
    lastCardinalRef.current = "N";

    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return;
    const maxPixelRatio = window.matchMedia("(pointer: coarse)").matches
      ? 1
      : 1.5;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let handles: ReturnType<typeof buildMaritimeScene> | null = null;
    try {
      handles = buildMaritimeScene(canvas);
    } catch {
      setWebglFailed(true);
      return;
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    const {
      scene,
      camera,
      renderer,
      depthFrameGroup,
      particles,
      heroGroup,
      heroAssetMat,
      heroShadowMat,
      heroGlowMats,
      heroSideFrame,
      seaGroup,
      seaMaterial,
      seaGridMat,
      shipGroup,
      shipHeadingPivot,
      shipAssetMat,
      shipShadowMat,
      wakeShaderMat,
      compassRingGroup,
      compassRingMat,
      ecosystemGroup,
      ringAssetPivot,
      ringAssetMat,
      ringShadowMat,
      ringCoreGlowMat,
    } = handles;

    // Aspect-aware viewport metrics so assets NEVER clip or overlap text at ANY screen size!
    const metrics = {
      isDesktop: window.innerWidth >= 1024,
      isSmallMobile: window.innerWidth < 420,
      visibleHalfW: 6,
      visibleHalfH: 3.6,
      heroStartX: 2.6,
      heroStartY: -0.1,
      heroStartScale: 0.9,
      ecoX: -3.0,
      ecoY: 0,
      ecoScale: 0.82,
      shipScale: 1.0,
    };

    const computeMetrics = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, maxPixelRatio),
      );
      renderer.setSize(w, h, false);

      const fovRad = (camera.fov * Math.PI) / 180;
      const camZ = 10.6;
      const halfH = camZ * Math.tan(fovRad / 2);
      const halfW = halfH * camera.aspect;
      // Match Navbar / overlay max-w-[1600px] coordinate width on ultrawide monitors (1920px–2560px+)
      const contentHalfW = halfW * (Math.min(w, 1600) / Math.max(1, w));

      // Use window.innerWidth for breakpoint matching so CSS media queries (lg: 1024px)
      // NEVER disagree with Three.js layout when a 15px desktop scrollbar is present!
      const vw = window.innerWidth || w;
      metrics.isDesktop = vw >= 1024;
      metrics.isSmallMobile = vw < 420;
      metrics.visibleHalfW = halfW;
      metrics.visibleHalfH = halfH;

      if (metrics.isDesktop) {
        // Chapter 1: Hero container framed strictly in the right half inside max-w-[1600px]
        metrics.heroStartX = contentHalfW * 0.52;
        metrics.heroStartY = -0.1;
        metrics.heroStartScale = Math.min(
          0.95,
          (contentHalfW * 0.44) / 2.55,
          (halfH * 0.72) / 3.4,
        );

        // Chapter 3: Ecosystem ring centered strictly between "OUR ECOSYSTEM" and "BRG"
        const topPadFrac = h < 760 ? 0.35 : 0.32;
        const bottomPadFrac = h < 760 ? 0.16 : 0.18;
        const bandTop = halfH * (1 - 2 * topPadFrac);
        const bandBottom = -halfH * (1 - 2 * bottomPadFrac);
        const bandH = Math.max(1.2, bandTop - bandBottom);
        const bandW = contentHalfW * 0.86;
        metrics.ecoX = -contentHalfW * 0.5;
        metrics.ecoY = (bandTop + bandBottom) / 2;
        metrics.ecoScale = Math.min(0.62, bandW / 6.1, (bandH * 0.94) / 6.1);

        // Chapter 2: Prominent, centered ship filling the compass comfortably
        metrics.shipScale = Math.min(1.02, (halfH * 1.55) / 5.1);
      } else {
        // Tablet & Mobile portrait: strict vertical bands so visuals NEVER collide with copy or Navbar!
        // Chapter 1: Copy sits cleanly at top (below navbar), container occupies lower open band above footer bar
        const heroTopStartFrac =
          vw >= 640 && h >= 820 ? 0.44 : h < 660 ? 0.6 : 0.55;
        const heroBottomPadFrac = 0.085;
        const hBandTop = halfH * (1 - 2 * heroTopStartFrac);
        const hBandBottom = -halfH * (1 - 2 * heroBottomPadFrac);
        const hBandH = Math.max(0.85, hBandTop - hBandBottom);
        metrics.heroStartX = 0;
        metrics.heroStartY = (hBandTop + hBandBottom) / 2;
        metrics.heroStartScale = Math.min(
          0.62,
          (halfW * 0.78) / 2.55,
          (hBandH * 0.94) / 6.8,
        );

        // Chapter 3: Navbar (~72px) -> open visual band -> bottom frosted glass panel (max 54svh)
        const ecoTopFrac = Math.min(0.16, 74 / Math.max(480, h));
        const ecoBottomFromTopFrac = vw >= 640 ? 0.48 : 0.45;
        const eBandTop = halfH * (1 - 2 * ecoTopFrac);
        const eBandBottom = halfH * (1 - 2 * ecoBottomFromTopFrac);
        const eBandH = Math.max(0.9, eBandTop - eBandBottom);
        metrics.ecoX = 0;
        metrics.ecoY = (eBandTop + eBandBottom) / 2;
        metrics.ecoScale = Math.min(
          0.46,
          (halfW * 1.76) / 6.1,
          (eBandH * 0.9) / 6.1,
        );

        metrics.shipScale = Math.min(0.76, (halfW * 1.45) / 3.8);
      }
    };
    computeMetrics();

    const ro = new ResizeObserver(computeMetrics);
    ro.observe(canvas);

    // Master scroll-driven state (100% bound to GSAP ScrollTrigger scrub)
    const st = {
      p: 0,
      camX: 0,
      camY: 0.4,
      camZ: 10.6,
      lookX: 0,
      lookY: 0,
      lookZ: 0,

      // Chapter 1: Hero container stack (fraction-based offsets mapped onto metrics!)
      heroOpacity: 1,
      heroMoveT: 0, // 0 = start position, 0.5 = center surge, 1 = dive away
      heroZ: 0,
      heroScaleMul: 1,
      heroRotX: 0.04,
      heroRotY: -0.16,
      heroRotZ: -0.02,
      heroGlow: 0.72,

      // Chapter 2: 3D displaced sea + centered ship
      seaOpacity: 0,
      seaY: -2.6,
      shipOpacity: 0,
      shipZ: 9.8,
      shipRoll: 0,
      shipScrollYaw: 0,
      compassOpacity: 0,

      // Chapter 3: Clean rotating container ring (NO oversized torus rings!)
      ecoOpacity: 0,
      ecoSlideY: -2.2,
      ringScaleMul: 0.72,
      ringRotX: 0.24,
      ringRotZ: -0.5,
    };

    const renderFrame = (timeSec: number) => {
      const p = st.p;
      scrollProgressRef.current = p;

      const motionScale = prefersReduced ? 0 : 1;
      pointerSmoothRef.current.x +=
        (pointerNormRef.current.x - pointerSmoothRef.current.x) * 0.075;
      pointerSmoothRef.current.y +=
        (pointerNormRef.current.y - pointerSmoothRef.current.y) * 0.075;

      const px = pointerSmoothRef.current.x * motionScale;
      const py = pointerSmoothRef.current.y * motionScale;

      camera.position.set(st.camX + px * 0.5, st.camY - py * 0.3, st.camZ);
      camera.lookAt(st.lookX + px * 0.08, st.lookY - py * 0.06, st.lookZ);

      depthFrameGroup.rotation.y = p * 0.48 + px * 0.03;
      particles.position.y = Math.sin(p * Math.PI * 2) * 0.65;

      // ---------------------------------------------------------------------
      // CHAPTER 1: Supplied containers-stack.png
      // ---------------------------------------------------------------------
      const showHero = st.heroOpacity > 0.01;
      heroGroup.visible = showHero;
      if (showHero) {
        let hx = metrics.heroStartX;
        let hy = metrics.heroStartY;
        if (st.heroMoveT <= 0.55) {
          const t = st.heroMoveT / 0.55;
          hx = metrics.heroStartX * (1 - t);
          hy = metrics.heroStartY + t * (metrics.isDesktop ? 0.3 : 0.9);
        } else {
          const t = (st.heroMoveT - 0.55) / 0.45;
          hx = 0;
          hy = (metrics.isDesktop ? 0.3 : 0.9) - t * 3.1;
        }
        heroGroup.position.set(hx, hy, st.heroZ);
        heroGroup.scale.setScalar(metrics.heroStartScale * st.heroScaleMul);
        heroGroup.rotation.set(
          st.heroRotX + py * 0.07,
          st.heroRotY + px * 0.12,
          st.heroRotZ,
        );
        heroAssetMat.opacity = st.heroOpacity;
        heroShadowMat.opacity = st.heroOpacity * 0.44;
        heroGlowMats.forEach((m, i) => {
          const pulse = prefersReduced
            ? 1
            : 0.92 + Math.sin(timeSec * 2.1 + i * 1.4) * 0.1;
          m.opacity = st.heroOpacity * st.heroGlow * pulse;
        });
        heroSideFrame.rotation.z = p * 0.35;
      }

      // ---------------------------------------------------------------------
      // CHAPTER 2: 3D displaced topo-map-clean.jpg + large centered ship.png
      // ---------------------------------------------------------------------
      const showSea = st.seaOpacity > 0.01 || st.shipOpacity > 0.01;
      seaGroup.visible = showSea;
      shipGroup.visible = showSea;
      if (showSea) {
        seaMaterial.opacity = st.seaOpacity;
        seaGridMat.opacity = st.seaOpacity * 0.13;
        seaGroup.position.y = st.seaY;

        shipGroup.position.set(0, -0.1, st.shipZ);
        shipGroup.scale.setScalar(metrics.shipScale);
        shipAssetMat.opacity = 0;
        shipShadowMat.opacity = 0;

        let diff = userShipYawTargetRef.current - userShipYawCurrentRef.current;
        diff = ((diff + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        userShipYawCurrentRef.current += diff * 0.085;

        shipHeadingPivot.rotation.y =
          st.shipScrollYaw + userShipYawCurrentRef.current;
        shipHeadingPivot.rotation.z = st.shipRoll + diff * 0.05;

        wakeShaderMat.uniforms.uTime.value = timeSec + p * 6.0;
        wakeShaderMat.uniforms.uOpacity.value = st.shipOpacity;

        compassRingMat.opacity = st.compassOpacity * 0.48;
        compassRingGroup.rotation.y = -p * 0.7;
      }

      // ---------------------------------------------------------------------
      // CHAPTER 3: PURE rotating containers-ring.png in left zone (top on mobile)
      // ---------------------------------------------------------------------
      const showEco = st.ecoOpacity > 0.01;
      ecosystemGroup.visible = showEco;
      if (showEco) {
        ecosystemGroup.position.set(
          metrics.ecoX,
          metrics.ecoY + st.ecoSlideY,
          0,
        );

        ecoYawCurrentRef.current +=
          (ecoYawTargetRef.current - ecoYawCurrentRef.current) * 0.085;

        ringAssetPivot.scale.setScalar(metrics.ecoScale * st.ringScaleMul);
        ringAssetPivot.rotation.set(
          st.ringRotX + py * 0.06,
          px * 0.08,
          st.ringRotZ + ecoYawCurrentRef.current,
        );
        ringAssetMat.opacity = st.ecoOpacity;
        ringShadowMat.opacity = st.ecoOpacity * 0.42;
        ringCoreGlowMat.opacity =
          st.ecoOpacity *
          (prefersReduced ? 0.65 : 0.65 + Math.sin(timeSec * 2.0) * 0.1);
      }

      renderer.render(scene, camera);
    };

    let lastStage: 0 | 1 | 2 = 0;
    let lastPct = -1;

    const ctx = gsap.context(() => {
      const isDesktopInit = window.innerWidth >= 1024;
      gsap.set(heroOverlayRef.current, {
        opacity: 1,
        y: 0,
        pointerEvents: "auto",
      });
      gsap.set(shipOverlayRef.current, {
        autoAlpha: 0,
        y: 32,
        pointerEvents: "none",
      });
      gsap.set(
        ecoOverlayRef.current,
        isDesktopInit
          ? { autoAlpha: 0, x: 42, y: 0, pointerEvents: "none" }
          : { autoAlpha: 0, x: 0, y: 28, pointerEvents: "none" },
      );

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          id: "prosira-main-3d",
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: prefersReduced ? true : 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            st.p = self.progress;
            const nextStage: 0 | 1 | 2 =
              self.progress < 0.34 ? 0 : self.progress < 0.66 ? 1 : 2;
            if (nextStage !== lastStage) {
              lastStage = nextStage;
              setStageIndex(nextStage);
              if (nextStage === 1) setShipRequested(true);
            }
            const pct = Math.round(self.progress * 100);
            if (pct !== lastPct) {
              lastPct = pct;
              setScrollPct(pct);
            }
          },
        },
      });

      // =====================================================================
      // CHAPTER 1 (0.00 -> 0.34): Hero Container sweep & camera dive
      // =====================================================================
      tl.to(
        st,
        {
          duration: 0.2,
          heroMoveT: 0.55,
          heroZ: 2.1,
          heroScaleMul: 1.12,
          heroRotX: 0.14,
          heroRotY: 0.22,
          heroRotZ: 0.03,
          heroGlow: 1.0,
          camY: 2.0,
          camZ: 8.8,
        },
        0.0,
      );

      if (heroOverlayRef.current) {
        tl.to(
          heroOverlayRef.current,
          {
            duration: 0.15,
            opacity: 0,
            y: -56,
            pointerEvents: "none",
            ease: "power2.in",
          },
          0.14,
        );
      }

      tl.to(
        st,
        {
          duration: 0.16,
          heroMoveT: 1.0,
          heroZ: -2.2,
          heroScaleMul: 0.32,
          heroRotX: 0.65,
          heroOpacity: 0,
          camX: 0,
          camY: 12.2,
          camZ: 7.4,
          lookY: -0.2,
          lookZ: -0.2,
        },
        0.19,
      );

      // =====================================================================
      // CHAPTER 2 (0.26 -> 0.66): Displaced 3D Strait + Large Centered Ship
      // =====================================================================
      tl.to(
        st,
        {
          duration: 0.14,
          seaOpacity: 1,
          seaY: -0.4,
          shipOpacity: 1,
          compassOpacity: 1,
          ease: "power2.out",
        },
        0.26,
      );

      tl.to(
        st,
        {
          duration: 0.22,
          shipZ: 0.0,
          shipScrollYaw: 0,
          shipRoll: 0.03,
          ease: "power3.out",
        },
        0.27,
      );

      if (shipOverlayRef.current) {
        tl.fromTo(
          shipOverlayRef.current,
          { autoAlpha: 0, y: 32 },
          {
            duration: 0.12,
            autoAlpha: 1,
            y: 0,
            pointerEvents: "auto",
            immediateRender: false,
            ease: "power2.out",
          },
          0.34,
        );
      }

      tl.to(
        st,
        {
          duration: 0.18,
          shipZ: -0.8,
          shipScrollYaw: 0.16,
          shipRoll: -0.02,
          camY: 10.6,
          camZ: 6.2,
          ease: "none",
        },
        0.48,
      );

      if (shipOverlayRef.current) {
        tl.to(
          shipOverlayRef.current,
          {
            duration: 0.1,
            autoAlpha: 0,
            y: -32,
            pointerEvents: "none",
            ease: "power2.in",
          },
          0.6,
        );
      }

      // =====================================================================
      // CHAPTER 3 (0.61 -> 1.00): Clean Pure Container Ring Rotation
      // =====================================================================
      tl.to(
        st,
        {
          duration: 0.16,
          seaOpacity: 0,
          seaY: -3.6,
          shipOpacity: 0,
          compassOpacity: 0,
          shipZ: -7.5,
          camX: 0,
          camY: 0.4,
          camZ: 10.6,
          lookX: 0,
          lookY: 0,
          lookZ: 0,
          ease: "power2.inOut",
        },
        0.61,
      );

      tl.to(
        st,
        {
          duration: 0.18,
          ecoOpacity: 1,
          ecoSlideY: 0,
          ringScaleMul: 1.0,
          ease: "power3.out",
        },
        0.66,
      );

      // Smooth, decisive pure 3D rotation of the container ring strictly tied to scroll!
      tl.to(
        st,
        {
          duration: 0.3,
          ringRotZ: Math.PI * 0.92,
          ringRotX: 0.08,
          ease: "none",
        },
        0.7,
      );

      if (ecoOverlayRef.current) {
        const isDesktopNow = window.innerWidth >= 1024;
        tl.fromTo(
          ecoOverlayRef.current,
          isDesktopNow
            ? { autoAlpha: 0, x: 42, y: 0 }
            : { autoAlpha: 0, x: 0, y: 28 },
          {
            duration: 0.14,
            autoAlpha: 1,
            x: 0,
            y: 0,
            pointerEvents: "auto",
            immediateRender: false,
            ease: "power2.out",
          },
          0.7,
        );
      }

      // Synchronize immediately on mount (handles reloads mid-scroll cleanly!)
      const triggerInstance = ScrollTrigger.getById("prosira-main-3d");
      if (triggerInstance) {
        ScrollTrigger.refresh(true);
        const initP = triggerInstance.progress || 0;
        st.p = initP;
        tl.progress(initP, true);
        const initStage: 0 | 1 | 2 = initP < 0.34 ? 0 : initP < 0.66 ? 1 : 2;
        lastStage = initStage;
        setStageIndex(initStage);
        if (initStage === 1) setShipRequested(true);
        setScrollPct(Math.round(initP * 100));
      }
    }, track);

    let rafId = 0;
    let isTrackVisible = true;
    let isPageVisible = !document.hidden;
    const t0 = performance.now();
    const loop = (now: number) => {
      if (!isTrackVisible || !isPageVisible) {
        rafId = 0;
        return;
      }
      renderFrame((now - t0) * 0.001);
      rafId = window.requestAnimationFrame(loop);
    };
    const startLoop = () => {
      if (rafId === 0 && isTrackVisible && isPageVisible) {
        rafId = window.requestAnimationFrame(loop);
      }
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isTrackVisible = entry.isIntersecting;
      if (isTrackVisible) startLoop();
      else if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    visibilityObserver.observe(track);
    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
      else if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    startLoop();

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost, false);
      ro.disconnect();
      ctx.revert();
      const stale = ScrollTrigger.getById("prosira-main-3d");
      if (stale) stale.kill(true);
      handles?.dispose();
    };
  }, []);

  const selectEcosystem = (idx: number) => {
    setActiveEcoIdx(idx);
    ecoYawTargetRef.current = (idx * Math.PI) / 2;
  };

  const steerToBearing = (b: CompassBearing) => {
    lastCardinalRef.current = b.cardinal;
    lastDegRef.current = b.angle;
    setActiveCardinal(b.cardinal);
    setHeadingDeg(b.angle);
    setShipHeadingTarget(b.angle);
    setShipHeadingTrigger((n) => n + 1);
    userShipYawTargetRef.current = (-b.angle * Math.PI) / 180;
  };

  const handleShipAzimuth = (deg: number) => {
    if (deg !== lastDegRef.current) {
      lastDegRef.current = deg;
      setHeadingDeg(deg);
    }
    const nextCardinal: "N" | "E" | "S" | "W" =
      deg >= 315 || deg < 45
        ? "N"
        : deg >= 45 && deg < 135
          ? "E"
          : deg >= 135 && deg < 225
            ? "S"
            : "W";
    if (nextCardinal !== lastCardinalRef.current) {
      lastCardinalRef.current = nextCardinal;
      setActiveCardinal(nextCardinal);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerNormRef.current = { x: nx, y: ny };

    if (scrollProgressRef.current > 0.32 && scrollProgressRef.current < 0.66) {
      const deg = ((Math.atan2(nx, -ny) * 180) / Math.PI + 360) % 360;
      userShipYawTargetRef.current = (-deg * Math.PI) / 180;
    }
  };

  const scrollToChapter = (fraction: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const maxScroll = Math.max(
      0,
      trackRef.current.offsetHeight - window.innerHeight,
    );
    window.scrollTo({
      top: docTop + maxScroll * fraction,
      behavior: "smooth",
    });
  };

  const activeInfo =
    philosophy.bearings.find((b) => b.cardinal === activeCardinal) ??
    philosophy.bearings[0];
  const activePlatform =
    ecosystem.platforms[activeEcoIdx] ?? ecosystem.platforms[0];

  const chapterLabels = [
    { label: "01 · CONTAINER", target: 0.0 },
    { label: "02 · VESSEL", target: 0.48 },
    { label: "03 · ECOSYSTEM", target: 0.92 },
  ];

  return (
    <section
      ref={trackRef}
      onPointerMove={handlePointerMove}
      className="relative w-full overflow-x-clip bg-canvas"
      style={{ height: "310vh" }}
      aria-label="Interactive 3D scroll showcase"
    >
      <div className="arch-grid matte-grain sticky top-0 h-[100svh] w-full overflow-hidden">
        {!webglFailed ? (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          />
        ) : (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-10">
            <img
              src={
                stageIndex === 0
                  ? "/assets/containers-stack.png"
                  : stageIndex === 1
                    ? "/assets/ship.png"
                    : "/assets/containers-ring.png"
              }
              alt="Prosira 3D trade showcase"
              className="max-h-[70vh] w-auto object-contain"
            />
          </div>
        )}

        {/* Right-edge Chapter Telemetry Rail (desktop xl+) */}
        <div className="absolute right-2.5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
          {chapterLabels.map((ch, idx) => {
            const active = stageIndex === idx;
            return (
              <button
                key={ch.label}
                type="button"
                onClick={() => scrollToChapter(ch.target)}
                aria-label={`Jump to ${ch.label}`}
                className={`group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] transition-colors ${
                  active ? "text-ink" : "text-ink/40 hover:text-ink/80"
                }`}
              >
                <span
                  className={`rounded-[2px] bg-canvas/85 px-1.5 py-0.5 backdrop-blur-sm transition-opacity ${
                    active
                      ? "opacity-0 group-hover:opacity-100 min-[1800px]:opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {ch.label}
                </span>
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    active ? "w-5 bg-amberx" : "w-3 bg-ink/25 group-hover:w-5"
                  }`}
                />
              </button>
            );
          })}
          <span className="mt-1 rounded-[2px] bg-canvas/80 px-1 font-mono text-[9px] tracking-[0.14em] text-amberx-deep backdrop-blur-sm">
            {scrollPct.toString().padStart(2, "0")}%
          </span>
        </div>

        {/* CHAPTER 1 OVERLAY: HERO — aligned on both sides to Navbar container */}
        <div ref={heroOverlayRef} className="absolute inset-0 z-20">
          <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-4 pb-4 pt-20 sm:px-8 sm:pb-7 sm:pt-24 lg:px-12 lg:pb-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-[8%] select-none font-display text-[clamp(48px,14vw,200px)] font-semibold uppercase leading-[0.86] tracking-[0.04em] text-white/65 sm:left-8 lg:left-12"
            >
              {hero.watermark}
            </div>

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="mt-1 sm:mt-2">
                {hero.eyebrow && <SectionEyebrow label={hero.eyebrow} />}
              </div>
            </div>

            <div className="relative z-10 mt-3 max-w-[540px] sm:mt-5 lg:my-auto lg:max-w-[540px] xl:max-w-[560px]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-5">
                <p className="hidden whitespace-pre-line font-mono text-[10px] font-medium uppercase leading-[1.6] tracking-[0.16em] text-ink-muted sm:col-span-3 sm:block">
                  {hero.sideLabel}
                </p>
                <div className="min-w-0 sm:col-span-9">
                  <h1 className="break-words font-display text-[clamp(26px,4.5vw,58px)] font-semibold uppercase leading-[0.98] tracking-[-0.01em] text-ink">
                    {hero.headline}
                  </h1>
                  <p className="mt-1.5 font-display text-[clamp(14px,1.8vw,22px)] font-medium text-ink/85 sm:mt-2">
                    {hero.subheadline}
                  </p>
                  <p className="mt-2 line-clamp-3 max-w-[44ch] text-[11px] leading-snug text-ink-muted sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                    {hero.paragraphs[0]}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
                    <ArchitecturalButton
                      href={hero.primaryCta.href}
                      label={hero.primaryCta.label}
                      variant="primary"
                    />
                    <button
                      type="button"
                      onClick={() => scrollToChapter(0.92)}
                      className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 bg-canvas/80 px-3.5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-ink backdrop-blur-sm transition-all hover:border-ink hover:bg-white/90 sm:px-5 sm:py-3.5 sm:text-[11px] sm:tracking-[0.14em]"
                    >
                      <span>{hero.secondaryCta.label}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-auto flex w-full flex-wrap items-end justify-between gap-2 border-t border-ink/12 pt-2.5 sm:pt-3 lg:pt-4">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink sm:text-[10px] sm:tracking-[0.16em]">
                <span className="!cursor-default pointer-events-none">
                  DIGITAL TRADE <span className="mx-1 text-amberx">|</span>{" "}
                  GLOBAL CONNECTIVITY{" "}
                  <span className="hidden sm:inline">
                    <span className="mx-1 text-amberx">|</span> EXIM TECH
                  </span>
                </span>
              </p>

              <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted sm:inline-flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amberx" />
                Scroll
              </span>
            </div>
          </div>
        </div>

        {/* CHAPTER 2 OVERLAY: INTERACTIVE R3F GLB CARGO SHIP & COMPASS — aligned on both sides to Navbar container */}
        <div
          ref={shipOverlayRef}
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
        >
          {/* Full-stage interactive React Three Fiber GLB ship viewer (replaces 2D ship.png!) */}
          <div className="absolute inset-0 z-0">
            {shipRequested && (
              <ContainerShip3D
                headingDeg={shipHeadingTarget}
                headingTrigger={shipHeadingTrigger}
                externalZoomToken={shipZoomToken}
                externalResetTrigger={shipResetTrigger}
                externalTouchOrbit={shipTouchOrbit}
                showControls={false}
                onAzimuthChange={handleShipAzimuth}
                interactive={stageIndex === 1}
                allowWheelZoom={false}
              />
            )}
          </div>

          <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-4 pb-4 pt-20 sm:px-8 sm:pb-7 sm:pt-24 lg:px-12 lg:pb-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <SectionEyebrow label={philosophy.eyebrow} />
                  <span className="rounded-[2px] border border-ink/15 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-ink backdrop-blur-sm">
                    HDG {headingDeg.toString().padStart(3, "0")}°
                  </span>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65 lg:inline">
                  DRAG 360° · USE +/− TO ZOOM · TAP N · E · S · W
                </span>
              </div>

              {/* Mobile-only clean top headline pair so the centered 3D ship is 100% unobstructed */}
              <div className="mt-3 flex items-start justify-between gap-4 sm:hidden">
                <h2 className="font-display text-[15px] font-medium uppercase leading-[1.06] tracking-[0.02em] text-white drop-shadow-[0_2px_12px_rgba(20,21,23,0.45)]">
                  {philosophy.headlineLeft.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="text-right font-display text-[15px] font-medium uppercase leading-[1.06] tracking-[0.02em] text-white drop-shadow-[0_2px_12px_rgba(20,21,23,0.45)]">
                  {philosophy.headlineRight.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="my-auto hidden justify-between gap-4 sm:flex sm:flex-row sm:items-center md:grid md:grid-cols-[1fr_auto_1fr]">
              <h2 className="self-center text-left font-display text-[clamp(18px,2.4vw,44px)] font-medium uppercase leading-[1.02] tracking-[0.02em] text-white drop-shadow-[0_2px_18px_rgba(20,21,23,0.34)] md:justify-self-start">
                {philosophy.headlineLeft.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              {/* Responsive compass ring framing the centered interactive 3D ship */}

              <div
                ref={shipCompassRingRef}
                className="pointer-events-none relative mx-auto h-[200px] w-[200px] sm:h-[240px] sm:w-[240px] md:h-[300px] md:w-[300px] lg:h-[360px] lg:w-[360px] xl:h-[420px] xl:w-[420px]"
              >
                {" "}
                {philosophy.bearings.map((b) => {
                  const pos: Record<"N" | "E" | "S" | "W", string> = {
                    N: "left-1/2 top-0 -translate-x-1/2",
                    S: "bottom-0 left-1/2 -translate-x-1/2",
                    W: "left-0 top-1/2 -translate-y-1/2",
                    E: "right-0 top-1/2 -translate-y-1/2",
                  };
                  const isActive = activeCardinal === b.cardinal;
                  return (
                    <button
                      key={b.cardinal}
                      type="button"
                      onClick={() => steerToBearing(b)}
                      aria-label={`Steer ship ${b.label}`}
                      className={`pointer-events-auto absolute flex h-10 w-10 items-center justify-center font-display text-[30px] font-medium leading-none drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)] transition-all duration-300 lg:h-11 lg:w-11 lg:text-[38px] xl:text-[44px] ${
                        pos[b.cardinal]
                      } ${
                        isActive
                          ? "scale-110 text-amberx drop-shadow-[0_0_16px_rgba(245,155,20,0.6)]"
                          : "text-amberx/80 hover:scale-105 hover:text-amberx"
                      }`}
                    >
                      {b.cardinal}
                    </button>
                  );
                })}
              </div>

              <p className="self-center text-right font-display text-[clamp(18px,2.4vw,44px)] font-medium uppercase leading-[1.02] tracking-[0.02em] text-white drop-shadow-[0_2px_18px_rgba(20,21,23,0.34)] md:justify-self-end">
                {philosophy.headlineRight.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {/* Inline 3D controls strip directly above the bottom info card — NEVER clipped! */}
              <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
                {isCoarsePointer && (
                  <button
                    type="button"
                    onClick={() => setShipTouchOrbit((prev) => !prev)}
                    aria-label={
                      shipTouchOrbit
                        ? "Unlock page scroll"
                        : "Enable 3D orbit controls"
                    }
                    className={`inline-flex h-6 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] backdrop-blur-sm transition-colors ${
                      shipTouchOrbit
                        ? "border-amberx bg-amberx text-ink"
                        : "border-ink/15 bg-white/85 text-ink hover:border-amberx"
                    }`}
                  >
                    {shipTouchOrbit ? (
                      <>
                        <LockOpen className="h-3 w-3" />
                        <span>Scroll Page</span>
                      </>
                    ) : (
                      <>
                        <Move3d className="h-3 w-3" />
                        <span>Orbit 3D</span>
                      </>
                    )}
                  </button>
                )}
                <div className="inline-flex items-center overflow-hidden rounded-[2px] border border-ink/15 bg-white/85 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setShipZoomToken((t) => ({ dir: -1, seq: t.seq + 1 }))
                    }
                    aria-label="Zoom in 3D ship"
                    className="flex h-6 w-6 items-center justify-center border-r border-ink/10 text-ink transition-colors hover:bg-amberx hover:text-ink"
                  >
                    <ZoomIn className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setShipZoomToken((t) => ({ dir: 1, seq: t.seq + 1 }))
                    }
                    aria-label="Zoom out 3D ship"
                    className="flex h-6 w-6 items-center justify-center text-ink transition-colors hover:bg-amberx hover:text-ink"
                  >
                    <ZoomOut className="h-3 w-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setShipResetTrigger((n) => n + 1)}
                  aria-label="Reset 3D ship camera"
                  className="inline-flex h-6 items-center gap-1.5 rounded-[2px] border border-ink/15 bg-white/85 px-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-sm transition-colors hover:border-amberx hover:bg-amberx hover:text-ink"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="pointer-events-auto grid grid-cols-1 gap-2.5 border border-ink/12 bg-canvas/90 p-3 backdrop-blur-md sm:grid-cols-12 sm:gap-4 sm:p-5">
                <div className="flex flex-col justify-between border-l-2 border-amberx pl-3 sm:col-span-5 sm:pl-3.5">
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-amberx-deep sm:text-[10px] sm:tracking-[0.18em]">
                      {activeInfo.label}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-ink sm:text-lg">
                      {activeInfo.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] text-ink-muted sm:line-clamp-none sm:text-xs">
                      {activeInfo.summary}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 md:hidden">
                    {philosophy.bearings.map((b) => (
                      <button
                        key={b.cardinal}
                        type="button"
                        onClick={() => steerToBearing(b)}
                        className={`h-7 w-7 rounded-[2px] border font-mono text-[10px] font-medium ${
                          activeCardinal === b.cardinal
                            ? "border-ink bg-ink text-amberx"
                            : "border-ink/20 text-ink/70"
                        }`}
                      >
                        {b.cardinal}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="hidden items-center sm:col-span-7 sm:flex">
                  <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                    <strong className="font-semibold text-ink">
                      {philosophy.title}
                    </strong>{" "}
                    {philosophy.paragraphs[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CHAPTER 3 OVERLAY: STRICT SPLIT LAYOUT — ALIGNED TO NAVBAR LOGO ACROSS ALL SCREENS */}
        <div
          id="ecosystem"
          ref={ecoOverlayRef}
          className="pointer-events-none absolute inset-0 z-20 scroll-mt-24 opacity-0"
        >
          {/* Full-bleed frosted glass backdrop for right half on desktop */}
          <div
            aria-hidden="true"
            className="frosted-pane pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 border-l border-ink/12 shadow-[-16px_0_48px_-24px_rgba(20,21,23,0.14)] lg:block"
          >
            <div className="vertical-watermark absolute right-3 top-20 select-none font-display text-[clamp(96px,11vw,152px)] font-semibold leading-[0.82] tracking-[0.02em] text-white/60">
              {ecosystem.watermarkYear}
            </div>
          </div>

          {/* Container matches Navbar exactly: max-w-[1600px] + px-4 sm:px-8 lg:px-12 */}
          <div className="relative z-10 mx-auto grid h-full w-full max-w-[1600px] grid-cols-1 lg:grid-cols-12 lg:px-12">
            {/* Left half (desktop): dedicated visual zone aligned exactly to the navbar logo */}
            <div className="hidden flex-col justify-between pb-8 pt-20 lg:col-span-6 lg:flex lg:pb-10 lg:pr-10 lg:pt-24">
              <div className="min-w-0">
                <SectionEyebrow label={ecosystem.eyebrow} />
                <h2 className="mt-3 select-none font-display text-[clamp(34px,4.6vw,68px)] font-semibold uppercase leading-[0.94] text-ink/90">
                  {ecosystem.displayTitle.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </div>

              <div className="pointer-events-auto flex items-end justify-between">
                <button
                  type="button"
                  onClick={() =>
                    selectEcosystem(
                      (activeEcoIdx + 1) % ecosystem.platforms.length,
                    )
                  }
                  className="group text-left focus:outline-none"
                >
                  <span className="block font-display text-[clamp(38px,4.5vw,66px)] font-normal leading-none text-amberx">
                    <ScrambleText
                      text={ecosystem.code}
                      triggerKey={activeEcoIdx}
                      speedMs={36}
                    />
                  </span>
                  <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {activePlatform.code} · ROTATE RING
                  </span>
                </button>
              </div>
            </div>

            {/* Right half (desktop) / Bottom half (mobile): aligns right edge to CONNECT button */}
            <div className="frosted-pane pointer-events-auto relative mt-auto flex max-h-[54svh] flex-col justify-between overflow-y-auto border-t border-ink/12 px-4 pb-4 pt-4 shadow-[-16px_0_48px_-24px_rgba(20,21,23,0.14)] sm:max-h-[50svh] sm:px-8 sm:py-6 lg:col-span-6 lg:mt-0 lg:h-full lg:max-h-full lg:overflow-y-auto lg:border-0 lg:bg-transparent lg:px-0 lg:pb-8 lg:pl-10 lg:pt-24 lg:shadow-none lg:backdrop-blur-none">
              <div className="relative z-10 min-w-0 max-w-lg">
                <p className="mb-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-amberx-deep lg:hidden">
                  {ecosystem.eyebrow}
                </p>
                <h3 className="break-words font-display text-[clamp(18px,2.5vw,34px)] font-semibold uppercase leading-[1.06] text-ink">
                  <span className="block">{ecosystem.headline}</span>
                  <span className="block">{ecosystem.subheadline}</span>
                </h3>
                <p className="mt-1.5 max-w-md text-[11px] leading-snug text-ink-muted sm:mt-2 sm:text-sm sm:leading-relaxed">
                  {ecosystem.description}
                </p>
              </div>

              {/* Clean vertical list on mobile, crisp 2x2 grid on sm/lg — 100% readable! */}
              <div className="relative z-10 mt-3 grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2 lg:mt-5">
                {ecosystem.platforms.map((platform, idx) => {
                  const isActive = idx === activeEcoIdx;
                  return (
                    <div
                      key={platform.id}
                      onMouseEnter={() => selectEcosystem(idx)}
                      onClick={() => selectEcosystem(idx)}
                      className={`group min-w-0 cursor-pointer border-b py-2 transition-colors sm:py-3 lg:py-3.5 ${
                        isActive
                          ? "border-amberx"
                          : "border-ink/15 hover:border-ink/40"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-lg font-normal leading-none sm:text-[28px] lg:text-[32px] ${
                            isActive ? "text-amberx-deep" : "text-ink/80"
                          }`}
                        >
                          {platform.index}
                        </span>
                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-amberx-deep">
                          {platform.code}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-1.5">
                        <h4 className="min-w-0 break-words font-display text-sm font-semibold normal-case tracking-[0.03em] text-ink sm:text-base">
                          {platform.name}
                        </h4>
                        <Link
                          href={platform.href}
                          aria-label={`Open ${platform.name}`}
                          className="shrink-0 text-ink/50 transition-colors group-hover:text-amberx-deep"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                        {platform.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-3 pt-1 lg:mt-4">
                <p className="hidden max-w-xs text-[11px] text-ink/60 sm:block">
                  {ecosystem.footnote}
                </p>
                <Link
                  href="/ecosystem"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-amberx-deep"
                >
                  {/* <span>Explore All Platforms</span> */}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
