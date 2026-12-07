import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SlidersHorizontal, Sun, RotateCcw, Eye } from 'lucide-react';
import { computeSunSimulation } from '../utils/solar3dMath';
import { BRAND_IMAGES } from '../config/siteConfig';

type CameraPresetId = 'exterior' | 'rooftop' | 'detail';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'exterior',
    label: 'Exterior Villa',
    position: [13.5, 7.6, 15.2],
    target: [0, 2.5, 0.2],
  },
  {
    id: 'rooftop',
    label: 'Rooftop Array',
    position: [5.4, 8.2, 8.4],
    target: [0, 4.35, -0.35],
  },
  {
    id: 'detail',
    label: 'Panel Detail',
    position: [2.8, 5.9, 4.8],
    target: [0.4, 4.45, 0.7],
  },
];

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      (probe.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
  } catch {
    return true;
  }
}

/**
 * Generates a high-resolution procedural TOPCon monocrystalline solar cell texture
 * with silicon wafers, chamfered corners, fine silver busbars, and clean grid lines.
 */
function createSolarCellTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep sapphire-obsidian solar silicon base
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, '#0B1A2E');
    grad.addColorStop(0.5, '#112947');
    grad.addColorStop(1, '#0A1627');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle anodized interior border
    ctx.strokeStyle = '#9EAAB6';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 502, 1014);

    const cols = 6;
    const rows = 12;
    const pad = 12;
    const cellW = (512 - pad * 2) / cols;
    const cellH = (1024 - pad * 2) / rows;

    // Individual monocrystalline cells
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * cellW;
        const y = pad + r * cellH;
        const shade = (r + c) % 2 === 0 ? '#0E213A' : '#122A48';
        ctx.fillStyle = shade;
        ctx.fillRect(x + 2, y + 2, cellW - 4, cellH - 4);

        // Micro finger lines (horizontal silver traces)
        ctx.strokeStyle = 'rgba(205, 222, 240, 0.14)';
        ctx.lineWidth = 1;
        for (let f = 1; f < 5; f++) {
          const fy = y + (cellH / 5) * f;
          ctx.beginPath();
          ctx.moveTo(x + 3, fy);
          ctx.lineTo(x + cellW - 3, fy);
          ctx.stroke();
        }
      }
    }

    // Crisp silver cell grid separators
    ctx.strokeStyle = 'rgba(220, 232, 244, 0.42)';
    ctx.lineWidth = 2;
    for (let c = 1; c < cols; c++) {
      const x = pad + c * cellW;
      ctx.beginPath();
      ctx.moveTo(x, pad);
      ctx.lineTo(x, 1024 - pad);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const y = pad + r * cellH;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(512 - pad, y);
      ctx.stroke();
    }

    // Vertical main busbars across each cell column
    ctx.strokeStyle = 'rgba(224, 236, 248, 0.58)';
    ctx.lineWidth = 1.4;
    for (let c = 0; c < cols; c++) {
      const cx1 = pad + c * cellW + cellW * 0.28;
      const cx2 = pad + c * cellW + cellW * 0.72;
      ctx.beginPath();
      ctx.moveTo(cx1, pad);
      ctx.lineTo(cx1, 1024 - pad);
      ctx.moveTo(cx2, pad);
      ctx.lineTo(cx2, 1024 - pad);
      ctx.stroke();
    }

    // Center half-cut module busbar divider
    ctx.fillStyle = 'rgba(215, 226, 238, 0.7)';
    ctx.fillRect(pad, 510, 512 - pad * 2, 4);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft radial contact shadow texture so the architectural villa
 * remains crisply grounded on both hardware and software WebGL renderers.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 30, 128, 128, 124);
    grad.addColorStop(0, 'rgba(20, 32, 24, 0.42)');
    grad.addColorStop(0.65, 'rgba(20, 32, 24, 0.22)');
    grad.addColorStop(1, 'rgba(20, 32, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createTreeGroup(scale: number, foliageColor: number): THREE.Group {
  const group = new THREE.Group();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x5c4738,
    roughness: 0.92,
    metalness: 0.02,
  });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.19 * scale, 1.8 * scale, 8), trunkMat);
  trunk.position.y = 0.9 * scale;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: foliageColor,
    roughness: 0.88,
    metalness: 0.02,
  });

  const crownOffsets: [number, number, number, number][] = [
    [0, 2.25 * scale, 0, 1.05 * scale],
    [0.52 * scale, 1.95 * scale, 0.25 * scale, 0.72 * scale],
    [-0.48 * scale, 2.02 * scale, -0.22 * scale, 0.76 * scale],
    [0.1 * scale, 2.85 * scale, -0.1 * scale, 0.68 * scale],
  ];

  crownOffsets.forEach(([x, y, z, radius]) => {
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(radius, 1), foliageMat);
    crown.position.set(x, y, z);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(crown);
  });

  return group;
}

export function SolarArray3D() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [solarHour, setSolarHour] = useState<number>(11.25);
  const [panelTiltDeg, setPanelTiltDeg] = useState<number>(20);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('exterior');
  const [controlsOpen, setControlsOpen] = useState<boolean>(true);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const simulation = useMemo(
    () => computeSunSimulation(solarHour, panelTiltDeg),
    [solarHour, panelTiltDeg],
  );

  // Refs bridging React controls cleanly into the single Three.js lifecycle
  const sceneControlRef = useRef<{
    updateSunAndTilt: (hour: number, tilt: number) => void;
    goToPreset: (preset: CameraPreset) => void;
  } | null>(null);

  const initialHourRef = useRef(solarHour);
  const initialTiltRef = useRef(panelTiltDeg);

  // Sync slider state into Three.js on demand
  useEffect(() => {
    sceneControlRef.current?.updateSunAndTilt(solarHour, panelTiltDeg);
  }, [solarHour, panelTiltDeg]);

  // Single mount lifecycle for WebGL scene
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D architectural rooftop solar array model');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0xe9eff2);
    scene.background = skyColor;
    scene.fog = new THREE.Fog(skyColor.getHex(), 26, 68);

    // Environment reflection map (identical for GPU & software WebGL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.25, 160);
    const defaultPreset = CAMERA_PRESETS[0];
    camera.position.set(...defaultPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...defaultPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 4.6;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = 0.22;
    controls.update();

    // --- LIGHTING RIG ---
    const hemiLight = new THREE.HemisphereLight(0xf3f8fc, 0xd4ccb8, 0.92);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e0, 2.35);
    sunLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      sunLight.shadow.mapSize.set(2048, 2048);
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 48;
      sunLight.shadow.camera.left = -13;
      sunLight.shadow.camera.right = 13;
      sunLight.shadow.camera.top = 13;
      sunLight.shadow.camera.bottom = -13;
      sunLight.shadow.bias = -0.0004;
      sunLight.shadow.normalBias = 0.025;
    }
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xcfe0ec, 0.42);
    fillLight.position.set(-11, 8, -10);
    scene.add(fillLight);

    // --- GROUND & LANDSCAPING ---
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xe6e2d5,
      roughness: 0.94,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(75, 48), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Architectural garden lawn pad around the villa
    const lawnMat = new THREE.MeshStandardMaterial({
      color: 0x567355,
      roughness: 0.92,
      metalness: 0.0,
    });
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(19.5, 0.04, 15.5), lawnMat);
    lawn.position.set(0, 0.02, 0.5);
    lawn.receiveShadow = true;
    scene.add(lawn);

    // Soft contact shadow under the villa
    const shadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(14.5, 11.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, 0.046, 0);
    scene.add(contactShadow);

    // Travertine walkway pavers
    const paverMat = new THREE.MeshStandardMaterial({
      color: 0xdfd8c9,
      roughness: 0.84,
      metalness: 0.03,
    });
    for (let i = 0; i < 4; i++) {
      const paver = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.72), paverMat);
      paver.position.set(-0.6, 0.055, 4.45 + i * 1.05);
      paver.receiveShadow = true;
      scene.add(paver);
    }

    // --- COMPOSITE ARCHITECTURAL VILLA PAVILION ---
    const villaGroup = new THREE.Group();
    scene.add(villaGroup);

    const plasterMat = new THREE.MeshStandardMaterial({
      color: 0xf4f1e8,
      roughness: 0.84,
      metalness: 0.02,
    });
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xd6cfc0,
      roughness: 0.86,
      metalness: 0.02,
    });
    const darkConcreteMat = new THREE.MeshStandardMaterial({
      color: 0x262e28,
      roughness: 0.76,
      metalness: 0.08,
    });
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xc6a15b,
      roughness: 0.28,
      metalness: 0.78,
    });
    const forestAccentMat = new THREE.MeshStandardMaterial({
      color: 0x14532d,
      roughness: 0.45,
      metalness: 0.15,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x274046,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.22,
      reflectivity: 0.9,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const warmInteriorMat = new THREE.MeshStandardMaterial({
      color: 0xf4dfb4,
      emissive: 0xd6a558,
      emissiveIntensity: 0.35,
      roughness: 0.7,
    });

    // 1. Stepped Plinth Base
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.32, 7.6), plinthMat);
    plinth.position.set(0, 0.16, 0);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    villaGroup.add(plinth);

    // 2. Main Architectural Core Volume (left/rear solid plaster massing)
    const mainMass = new THREE.Mesh(new THREE.BoxGeometry(9.6, 3.45, 5.8), plasterMat);
    mainMass.position.set(0, 2.04, -0.35);
    mainMass.castShadow = true;
    mainMass.receiveShadow = true;
    villaGroup.add(mainMass);

    // 3. Recessed Glazed Living Pavilion on South Facade (+Z)
    const interiorGlow = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.75, 0.2), warmInteriorMat);
    interiorGlow.position.set(-0.6, 1.75, 2.52);
    villaGroup.add(interiorGlow);

    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(5.9, 2.8, 0.08), glassMat);
    frontGlass.position.set(-0.6, 1.75, 2.66);
    villaGroup.add(frontGlass);

    // Dark bronze glazing mullions
    for (const mx of [-3.52, -1.56, 0.38, 2.32]) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.86, 0.16), darkConcreteMat);
      mullion.position.set(mx, 1.75, 2.68);
      villaGroup.add(mullion);
    }

    // 4. Right Architectural Feature Pier with Timber-Gold Screen Slats
    const featurePier = new THREE.Mesh(new THREE.BoxGeometry(2.15, 3.45, 0.9), plasterMat);
    featurePier.position.set(3.72, 2.04, 2.65);
    featurePier.castShadow = true;
    featurePier.receiveShadow = true;
    villaGroup.add(featurePier);

    for (let s = 0; s < 5; s++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.8, 0.18), goldAccentMat);
      louver.position.set(3.02 + s * 0.32, 1.82, 3.12);
      louver.castShadow = true;
      villaGroup.add(louver);
    }

    // 5. Cantilevered Dark-Slate Roof Slab & Parapet
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.32, 7.2), darkConcreteMat);
    roofSlab.position.set(0, 3.88, 0.05);
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;
    villaGroup.add(roofSlab);

    // Recessed bright cool-roof terrace membrane
    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(9.9, 0.06, 6.5),
      new THREE.MeshStandardMaterial({ color: 0xe3dfd4, roughness: 0.9 }),
    );
    roofDeck.position.set(0, 4.06, 0.05);
    roofDeck.receiveShadow = true;
    villaGroup.add(roofDeck);

    // Low perimeter parapet walls + champagne-gold architectural coping trim
    const parapetH = 0.24;
    const parapetT = 0.22;
    const parapetN = new THREE.Mesh(new THREE.BoxGeometry(10.5, parapetH, parapetT), plasterMat);
    parapetN.position.set(0, 4.14, -3.44);
    const parapetS = new THREE.Mesh(new THREE.BoxGeometry(10.5, parapetH, parapetT), plasterMat);
    parapetS.position.set(0, 4.14, 3.54);
    const parapetW = new THREE.Mesh(new THREE.BoxGeometry(parapetT, parapetH, 6.8), plasterMat);
    parapetW.position.set(-5.14, 4.14, 0.05);
    const parapetE = new THREE.Mesh(new THREE.BoxGeometry(parapetT, parapetH, 6.8), plasterMat);
    parapetE.position.set(5.14, 4.14, 0.05);
    [parapetN, parapetS, parapetW, parapetE].forEach((p) => {
      p.castShadow = true;
      p.receiveShadow = true;
      villaGroup.add(p);
    });

    // Gold coping strip along South & East edges
    const copingS = new THREE.Mesh(new THREE.BoxGeometry(10.62, 0.055, 0.26), goldAccentMat);
    copingS.position.set(0, 4.28, 3.54);
    const copingE = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 7.22), goldAccentMat);
    copingE.position.set(5.14, 4.28, 0.05);
    villaGroup.add(copingS, copingE);

    // 6. Side Technical Wall: Hybrid Inverter + Net Meter + DC Conduit Pipe (+X East Wall)
    const inverterBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.78, 0.56),
      new THREE.MeshStandardMaterial({ color: 0xfafaf8, roughness: 0.35, metalness: 0.12 }),
    );
    inverterBox.position.set(4.92, 1.9, -0.8);
    inverterBox.castShadow = true;
    villaGroup.add(inverterBox);

    const inverterAccent = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.52), forestAccentMat);
    inverterAccent.position.set(4.92, 2.15, -0.8);
    villaGroup.add(inverterAccent);

    const netMeterBox = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.44, 0.34), darkConcreteMat);
    netMeterBox.position.set(4.9, 1.88, -1.55);
    villaGroup.add(netMeterBox);

    const conduitMat = new THREE.MeshStandardMaterial({
      color: 0xaab4bc,
      roughness: 0.35,
      metalness: 0.72,
    });
    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.05, 8), conduitMat);
    conduit.position.set(4.86, 3.05, -0.8);
    villaGroup.add(conduit);

    // --- LANDSCAPE TREES (Balanced architectural framing) ---
    const tree1 = createTreeGroup(1.1, 0x1e5633);
    tree1.position.set(-7.6, 0, -2.5);
    const tree2 = createTreeGroup(0.92, 0x2c6842);
    tree2.position.set(-7.2, 0, 3.8);
    const tree3 = createTreeGroup(1.05, 0x1a4b2d);
    tree3.position.set(7.7, 0, -2.8);
    const tree4 = createTreeGroup(0.78, 0x3b764e);
    tree4.position.set(7.4, 0, 3.6);
    scene.add(tree1, tree2, tree3, tree4);

    // --- COMPOSITE ROOFTOP SOLAR ARRAY (2 ROWS x 5 PANELS = 10 TOPCon MODULES) ---
    const arrayGroup = new THREE.Group();
    arrayGroup.position.set(0, 4.09, -0.15);
    scene.add(arrayGroup);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const cellTexture = createSolarCellTexture(maxAnisotropy);

    const panelTopMat = new THREE.MeshPhysicalMaterial({
      map: cellTexture,
      roughness: 0.16,
      metalness: 0.24,
      clearcoat: 0.88,
      clearcoatRoughness: 0.12,
      reflectivity: 0.92,
    });
    const panelFrameMat = new THREE.MeshStandardMaterial({
      color: 0xc2cbd2,
      roughness: 0.28,
      metalness: 0.82,
    });
    const panelBackMat = new THREE.MeshStandardMaterial({
      color: 0xd9dde0,
      roughness: 0.7,
      metalness: 0.1,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x9aa4ac,
      roughness: 0.34,
      metalness: 0.78,
    });
    const footMat = new THREE.MeshStandardMaterial({
      color: 0x4b5350,
      roughness: 0.65,
      metalness: 0.45,
    });

    const panelMaterials = [
      panelFrameMat, // +x
      panelFrameMat, // -x
      panelTopMat,   // +y (solar cell glass face)
      panelBackMat,  // -y (backsheet)
      panelFrameMat, // +z
      panelFrameMat, // -z
    ];

    const panelW = 1.48;
    const panelD = 2.08;
    const panelThickness = 0.055;
    const colSpacing = 1.62;
    const rowPositionsZ = [-1.42, 1.32];
    const panelPivots: THREE.Group[] = [];
    const rearStruts: THREE.Mesh[] = [];

    const panelGeo = new THREE.BoxGeometry(panelW, panelThickness, panelD);
    const railGeo = new THREE.BoxGeometry(colSpacing * 4 + panelW + 0.25, 0.065, 0.075);
    const footGeo = new THREE.BoxGeometry(0.16, 0.26, 0.16);
    const strutGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 6);

    rowPositionsZ.forEach((rowZ) => {
      // Static concrete/steel ballast pedestals along each row
      for (const fx of [-3.4, -1.7, 0, 1.7, 3.4]) {
        const footFront = new THREE.Mesh(footGeo, footMat);
        footFront.position.set(fx, 0.13, rowZ + 0.62);
        footFront.castShadow = true;
        arrayGroup.add(footFront);

        const footRear = new THREE.Mesh(footGeo, footMat);
        footRear.position.set(fx, 0.13, rowZ - 0.62);
        footRear.castShadow = true;
        arrayGroup.add(footRear);

        // Dynamic rear vertical strut scaled by panel tilt
        const strut = new THREE.Mesh(strutGeo, railMat);
        strut.position.set(fx, 0.42, rowZ - 0.62);
        arrayGroup.add(strut);
        rearStruts.push(strut);
      }

      // Pivot group centered at the southern front hinge of the row
      const rowPivot = new THREE.Group();
      rowPivot.position.set(0, 0.28, rowZ + 0.65);
      arrayGroup.add(rowPivot);
      panelPivots.push(rowPivot);

      // Two horizontal anodized aluminum mounting rails per row
      for (const rz of [-0.25, -1.15]) {
        const rail = new THREE.Mesh(railGeo, railMat);
        rail.position.set(0, 0.04, rz);
        rail.castShadow = true;
        rowPivot.add(rail);
      }

      // Five TOPCon modules per row
      for (let col = -2; col <= 2; col++) {
        const panelMesh = new THREE.Mesh(panelGeo, panelMaterials);
        panelMesh.position.set(col * colSpacing, 0.09, -0.72);
        panelMesh.castShadow = true;
        panelMesh.receiveShadow = true;
        rowPivot.add(panelMesh);
      }
    });

    // --- 3D SUN-PATH ARC & GLOWING SUN ORB ---
    const arcPoints: THREE.Vector3[] = [];
    for (let h = 6.5; h <= 17.5; h += 0.25) {
      const s = computeSunSimulation(h, 20);
      arcPoints.push(
        new THREE.Vector3(s.sunPosition.x * 0.52, s.sunPosition.y * 0.44 + 1.4, s.sunPosition.z * 0.52),
      );
    }
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcMat = new THREE.LineDashedMaterial({
      color: 0xc6a15b,
      dashSize: 0.42,
      gapSize: 0.28,
      transparent: true,
      opacity: 0.72,
    });
    const sunArcLine = new THREE.Line(arcGeo, arcMat);
    sunArcLine.computeLineDistances();
    scene.add(sunArcLine);

    const sunOrbGroup = new THREE.Group();
    const sunCoreMat = new THREE.MeshBasicMaterial({ color: 0xffe29c });
    const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 16), sunCoreMat);
    const sunHaloMat = new THREE.MeshBasicMaterial({
      color: 0xe6b963,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const sunHalo = new THREE.Mesh(new THREE.SphereGeometry(1.08, 20, 16), sunHaloMat);
    sunOrbGroup.add(sunCore, sunHalo);
    scene.add(sunOrbGroup);

    // Subtle compass marker on lawn (South +Z indicator)
    const compassBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.85), goldAccentMat);
    compassBar.position.set(4.9, 0.055, 6.2);
    scene.add(compassBar);

    // --- RENDER SCHEDULER (COALESCED ON-DEMAND + SWIFTSHADER FENCE PACING) ---
    let disposed = false;
    let rafId: number | null = null;
    let needsRender = false;
    let inFlight = false;
    let transitionTarget: { pos: THREE.Vector3; target: THREE.Vector3 } | null = null;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      if (!isSoftwareGl) {
        cb();
        return;
      }
      const gl = renderer.getContext();
      if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const status = gl.clientWaitSync(sync, 0, 0);
            if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
              gl.deleteSync(sync);
              cb();
            } else if (status === gl.WAIT_FAILED) {
              gl.deleteSync(sync);
              cb();
            } else {
              window.setTimeout(poll, 16);
            }
          };
          window.setTimeout(poll, 16);
          return;
        }
      }
      window.setTimeout(cb, 80);
    };

    const drawFrame = () => {
      rafId = null;
      if (disposed) return;
      inFlight = true;
      needsRender = false;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let keepAnimating = false;

      if (transitionTarget) {
        if (isSoftwareGl) {
          camera.position.copy(transitionTarget.pos);
          controls.target.copy(transitionTarget.target);
          transitionTarget = null;
        } else {
          const factor = 1 - Math.exp(-7 * dt);
          camera.position.lerp(transitionTarget.pos, factor);
          controls.target.lerp(transitionTarget.target, factor);
          if (
            camera.position.distanceTo(transitionTarget.pos) < 0.03 &&
            controls.target.distanceTo(transitionTarget.target) < 0.03
          ) {
            camera.position.copy(transitionTarget.pos);
            controls.target.copy(transitionTarget.target);
            transitionTarget = null;
          } else {
            keepAnimating = true;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);

      afterDraw(() => {
        inFlight = false;
        if (disposed) return;
        if (needsRender || keepAnimating) {
          requestRender();
        }
      });
    };

    const requestRender = () => {
      if (disposed) return;
      needsRender = true;
      if (inFlight || rafId !== null) return;
      rafId = requestAnimationFrame(drawFrame);
    };

    // --- UPDATE SUN POSITION, LIGHTING TEMPERATURE & PANEL TILT ---
    const goldenSky = new THREE.Color(0xf0dfd0);
    const noonSky = new THREE.Color(0xe6eef2);
    const goldenSun = new THREE.Color(0xffb86b);
    const noonSun = new THREE.Color(0xfff9ee);

    const updateSunAndTilt = (hour: number, tiltDeg: number) => {
      const sim = computeSunSimulation(hour, tiltDeg);

      // Update directional sun light & 3D orb
      sunLight.position.set(sim.sunPosition.x, sim.sunPosition.y, sim.sunPosition.z);
      sunOrbGroup.position.set(
        sim.sunPosition.x * 0.52,
        sim.sunPosition.y * 0.44 + 1.4,
        sim.sunPosition.z * 0.52,
      );

      // Smooth warm golden-hour to bright midday sky + fog transition
      const blend = Math.pow(sim.daylightFactor, 0.7);
      skyColor.copy(goldenSky).lerp(noonSky, blend);
      scene.background = skyColor;
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(skyColor);
      }

      sunLight.color.copy(goldenSun).lerp(noonSun, blend);
      sunLight.intensity = 1.5 + blend * 1.1;
      hemiLight.intensity = 0.72 + blend * 0.28;
      sunCoreMat.color.copy(goldenSun).lerp(new THREE.Color(0xfff5d4), blend);

      // Tilt all solar panel rows around X axis (facing South +Z)
      const tiltRad = (tiltDeg * Math.PI) / 180;
      panelPivots.forEach((pivot) => {
        pivot.rotation.x = tiltRad;
      });

      // Adjust rear support strut heights to meet the tilted rail cleanly
      const rearLift = Math.sin(tiltRad) * 1.24;
      rearStruts.forEach((strut) => {
        const h = Math.max(0.14, rearLift + 0.16);
        strut.scale.y = h;
        strut.position.y = 0.22 + h * 0.5;
      });

      requestRender();
    };

    const goToPreset = (preset: CameraPreset) => {
      transitionTarget = {
        pos: new THREE.Vector3(...preset.position),
        target: new THREE.Vector3(...preset.target),
      };
      lastTime = performance.now();
      requestRender();
    };

    sceneControlRef.current = { updateSunAndTilt, goToPreset };

    // Cancel camera preset lerp if the user grabs OrbitControls directly
    const onControlStart = () => {
      transitionTarget = null;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // WebGL context loss resilience
    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Responsive resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    // Initialize state & draw first frame
    updateSunAndTilt(initialHourRef.current, initialTiltRef.current);

    return () => {
      disposed = true;
      sceneControlRef.current = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      // Dispose geometries, materials, and textures
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat.dispose();
          }
        }
      });
      cellTexture.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePresetClick = (preset: CameraPreset) => {
    setActivePreset(preset.id);
    sceneControlRef.current?.goToPreset(preset);
  };

  const handleReset = () => {
    setSolarHour(11.25);
    setPanelTiltDeg(20);
    setActivePreset('exterior');
    sceneControlRef.current?.goToPreset(CAMERA_PRESETS[0]);
  };

  return (
    <div
      data-testid="solar-3d-visualizer"
      data-sun-hour={solarHour.toFixed(2)}
      data-panel-tilt={panelTiltDeg}
      className="relative w-full border border-[#202720]/12 bg-[#101C14] overflow-hidden select-none"
    >
      {/* 3D Viewport Frame (Full unobstructed 340px canvas on mobile, 540-580px on desktop) */}
      <div className="relative w-full h-[350px] sm:h-[540px] lg:h-[580px] bg-[#E6EEF2] overflow-hidden">
        {/* Dedicated WebGL Mount Container */}
        <div ref={canvasMountRef} className="absolute inset-0" />

        {/* Graceful Fallback if WebGL is unavailable */}
        {webglUnavailable && (
          <div className="absolute inset-0 bg-[#101C14] flex flex-col items-center justify-center text-center p-6">
            <img
              src={BRAND_IMAGES.hero}
              alt="SUNVERA SOLAR architectural rooftop photovoltaic array"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-md bg-[#101C14]/90 border border-white/15 p-6 text-white">
              <p className="text-xs font-medium text-[#E7CC93] mb-2">3D Preview Unavailable</p>
              <p className="text-sm text-white/90">
                Your browser environment does not currently support WebGL 3D rendering. You can still use our interactive Solar Savings Calculator below.
              </p>
            </div>
          </div>
        )}

        {/* Top Responsive HUD Bar (Flex layout guarantees zero overlap on any viewport) */}
        {!webglUnavailable && (
          <div className="pointer-events-none absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 z-10 flex items-start justify-between gap-2">
            {/* Compact Architectural Telemetry Readout (No backdrop-filter, no pulsing dots) */}
            <div className="min-w-0 bg-[#101C14]/90 border border-white/15 px-3 py-2.5 sm:px-4 sm:py-3 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#E7CC93] tracking-wide truncate">
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">3D Solar Orientation Study · Drag to Orbit</span>
                <span className="sm:hidden">3D Solar Study</span>
              </div>
              <div className="mt-1.5 sm:mt-2 grid grid-cols-2 sm:grid-cols-4 gap-x-4 sm:gap-x-5 gap-y-1 font-[family-name:var(--font-mono)] text-[11px] sm:text-xs tabular-nums">
                <div>
                  <span className="block text-[10px] text-white/65 font-sans">Solar Time</span>
                  <span className="font-medium text-white">{simulation.formattedTime}</span>
                </div>
                <div className="hidden sm:block">
                  <span className="block text-[10px] text-white/65 font-sans">Sun Altitude</span>
                  <span className="font-medium text-white">{simulation.altitudeDeg}°</span>
                </div>
                <div className="hidden sm:block">
                  <span className="block text-[10px] text-white/65 font-sans">Panel Tilt</span>
                  <span className="font-medium text-white">{panelTiltDeg}° S</span>
                </div>
                <div>
                  <span className="block text-[10px] text-white/65 font-sans">Capture</span>
                  <span className="font-medium text-[#86EFAC]">
                    {simulation.captureEfficiencyPct}% ({simulation.indicativeOutputKw.toFixed(1)} kW)
                  </span>
                </div>
              </div>
            </div>

            {/* Top-Right Compact Controls Visibility Toggle */}
            <div className="pointer-events-auto shrink-0 flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleReset}
                title="Reset camera and solar defaults"
                aria-label="Reset 3D camera and solar defaults"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium bg-[#101C14]/90 hover:bg-[#14532D] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setControlsOpen((v) => !v)}
                aria-expanded={controlsOpen}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium bg-[#101C14]/90 hover:bg-[#14532D] text-white border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{controlsOpen ? 'Hide Controls' : 'Show Controls'}</span>
                <span className="sm:hidden">{controlsOpen ? 'Hide' : 'Controls'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Single Collapsible Control Dock: Attached beneath canvas on mobile, floating dock on desktop (NO backdrop-filter) */}
      {!webglUnavailable && controlsOpen && (
        <div className="relative sm:absolute sm:inset-x-4 sm:bottom-4 z-10 bg-[#101C14] sm:bg-[#101C14]/92 border-t sm:border border-white/15 px-4 py-3.5 sm:px-5 sm:py-4 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Sun Time Slider */}
            <div className="lg:col-span-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="solar-3d-hour" className="text-white/85 font-medium">
                  Sun Position (East → West)
                </label>
                <span className="font-[family-name:var(--font-mono)] text-[#E7CC93] tabular-nums">
                  {simulation.formattedTime}
                </span>
              </div>
              <input
                id="solar-3d-hour"
                type="range"
                min={6.5}
                max={17.5}
                step={0.25}
                value={solarHour}
                onChange={(e) => setSolarHour(Number(e.target.value))}
                className="w-full accent-[#C6A15B] cursor-pointer"
              />
            </div>

            {/* Panel Tilt Slider */}
            <div className="lg:col-span-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="solar-3d-tilt" className="text-white/85 font-medium">
                  Rooftop Panel Tilt Angle
                </label>
                <span className="font-[family-name:var(--font-mono)] text-[#E7CC93] tabular-nums">
                  {panelTiltDeg}° South
                </span>
              </div>
              <input
                id="solar-3d-tilt"
                type="range"
                min={5}
                max={35}
                step={1}
                value={panelTiltDeg}
                onChange={(e) => setPanelTiltDeg(Number(e.target.value))}
                className="w-full accent-[#16A34A] cursor-pointer"
              />
            </div>

            {/* Camera View Presets */}
            <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-1.5">
              <span className="sr-only">Camera viewpoints</span>
              {CAMERA_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  aria-pressed={activePreset === preset.id}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    activePreset === preset.id
                      ? 'bg-[#14532D] border-[#16A34A] text-white'
                      : 'bg-white/5 border-white/15 text-white/85 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Eye className="w-3 h-3" aria-hidden="true" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
