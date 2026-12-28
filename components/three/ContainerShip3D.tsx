"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { RotateCcw, ZoomIn, ZoomOut, Move3d, LockOpen } from "lucide-react";

const MODEL_PATH = "/assets/model/container_ship.glb";
const MIN_CAMERA_DISTANCE = 10.8;
const DEFAULT_CAMERA_DISTANCE = 12.2;

export interface ContainerShip3DProps {
  /** Optional heading target in degrees triggered by N/E/S/W compass buttons. */
  headingDeg?: number;
  /** Optional increment token to force re-focusing camera to the chosen heading. */
  headingTrigger?: number;
  /** Optional external zoom trigger token (+/-) when rendering controls outside the canvas. */
  externalZoomToken?: { dir: -1 | 1; seq: number };
  /** Optional external reset trigger token when rendering controls outside the canvas. */
  externalResetTrigger?: number;
  /** Optional external touch-orbit override when rendering toggle outside the canvas. */
  externalTouchOrbit?: boolean;
  /** Show the built-in floating controls toolbar (disable when parent renders inline controls). */
  showControls?: boolean;
  /** Callback fired as the user orbits the 3D ship manually (0–359°). */
  onAzimuthChange?: (deg: number) => void;
  /** Enable/disable interactive pointer events (e.g. when faded out during scroll transitions). */
  interactive?: boolean;
  /** Allow mouse-wheel zooming directly on the canvas (disable inside scroll-driven home track). */
  allowWheelZoom?: boolean;
  /** Additional CSS classes for the outer container. */
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <img
            src="/assets/ship.png"
            alt="Container ship fallback"
            className="max-h-[65%] w-auto object-contain opacity-90 drop-shadow-[0_18px_28px_rgba(20,21,23,0.22)]"
            draggable={false}
          />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            Interactive 3D view unavailable on this device
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function ShipLoaderOverlay() {
  const { active, progress } = useProgress();
  if (!active && progress >= 100) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
      <div className="w-56 border border-ink/15 bg-canvas/90 px-5 py-4 backdrop-blur-md">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse bg-amberx" />
            Loading 3D Vessel
          </span>
          <span className="text-amberx-deep">{Math.round(progress)}%</span>
        </div>
        <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-ink/10">
          <div
            className="h-full bg-amberx transition-all duration-200"
            style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Loads the actual supplied GLB model, normalizes its scale/origin using Box3,
 * optimizes shadow/anisotropy settings, and centers it cleanly on the water plane.
 */

function NormalizedShipModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const { gl } = useThree();

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);

    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    const maxAniso = Math.min(
      isCoarsePointer ? 2 : 4,
      gl.capabilities.getMaxAnisotropy(),
    );

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const applyTexOpt = (mat: THREE.Material) => {
          const std = mat as THREE.MeshStandardMaterial;

          if (std.map) std.map.anisotropy = maxAniso;
          if (std.normalMap) std.normalMap.anisotropy = maxAniso;
          if (std.roughnessMap) std.roughnessMap.anisotropy = maxAniso;
          if (std.metalnessMap) std.metalnessMap.anisotropy = maxAniso;

          std.needsUpdate = true;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(applyTexOpt);
        } else if (mesh.material) {
          applyTexOpt(mesh.material);
        }
      }
    });

    // Calculate original model bounds
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, 0.001);

    // Increase visible ship size by approximately 30%
    const baseScale = 1 / radius;
    const scale = baseScale * 3.0;

    clone.scale.setScalar(scale);

    // Keep ship centered after scaling
    clone.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );

    clone.updateMatrixWorld(true);

    return clone;
  }, [scene, gl]);

  return <primitive object={normalizedScene} />;
}


interface CameraRigProps {
  headingDeg?: number;
  headingTrigger?: number;
  resetTrigger: number;
  zoomToken: { dir: -1 | 1; seq: number };
  onAzimuthChange?: (deg: number) => void;
  enableRotate: boolean;
  enableZoom: boolean;
}

/**
 * Interactive OrbitControls rig:
 *  - autoRotate={false} (strictly disabled as requested)
 *  - Mouse drag & 1-finger touch for 360° rotation
 *  - Scroll wheel (when allowWheelZoom is true) & pinch / button zoom
 *  - Resize-aware default camera framing so resizing desktop <-> mobile never clips the hull
 *  - Smooth one-shot camera easing when clicking N/E/S/W, Reset, or +/- Zoom
 */
function CameraRig({
  headingDeg,
  headingTrigger = 0,
  resetTrigger,
  zoomToken,
  onAzimuthChange,
  enableRotate,
  enableZoom,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();
  const desiredPosRef = useRef<THREE.Vector3 | null>(null);
  const userInteractedRef = useRef(false);
  const lastReportRef = useRef(0);
  const lastDegRef = useRef<number | null>(null);
  const tmpVecRef = useRef(new THREE.Vector3());
  const originRef = useRef(new THREE.Vector3(0, 0, 0));
  const { invalidate } = useThree();

  // Responsive default camera distance so the entire ship fits comfortably across 320px–2560px
  const getDefaultDistance = (w = size.width, h = size.height) => {
    const aspect = w / Math.max(1, h);
    const distance =
      aspect < 0.62
        ? 14.2
        : w < 480 || aspect < 0.78
          ? 12.2
          : w < 768 || aspect < 1.0
            ? 10.2
            : w < 1100
              ? 8.6
              : aspect > 2.0
                ? 7.2
                : 7.6;
    return Math.max(DEFAULT_CAMERA_DISTANCE, distance);
  };

  // Initial framing on mount / reset click
  useEffect(() => {
    const d = getDefaultDistance();
    const target = new THREE.Vector3(d * 0.62, d * 0.56, d * 0.62);
    if (resetTrigger === 0) {
      camera.position.copy(target);
      camera.lookAt(0, 0, 0);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
      desiredPosRef.current = null;
    } else {
      userInteractedRef.current = false;
      desiredPosRef.current = target;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetTrigger]);

  // Reframe automatically on viewport resize / device orientation change
  useEffect(() => {
    if (userInteractedRef.current) return;
    const d = getDefaultDistance(size.width, size.height);
    const dir = camera.position.length() > 0.01 ? camera.position.clone().normalize() : new THREE.Vector3(0.62, 0.56, 0.62).normalize();
    desiredPosRef.current = dir.multiplyScalar(d);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height]);

  // Smooth camera swing when user clicks N / E / S / W compass bearings
  useEffect(() => {
    if (headingTrigger === 0 || headingDeg === undefined) return;
    const d = getDefaultDistance();
    const rad = (headingDeg * Math.PI) / 180;
    desiredPosRef.current = new THREE.Vector3(
      Math.sin(rad) * d * 0.82,
      d * 0.52,
      Math.cos(rad) * d * 0.82
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headingTrigger]);

  // Button-driven smooth zoom (+/-)
  useEffect(() => {
    if (zoomToken.seq === 0) return;
    userInteractedRef.current = true;
    const cur = desiredPosRef.current ? desiredPosRef.current.clone() : camera.position.clone();
    const curDist = Math.max(0.1, cur.length());
    const factor = zoomToken.dir < 0 ? 0.82 : 1.22;
    const nextDist = Math.min(
      18.5,
      Math.max(MIN_CAMERA_DISTANCE, curDist * factor),
    );
    desiredPosRef.current = cur.normalize().multiplyScalar(nextDist);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomToken]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    // One-shot smooth camera glide for compass / reset / zoom buttons (never fights user drag!)
    if (desiredPosRef.current) {
      const alpha = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
      camera.position.lerp(desiredPosRef.current, alpha);
      controls.target.lerp(originRef.current, alpha);
      controls.update();
      if (camera.position.distanceTo(desiredPosRef.current) < 0.06) {
        desiredPosRef.current = null;
      } else {
        invalidate();
      }
    }

    // Throttled live azimuth readout synced with compass badge (only fires when integer degree changes)
    if (onAzimuthChange) {
      const now = performance.now();
      if (now - lastReportRef.current > 90) {
        lastReportRef.current = now;
        const az = controls.getAzimuthalAngle();
        const deg = Math.round((((az * 180) / Math.PI) % 360 + 360) % 360) % 360;
        if (deg !== lastDegRef.current) {
          lastDegRef.current = deg;
          onAzimuthChange(deg);
        }
      }
    }
    void tmpVecRef;
  });

  const handleStart = () => {
    userInteractedRef.current = true;
    desiredPosRef.current = null;
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      autoRotate={false}
      enableDamping
      dampingFactor={0.06}
      enableRotate={enableRotate}
      enableZoom={enableZoom}
      enablePan={false}
      rotateSpeed={0.78}
      zoomSpeed={0.85}
      minDistance={MIN_CAMERA_DISTANCE}
      maxDistance={18.5}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI * 0.49}
      onStart={handleStart}
    />
  );
}

/**
 * Reusable interactive React Three Fiber + Drei 3D viewer for the downloaded
 * container_ship.glb model. Transparent background blends seamlessly onto the
 * existing Prosira topographic map & compass design.
 *
 * Mobile scroll protection:
 *  - On coarse-pointer (touch) devices, vertical page scrolling works safely by default
 *    until the user taps "Orbit 3D", preventing scroll-trapping inside 3D sections.
 *  - On desktop (mouse), 360° drag rotation is always active; set allowWheelZoom={false}
 *    when embedded inside a ScrollTrigger section so page scrolling never gets hijacked.
 */
export function ContainerShip3D({
  headingDeg,
  headingTrigger = 0,
  externalZoomToken,
  externalResetTrigger = 0,
  externalTouchOrbit,
  showControls = true,
  onAzimuthChange,
  interactive = true,
  allowWheelZoom = true,
  className = "",
}: ContainerShip3DProps) {
  const [resetTrigger, setResetTrigger] = useState(0);
  const [zoomToken, setZoomToken] = useState<{ dir: -1 | 1; seq: number }>({
    dir: 1,
    seq: 0,
  });
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState(false);
  const contextListenersRef = useRef<{
    canvas: HTMLCanvasElement;
    lost: EventListener;
    restored: EventListener;
  } | null>(null);

  const effectiveReset = resetTrigger + externalResetTrigger;
  const effectiveZoom =
    externalZoomToken && externalZoomToken.seq > 0 ? externalZoomToken : zoomToken;

  useEffect(() => {
    let context: WebGL2RenderingContext | null = null;
    try {
      context = document.createElement("canvas").getContext("webgl2");
    } catch {
      setWebglAvailable(false);
      return;
    }

    if (context) {
      context.getExtension("WEBGL_lose_context")?.loseContext();
    }
    setWebglAvailable(context !== null);
  }, []);

  useEffect(() => {
    return () => {
      const listeners = contextListenersRef.current;
      if (!listeners) return;
      listeners.canvas.removeEventListener("webglcontextlost", listeners.lost);
      listeners.canvas.removeEventListener(
        "webglcontextrestored",
        listeners.restored,
      );
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: coarse)");
    const sync = () => setIsCoarse(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Reset touch-orbit lock when section becomes non-interactive
  useEffect(() => {
    if (!interactive && touchOrbitEnabled) {
      setTouchOrbitEnabled(false);
    }
  }, [interactive, touchOrbitEnabled]);

  const effectiveTouchOrbit =
    externalTouchOrbit !== undefined ? externalTouchOrbit : touchOrbitEnabled;
  const controlsActive = interactive && (!isCoarse || effectiveTouchOrbit);

  if (!webglAvailable) {
    return (
      <div className={`flex h-full w-full items-center justify-center ${className}`}>
        <img
          src="/assets/ship.png"
          alt="Cargo container ship"
          className="max-h-[65%] w-auto object-contain"
        />
        {!webglAvailable && (
          <p className="sr-only">Interactive 3D view unavailable on this device</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full select-none ${
        controlsActive
          ? "pointer-events-auto cursor-grab active:cursor-grabbing"
          : "pointer-events-none"
      } ${className}`}
      style={{ touchAction: "pan-y" }}
      onDoubleClick={() => {
        if (controlsActive) setResetTrigger((n) => n + 1);
      }}
    >
      <ModelErrorBoundary>
        <ShipLoaderOverlay />

        <Canvas
          frameloop="demand"
          shadows
          dpr={[1, 1.5]}
          camera={{ fov: 38, near: 0.1, far: 100, position: [4.6, 4.1, 4.6] }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => setContextLost(false);
            contextListenersRef.current = {
              canvas,
              lost: handleLost,
              restored: handleRestored,
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
            canvas.addEventListener(
              "webglcontextrestored",
              handleRestored,
              false,
            );
          }}
        >
          {/* Architectural studio daylight rig matching Prosira #E5E7E9 aesthetic */}
          <hemisphereLight args={["#FFFFFF", "#BFC5CC", 1.1]} />
          <ambientLight intensity={0.42} />
          <directionalLight
            position={[9, 14, 10]}
            intensity={1.9}
            color="#FFFBF2"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={2}
            shadow-camera-far={34}
            shadow-camera-left={-7}
            shadow-camera-right={7}
            shadow-camera-top={7}
            shadow-camera-bottom={-7}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-10, 6, -8]} intensity={0.85} color="#CFE0F5" />
          <pointLight position={[4, 2, -4]} intensity={4} distance={14} color="#F59B14" />

          {/* Procedural Lightformer reflections — zero external HDR CDN calls! */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.1}
              position={[0, 10, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[16, 10, 1]}
              color="#FFFFFF"
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[-10, 4, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 6, 1]}
              color="#D4E2F2"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[10, 3, 4]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 6, 1]}
              color="#FFE0AE"
            />
          </Environment>

          <Suspense fallback={null}>
            <NormalizedShipModel />
          </Suspense>

          <ContactShadows
            position={[0, -0.58, 0]}
            opacity={0.34}
            scale={12}
            blur={2.1}
            far={4}
            color="#141517"
          />

          <CameraRig
            headingDeg={headingDeg}
            headingTrigger={headingTrigger}
            resetTrigger={effectiveReset}
            zoomToken={effectiveZoom}
            onAzimuthChange={onAzimuthChange}
            enableRotate={controlsActive}
            enableZoom={controlsActive && allowWheelZoom}
          />
        </Canvas>
        {contextLost && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-canvas/90 p-6 text-center">
            <img
              src="/assets/ship.png"
              alt="Cargo container ship"
              className="max-h-[65%] w-auto object-contain"
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Restoring interactive 3D view
            </p>
          </div>
        )}
      </ModelErrorBoundary>

      {/* Subtle interactive controls: Zoom +/-, Reset, and touch scroll-safety toggle */}
      {showControls && interactive && (
        <div className="pointer-events-auto absolute bottom-3 right-3 z-30 flex flex-wrap items-center justify-end gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
          {isCoarse && (
            <button
              type="button"
              onClick={() => setTouchOrbitEnabled((prev) => !prev)}
              aria-label={touchOrbitEnabled ? "Unlock page scroll" : "Enable 3D orbit controls"}
              className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] backdrop-blur-sm transition-colors ${
                touchOrbitEnabled
                  ? "border-amberx bg-amberx text-ink"
                  : "border-ink/15 bg-white/85 text-ink hover:border-amberx"
              }`}
            >
              {touchOrbitEnabled ? (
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
              onClick={() => setZoomToken((t) => ({ dir: -1, seq: t.seq + 1 }))}
              aria-label="Zoom in 3D ship"
              className="flex h-6 w-6 items-center justify-center border-r border-ink/10 text-ink transition-colors hover:bg-amberx hover:text-ink"
            >
              <ZoomIn className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setZoomToken((t) => ({ dir: 1, seq: t.seq + 1 }))}
              aria-label="Zoom out 3D ship"
              className="flex h-6 w-6 items-center justify-center text-ink transition-colors hover:bg-amberx hover:text-ink"
            >
              <ZoomOut className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setResetTrigger((n) => n + 1)}
            aria-label="Reset 3D ship camera"
            className="inline-flex h-6 items-center gap-1.5 rounded-[2px] border border-ink/15 bg-white/85 px-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-sm transition-colors hover:border-amberx hover:bg-amberx hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      )}
    </div>
  );
}
