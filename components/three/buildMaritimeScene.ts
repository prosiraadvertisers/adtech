import * as THREE from "three";

export interface MaritimeSceneHandles {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;

  // Subtle architectural background depth layer
  depthFrameGroup: THREE.Group;
  particles: THREE.Points;

  // Chapter 1: Supplied stacked glowing shipping containers (containers-stack.png)
  heroGroup: THREE.Group;
  heroAssetMat: THREE.MeshBasicMaterial;
  heroShadowMat: THREE.MeshBasicMaterial;
  heroGlowMats: THREE.SpriteMaterial[];
  heroSideFrame: THREE.Group;

  // Chapter 2: 3D displaced topographic map + supplied cargo ship (ship.png) + GLSL wake
  seaGroup: THREE.Group;
  seaMaterial: THREE.MeshStandardMaterial;
  seaGridMat: THREE.LineBasicMaterial;
  shipGroup: THREE.Group;
  shipHeadingPivot: THREE.Group;
  shipAssetMat: THREE.MeshBasicMaterial;
  shipShadowMat: THREE.MeshBasicMaterial;
  wakeShaderMat: THREE.ShaderMaterial;
  compassRingGroup: THREE.Group;
  compassRingMat: THREE.MeshBasicMaterial;

  // Chapter 3: Clean rotating supplied container ecosystem ring (containers-ring.png)
  // NO oversized orbital torus rings. NO intersecting duplicate container plane.
  ecosystemGroup: THREE.Group;
  ringAssetPivot: THREE.Group;
  ringAssetMat: THREE.MeshBasicMaterial;
  ringShadowMat: THREE.MeshBasicMaterial;
  ringCoreGlowMat: THREE.SpriteMaterial;

  dispose: () => void;
}

function createGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, innerHex);
    g.addColorStop(0.32, midHex);
    g.addColorStop(0.68, "rgba(245, 155, 20, 0.08)");
    g.addColorStop(1, "rgba(245, 155, 20, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    g.addColorStop(0, "rgba(20, 21, 23, 0.42)");
    g.addColorStop(0.55, "rgba(20, 21, 23, 0.14)");
    g.addColorStop(1, "rgba(20, 21, 23, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Physically displaces coastline vertices of the topographic relief map using luminance data
 * so the white layered landmasses rise cleanly out of the strait in genuine 3D.
 */
function applyTopographicRelief(
  geo: THREE.PlaneGeometry,
  image: HTMLImageElement
) {
  try {
    const sampleSize = 128;
    const c = document.createElement("canvas");
    c.width = sampleSize;
    c.height = sampleSize;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(image, 0, 0, sampleSize, sampleSize);
    const data = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const uv = geo.attributes.uv as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const u = Math.min(1, Math.max(0, uv.getX(i)));
      const v = Math.min(1, Math.max(0, 1 - uv.getY(i)));
      const px = Math.min(sampleSize - 1, Math.floor(u * (sampleSize - 1)));
      const py = Math.min(sampleSize - 1, Math.floor(v * (sampleSize - 1)));
      const idx = (py * sampleSize + px) * 4;
      const lum =
        (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;

      // Keep shipping channel flat & clean while coastlines lift smoothly in 3D relief
      const dx = (u - 0.5) * 2;
      const dy = (v - 0.5) * 2;
      const centerMask = Math.min(1, Math.max(0, (Math.hypot(dx, dy) - 0.46) / 0.42));
      const height = Math.max(0, lum - 0.72) * 4.8 * centerMask;
      pos.setZ(i, height);
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
  } catch {
    // Keep map flat if offscreen read fails
  }
}

/**
 * Clean, artifact-free Three.js scene showcasing the user's ACTUAL supplied assets:
 *   1. /assets/containers-stack.png (Chapter 1 hero centerpiece)
 *   2. /assets/topo-map-clean.jpg   (Chapter 2 3D displaced strait relief)
 *   3. /assets/ship.png             (Chapter 2 dominant centered cargo ship)
 *   4. /assets/containers-ring.png  (Chapter 3 pure rotating container ecosystem ring —
 *                                    NO oversized torus rings, NO duplicate inner container!)
 */
export function buildMaritimeScene(canvas: HTMLCanvasElement): MaritimeSceneHandles {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const maxPixelRatio = isCoarsePointer ? 1 : 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#E5E7E9");
  scene.fog = new THREE.Fog("#E5E7E9", 22, 50);

  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);
  camera.position.set(0, 0.6, 10.2);

  // Subtle architectural lighting for the 3D displaced coastlines
  const hemi = new THREE.HemisphereLight("#FFFFFF", "#C0C5CC", 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight("#FFFBF4", 1.55);
  keyLight.position.set(-9, 14, 11);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight("#D2E2F5", 0.75);
  rimLight.position.set(10, 6, -9);
  scene.add(rimLight);

  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(
    isCoarsePointer ? 2 : 4,
    renderer.capabilities.getMaxAnisotropy(),
  );
  const loadAssetTex = (path: string) => {
    const tex = loader.load(path);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  };

  const stackTex = loadAssetTex("/assets/containers-stack.png");
  const shipTex = loadAssetTex("/assets/ship.png");
  const ringTex = loadAssetTex("/assets/containers-ring.png");
  const glowTex = createGlowTexture("rgba(255,190,72,0.8)", "rgba(245,155,20,0.36)");
  const shadowTex = createShadowTexture();

  // =========================================================================
  // GLOBAL SUBTLE DEPTH PARALLAX LAYER
  // =========================================================================
  const depthFrameGroup = new THREE.Group();
  const pCount = 85;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: "#F59B14",
    size: 0.065,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(pGeo, pMat);
  depthFrameGroup.add(particles);
  scene.add(depthFrameGroup);

  // =========================================================================
  // CHAPTER 1: USER'S ACTUAL STACKED CONTAINERS (containers-stack.png)
  // =========================================================================
  const heroGroup = new THREE.Group();

  const heroAssetMat = new THREE.MeshBasicMaterial({
    map: stackTex,
    transparent: true,
    depthWrite: true,
    alphaTest: 0.02,
    toneMapped: false,
    side: THREE.DoubleSide,
  });

  const heroPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 6.8), heroAssetMat);
  heroGroup.add(heroPlane);

  const heroShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const heroShadow = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.0), heroShadowMat);
  heroShadow.rotation.x = -Math.PI / 2;
  heroShadow.position.set(0.2, -3.15, -0.3);
  heroGroup.add(heroShadow);

  // Three warm amber door light halos aligned to the actual open doors
  const heroGlowMats: THREE.SpriteMaterial[] = [];
  const doorPositions: [number, number, number, number][] = [
    [-0.95, 1.5, -0.25, 2.8],
    [1.15, 0.05, -0.25, 3.0],
    [-0.85, -1.55, -0.25, 2.7],
  ];
  for (const [gx, gy, gz, gs] of doorPositions) {
    const gm = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sp = new THREE.Sprite(gm);
    sp.position.set(gx, gy, gz);
    sp.scale.set(gs, gs, 1);
    heroGroup.add(sp);
    heroGlowMats.push(gm);
  }

  // Subtle amber architectural corner framing ticks
  const heroSideFrame = new THREE.Group();
  const bracketMat = new THREE.LineBasicMaterial({
    color: "#F59B14",
    transparent: true,
    opacity: 0.52,
  });
  const makeCorner = (x: number, y: number, sx: number, sy: number) => {
    const len = 0.5;
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x + sx * len, y, -0.45),
        new THREE.Vector3(x, y, -0.45),
        new THREE.Vector3(x, y + sy * len, -0.45),
      ]),
      bracketMat
    );
  };
  heroSideFrame.add(
    makeCorner(-2.1, 2.7, 1, -1),
    makeCorner(2.2, 2.7, -1, -1),
    makeCorner(-2.1, -2.7, 1, 1),
    makeCorner(2.2, -2.7, -1, 1)
  );
  heroGroup.add(heroSideFrame);
  scene.add(heroGroup);

  // =========================================================================
  // CHAPTER 2: 3D DISPLACED TOPOGRAPHIC MAP + LARGE CENTERED CARGO SHIP
  // =========================================================================
  const seaGroup = new THREE.Group();
  const seaGeo = new THREE.PlaneGeometry(34, 34, 96, 96);
  const seaMaterial = new THREE.MeshStandardMaterial({
    color: "#F2F3F5",
    roughness: 0.84,
    metalness: 0.04,
    transparent: true,
    opacity: 0,
  });

  const topoTex = loader.load("/assets/topo-map-clean.jpg", (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
    loaded.anisotropy = maxAniso;
    seaMaterial.map = loaded;
    seaMaterial.needsUpdate = true;
    if (loaded.image instanceof HTMLImageElement) {
      applyTopographicRelief(seaGeo, loaded.image);
    }
  });

  const seaMesh = new THREE.Mesh(seaGeo, seaMaterial);
  seaMesh.rotation.x = -Math.PI / 2;
  seaGroup.add(seaMesh);

  const seaGridMat = new THREE.LineBasicMaterial({
    color: "#141517",
    transparent: true,
    opacity: 0,
  });
  const gridGroup = new THREE.Group();
  for (let i = -12; i <= 12; i += 4) {
    gridGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-16, 0.05, i),
          new THREE.Vector3(16, 0.05, i),
        ]),
        seaGridMat
      ),
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(i, 0.05, -16),
          new THREE.Vector3(i, 0.05, 16),
        ]),
        seaGridMat
      )
    );
  }
  seaGroup.add(gridGroup);
  seaGroup.visible = false;
  scene.add(seaGroup);

  // Cargo Ship Group — larger, prominent, perfectly centered at pivot (0,0,0)!
  const shipGroup = new THREE.Group();
  const shipHeadingPivot = new THREE.Group();
  shipGroup.add(shipHeadingPivot);

  const wakeShaderMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        // Wake originates right beneath the ship stern (ship faces -Z / top of UV)
        float dy = 0.64 - vUv.y;
        float alpha = 0.0;
        vec3 col = vec3(1.0);

        if (dy > 0.0) {
          float armWidth = 0.05 + dy * 0.66;
          float armDist = abs(abs(x) - armWidth);
          float vArm = smoothstep(0.085, 0.0, armDist) * smoothstep(0.68, 0.02, dy);

          float wave = sin(dy * 50.0 - uTime * 3.8);
          float foam = smoothstep(0.35, 1.0, wave) * smoothstep(armWidth + 0.04, 0.0, abs(x)) * smoothstep(0.58, 0.04, dy);

          alpha = (vArm * 0.72 + foam * 0.34);
        }

        // Subtle expanding compass sonar pulse centered on the ship
        float r = length(vec2(x * 0.85, (vUv.y - 0.55) * 1.1));
        float pulseR = fract(uTime * 0.25) * 0.82;
        float sonar = smoothstep(0.018, 0.0, abs(r - pulseR)) * (1.0 - pulseR / 0.82) * 0.42;
        if (sonar > 0.01) {
          col = mix(col, vec3(0.96, 0.61, 0.08), sonar * 1.6);
          alpha = max(alpha, sonar);
        }

        gl_FragColor = vec4(col, clamp(alpha * uOpacity, 0.0, 0.85));
      }
    `,
  });

  const wakePlane = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 12.2), wakeShaderMat);
  wakePlane.rotation.x = -Math.PI / 2;
  wakePlane.position.set(0, 0.09, 1.9);
  shipHeadingPivot.add(wakePlane);

  const shipShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const shipShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 10.4), shipShadowMat);
  shipShadow.rotation.x = -Math.PI / 2;
  shipShadow.position.set(0.3, 0.14, 0.2);
  shipHeadingPivot.add(shipShadow);

  // Old 2D ship.png plane replaced by interactive React Three Fiber GLB model (ContainerShip3D).
  // Kept hidden cleanly so only the real 3D GLB ship renders inside the compass & topographic map.
  const shipAssetMat = new THREE.MeshBasicMaterial({
    map: shipTex,
    transparent: true,
    opacity: 0,
    visible: false,
  });
  const shipPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 10.13), shipAssetMat);
  shipPlane.rotation.x = -Math.PI / 2;
  shipPlane.position.set(0, 0.36, 0);
  shipPlane.visible = false;
  shipHeadingPivot.add(shipPlane);

  // Clean subtle compass ring locked symmetrically around the ship center
  const compassRingGroup = new THREE.Group();
  const compassRingMat = new THREE.MeshBasicMaterial({
    color: "#F59B14",
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const cTorus = new THREE.Mesh(new THREE.RingGeometry(4.65, 4.71, 96), compassRingMat);
  cTorus.rotation.x = -Math.PI / 2;
  cTorus.position.y = 0.12;
  compassRingGroup.add(cTorus);

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.44), compassRingMat);
    tick.rotation.x = -Math.PI / 2;
    tick.rotation.z = -a;
    tick.position.set(Math.sin(a) * 4.92, 0.13, Math.cos(a) * 4.92);
    compassRingGroup.add(tick);
  }
  shipGroup.add(compassRingGroup);

  shipGroup.visible = false;
  scene.add(shipGroup);

  // =========================================================================
  // CHAPTER 3: PURE, CLEAN, GLITCH-FREE ROTATING CONTAINER ECOSYSTEM RING
  // (No oversized torus rings. No duplicate inner container cutting through it.)
  // =========================================================================
  const ecosystemGroup = new THREE.Group();

  // Soft grounded contact shadow beneath the ring
  const ringShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const ringShadow = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.2), ringShadowMat);
  ringShadow.rotation.x = -Math.PI / 2;
  ringShadow.position.set(0, -2.55, -0.4);
  ecosystemGroup.add(ringShadow);

  // Subtle breathing warm amber light radiating inside the open hollow ring center
  const ringCoreGlowMat = new THREE.SpriteMaterial({
    map: glowTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ringCoreGlow = new THREE.Sprite(ringCoreGlowMat);
  ringCoreGlow.scale.set(4.4, 4.4, 1);
  ringCoreGlow.position.set(0, 0, -0.5);
  ecosystemGroup.add(ringCoreGlow);

  // User's ACTUAL circular 12-container ring asset (1024x1024 square transparent cutout)
  const ringAssetPivot = new THREE.Group();
  const ringAssetMat = new THREE.MeshBasicMaterial({
    map: ringTex,
    transparent: true,
    depthWrite: true,
    alphaTest: 0.02,
    toneMapped: false,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const ringMesh = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 6.1), ringAssetMat);
  ringMesh.position.z = 0;
  ringAssetPivot.add(ringMesh);
  ecosystemGroup.add(ringAssetPivot);

  ecosystemGroup.visible = false;
  scene.add(ecosystemGroup);

  const dispose = () => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
    stackTex.dispose();
    shipTex.dispose();
    ringTex.dispose();
    topoTex.dispose();
    glowTex.dispose();
    shadowTex.dispose();
    renderer.dispose();
  };

  return {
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
    dispose,
  };
}
