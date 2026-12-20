"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  ArrowUpRight,
  Award,
  Camera,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Layers,
  Palette,
  Pause,
  Play,
  Quote,
  Rotate3D,
  Sparkles,
  Star,
} from "lucide-react";

interface DesignShowcaseSectionsProps {
  lang: "en" | "bn";
}

interface MoodPreset {
  id: string;
  nameEn: string;
  nameBn: string;
  tag: string;
  descEn: string;
  descBn: string;
  wallColor: number;
  floorColor: number;
  sofaColor: number;
  accentColor: number;
  ambientColor: number;
  ambientIntensity: number;
  pointLightColor: number;
  pointLightIntensity: number;
  bgGradient: string;
  accentHex: string;
  palette: string[];
  blendedGradientCss: string;
}

const MOODBOARDS: MoodPreset[] = [
  {
    id: "cyber",
    nameEn: "Cyber Spatial Neon",
    nameBn: "সাইবার স্পেশাল নিয়ন",
    tag: "FUTURISTIC STUDIO",
    descEn:
      "Obsidian matte concrete paired with electric cyan & ultraviolet architectural LED coves.",
    descBn:
      "ডার্ক অবসিডিয়ান কংক্রিট এবং ইলেকট্রিক সায়ান ও ভায়োলেট আর্কিটেকচারাল এলইডি স্ট্রিপ।",
    wallColor: 0x162038,
    floorColor: 0x0b1121,
    sofaColor: 0x334155,
    accentColor: 0x00f3ff,
    ambientColor: 0x38bdf8,
    ambientIntensity: 0.9,
    pointLightColor: 0x00f3ff,
    pointLightIntensity: 5.2,
    bgGradient: "from-[#030718] via-[#091538] to-[#120829]",
    accentHex: "#00f3ff",
    palette: ["#04091E", "#0F172A", "#00F3FF", "#A855F7"],
    blendedGradientCss:
      "linear-gradient(135deg, #04091E 0%, #0F172A 30%, #00F3FF 68%, #A855F7 100%)",
  },
  {
    id: "nordic",
    nameEn: "Minimalist Nordic Daylight",
    nameBn: "মিনিমালিস্ট নর্ডিক ডেলাইট",
    tag: "SCANDINAVIAN CALM",
    descEn:
      "Soft alabaster walls, natural bleached oak flooring & warm diffused morning sunlight.",
    descBn:
      "নরম সাদা দেয়াল, প্রাকৃতিক ওক কাঠের ফ্লোর ও স্নিগ্ধ সকালের দিনের আলো।",
    wallColor: 0xe2e8f0,
    floorColor: 0xc89666,
    sofaColor: 0xf8fafc,
    accentColor: 0x0284c7,
    ambientColor: 0xffffff,
    ambientIntensity: 1.35,
    pointLightColor: 0xfef3c7,
    pointLightIntensity: 2.6,
    bgGradient: "from-[#1e293b] via-[#334155] to-[#0f172a]",
    accentHex: "#38bdf8",
    palette: ["#F8FAFC", "#C89666", "#64748B", "#0284C7"],
    blendedGradientCss:
      "linear-gradient(135deg, #F8FAFC 0%, #C89666 35%, #64748B 70%, #0284C7 100%)",
  },
  {
    id: "luxury-gold",
    nameEn: "Warm Champagne & Walnut",
    nameBn: "ওয়ার্ম শ্যাম্পেন ও ওয়ালনাট",
    tag: "5-STAR HOSPITALITY",
    descEn:
      "Rich American walnut paneling, brushed brass fixtures & intimate amber lounge glow.",
    descBn:
      "আমেরিকান ওয়ালনাট প্যানেলিং, ব্রাশড ব্রাস ও উষ্ণ অ্যাম্বার লাউঞ্জ লাইটিং।",
    wallColor: 0x3b281c,
    floorColor: 0x6b3410,
    sofaColor: 0xfef3c7,
    accentColor: 0xfbbf24,
    ambientColor: 0xfde68a,
    ambientIntensity: 0.95,
    pointLightColor: 0xf59e0b,
    pointLightIntensity: 4.8,
    bgGradient: "from-[#1c120b] via-[#2e1e12] to-[#120b06]",
    accentHex: "#fbbf24",
    palette: ["#1C120B", "#6B3410", "#FBBF24", "#FEF3C7"],
    blendedGradientCss:
      "linear-gradient(135deg, #1C120B 0%, #6B3410 35%, #FBBF24 72%, #FEF3C7 100%)",
  },
  {
    id: "emerald-villa",
    nameEn: "Biophilic Emerald Atrium",
    nameBn: "বায়োফিলিক এমারেল্ড অ্যাট্রিয়াম",
    tag: "ECO LUXURY",
    descEn:
      "Indoor botanical greenery, travertine stone & tranquil emerald sanctuary lighting.",
    descBn:
      "ইনডোর বোটানিক্যাল সবুজ গাছ, ট্র্যাভার্টাইন পাথর ও এমারেল্ড স্যাঙ্কচুয়ারি লাইটিং।",
    wallColor: 0x11382b,
    floorColor: 0x7c5230,
    sofaColor: 0xd1fae5,
    accentColor: 0x10b981,
    ambientColor: 0xa7f3d0,
    ambientIntensity: 1.0,
    pointLightColor: 0x10b981,
    pointLightIntensity: 4.5,
    bgGradient: "from-[#041912] via-[#0a2e22] to-[#03120d]",
    accentHex: "#10b981",
    palette: ["#051B14", "#10B981", "#D1FAE5", "#7C5230"],
    blendedGradientCss:
      "linear-gradient(135deg, #051B14 0%, #10B981 40%, #D1FAE5 75%, #7C5230 100%)",
  },
];

const CAMERA_ANGLES = [
  {
    id: "iso",
    labelEn: "Isometric Hero",
    labelBn: "আইসোমেট্রিক ভিউ",
    pos: [4.6, 3.6, 5.2] as [number, number, number],
    target: [0, 0.7, 0] as [number, number, number],
  },
  {
    id: "lounge",
    labelEn: "Lounge Focus",
    labelBn: "লাউঞ্জ ক্লোজ-আপ",
    pos: [2.8, 2.1, 3.7] as [number, number, number],
    target: [0.2, 0.65, -0.4] as [number, number, number],
  },
  {
    id: "top",
    labelEn: "Plan View",
    labelBn: "ফ্লোর প্ল্যান",
    pos: [0.2, 6.4, 2.6] as [number, number, number],
    target: [0, 0.3, -0.2] as [number, number, number],
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    titleEn: "Spatial Concept & CAD Blueprint",
    titleBn: "স্পেশাল কনসেপ্ট ও ক্যাড ব্লুপ্রিন্ট",
    descEn:
      "Precision architectural floor plans, ergonomic zoning & wireframe structural layout.",
    descBn:
      "নিখুঁত আর্কিটেকচারাল ফ্লোর প্ল্যান, রুম জোনিং ও ওয়্যারফ্রেম লেআউট ডিজাইন।",
    deliverable: "CAD / DWG / 3D Mesh",
    accent: "text-cyan-400 border-cyan-400/30",
  },
  {
    step: "02",
    titleEn: "High-Poly 3D & Procedural Modeling",
    titleBn: "হাই-পলি ৩ডি ও প্রসিডিউরাল মডেলিং",
    descEn:
      "Custom furniture, bevelled architecture, glass enclosures & micro-surface geometry.",
    descBn:
      "কাস্টম ফার্নিচার, গ্লাস এনক্লোজার এবং সূক্ষ্ম থ্রিডি আর্কিটেকচারাল ডিটেইলিং।",
    deliverable: "GLTF / GLB / Three.js",
    accent: "text-purple-400 border-purple-400/30",
  },
  {
    step: "03",
    titleEn: "PBR Texturing & Raytraced Lighting",
    titleBn: "পিবিআর টেক্সচারিং ও স্টুডিও লাইটিং",
    descEn:
      "Physically based wood, marble & metallic shaders with soft global illumination.",
    descBn:
      "বাস্তবসম্মত কাঠ, মার্বেল ও মেটালিক শেডার এবং সফট শ্যাডো লাইটিং।",
    deliverable: "4K PBR Maps + ACES",
    accent: "text-amber-400 border-amber-400/30",
  },
  {
    step: "04",
    titleEn: "Interactive 60 FPS Web Deployment",
    titleBn: "ইন্টারেক্টিভ ৬০ FPS ওয়েব ডেপ্লয়মেন্ট",
    descEn:
      "GPU-accelerated browser experience with 360° orbit, hotspots & instant configurators.",
    descBn:
      "ব্রাউজারে ৩৬০° রোটেট, রুম হটস্পট এবং ইনস্ট্যান্ট কনফিগারেটরসহ লাইভ ওয়েবসাইট।",
    deliverable: "Next.js + WebGL 2.0",
    accent: "text-emerald-400 border-emerald-400/30",
  },
];

const CASE_STUDIES = [
  {
    code: "CASE-01",
    categoryEn: "ARCHITECTURAL VISUALIZATION",
    categoryBn: "আর্কিটেকচারাল ভিজ্যুয়ালাইজেশন",
    titleEn: "Skyline Villa 360° Interactive Sales Suite",
    titleBn: "স্কাইলাইন ভিলা ৩৬০° ইন্টারেক্টিভ সেলস স্যুট",
    metric: "+68% Buyer Engagement",
    descEn:
      "Replaced static PDF brochures with a live 3D cutaway apartment explorer featuring day/night lighting.",
    descBn:
      "সাধারণ পিডিএফ ব্রোশিওরের বদলে লাইভ ৩ডি কাটঅ্যাওয়ে ফ্ল্যাট ভিউয়ার তৈরি করে বায়ার এনগেজমেন্ট বৃদ্ধি।",
  },
  {
    code: "CASE-02",
    categoryEn: "INDUSTRIAL PRODUCT DESIGN",
    categoryBn: "ইন্ডাস্ট্রিয়াল প্রোডাক্ট ডিজাইন",
    titleEn: "XUBO-01 Spatial Audio Hardware Configurator",
    titleBn: "এক্সুবো-০১ স্পেশাল অডিও হার্ডওয়্যার কনফিগারেটর",
    metric: "3.4x Conversion Lift",
    descEn:
      "Real-time titanium, carbon & gold finish customizer with exploded internal engineering breakdown.",
    descBn:
      "রিয়েল-টাইম টাইটানিয়াম, কার্বন ও গোল্ড ফিনিশ কাস্টমাইজার এবং ৩ডি এক্সপ্লোডেড ভিউ।",
  },
  {
    code: "CASE-03",
    categoryEn: "SPATIAL WEB EXPERIENCE",
    categoryBn: "স্পেশাল ওয়েব এক্সপেরিয়েন্স",
    titleEn: "Quantum GLSL Fluid & Virtual Gallery",
    titleBn: "কোয়ান্টাম জিএলএসএল ফ্লুইড ও ভার্চুয়াল গ্যালারি",
    metric: "60 FPS Mobile & Desktop",
    descEn:
      "Custom vertex/fragment shaders and interactive virtual exhibition rooms built for creative agencies.",
    descBn:
      "ক্রিয়েটিভ এজেন্সির জন্য কাস্টম জিএলএসএল শেডার এবং ইন্টারেক্টিভ ভার্চুয়াল এক্সিবিশন রুম।",
  },
];

export default function DesignShowcaseSections({
  lang,
}: DesignShowcaseSectionsProps) {
  const [activeMood, setActiveMood] = useState<MoodPreset>(MOODBOARDS[0]);
  const [activeAngle, setActiveAngle] = useState(CAMERA_ANGLES[0]);
  const [autoSway, setAutoSway] = useState(true);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const roomMountRef = useRef<HTMLDivElement>(null);
  const activeMoodRef = useRef<MoodPreset>(MOODBOARDS[0]);
  const activeAngleRef = useRef(CAMERA_ANGLES[0]);
  const autoSwayRef = useRef(true);

  useEffect(() => {
    activeMoodRef.current = activeMood;
  }, [activeMood]);

  useEffect(() => {
    activeAngleRef.current = activeAngle;
  }, [activeAngle]);

  useEffect(() => {
    autoSwayRef.current = autoSway;
  }, [autoSway]);

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedText(val);
    setTimeout(() => setCopiedText(null), 1600);
  };

  // Persistent Live 3D Interactive Designer Studio (Zero-Flicker Smooth Transitions)
  useEffect(() => {
    const container = roomMountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(4.6, 3.6, 5.2);
    camera.lookAt(0, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Dynamic Studio Lighting
    const ambient = new THREE.AmbientLight(
      activeMoodRef.current.ambientColor,
      activeMoodRef.current.ambientIntensity
    );
    scene.add(ambient);

    const sunDir = new THREE.DirectionalLight(0xffffff, 1.65);
    sunDir.position.set(5, 8, 6);
    sunDir.castShadow = true;
    sunDir.shadow.mapSize.width = 1024;
    sunDir.shadow.mapSize.height = 1024;
    scene.add(sunDir);

    const moodLamp = new THREE.PointLight(
      activeMoodRef.current.pointLightColor,
      activeMoodRef.current.pointLightIntensity,
      14
    );
    moodLamp.position.set(-0.4, 2.35, -0.35);
    scene.add(moodLamp);

    // Build Detailed 3D Designer Living Room Cutaway
    const roomGroup = new THREE.Group();

    const floorMat = new THREE.MeshStandardMaterial({
      color: activeMoodRef.current.floorColor,
      roughness: 0.42,
      metalness: 0.08,
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: activeMoodRef.current.wallColor,
      roughness: 0.45,
      metalness: 0.05,
    });

    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0b1120,
      roughness: 0.35,
      metalness: 0.35,
    });

    const sofaMat = new THREE.MeshStandardMaterial({
      color: activeMoodRef.current.sofaColor,
      roughness: 0.72,
    });

    const neonMat = new THREE.MeshStandardMaterial({
      color: activeMoodRef.current.accentColor,
      emissive: activeMoodRef.current.accentColor,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });

    const rugMat = new THREE.MeshStandardMaterial({
      color: activeMoodRef.current.accentColor,
      roughness: 0.85,
      transparent: true,
      opacity: 0.42,
    });

    // Architectural Base & Floor Slab
    const basePlinth = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.12, 4.1),
      capMat
    );
    basePlinth.position.y = -0.06;

    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.2, 4.0),
      floorMat
    );
    floor.position.y = 0.08;
    floor.receiveShadow = true;
    roomGroup.add(basePlinth, floor);

    // Back & Left Walls with Architectural Trim
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.15, 0.2),
      wallMat
    );
    backWall.position.set(0, 1.24, -1.9);
    backWall.castShadow = true;
    backWall.receiveShadow = true;

    const backCap = new THREE.Mesh(
      new THREE.BoxGeometry(4.44, 0.07, 0.22),
      capMat
    );
    backCap.position.set(0, 2.34, -1.9);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 2.15, 4.0),
      wallMat
    );
    leftWall.position.set(-2.1, 1.24, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;

    const leftCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.07, 4.04),
      capMat
    );
    leftCap.position.set(-2.1, 2.34, 0);

    roomGroup.add(backWall, backCap, leftWall, leftCap);

    // Glowing Architectural LED Cove Strip
    const ledBar = new THREE.Mesh(
      new THREE.BoxGeometry(3.7, 0.055, 0.055),
      neonMat
    );
    ledBar.position.set(0.1, 2.08, -1.78);
    roomGroup.add(ledBar);

    // Framed Modern Gallery Art
    const artFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.25, 0.82, 0.06),
      capMat
    );
    artFrame.position.set(0.35, 1.38, -1.78);

    const artCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.68, 0.07),
      neonMat
    );
    artCanvas.position.set(0.35, 1.38, -1.77);
    roomGroup.add(artFrame, artCanvas);

    // Floating Wall Shelf on Left Wall
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.05, 1.2),
      capMat
    );
    shelf.position.set(-1.86, 1.42, -0.35);
    shelf.castShadow = true;
    roomGroup.add(shelf);

    // Designer L-Sectional Sofa + Accent Pillows
    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.36, 0.86),
      sofaMat
    );
    sofaBase.position.set(0.35, 0.35, -1.15);
    sofaBase.castShadow = true;

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.46, 0.18),
      sofaMat
    );
    sofaBack.position.set(0.35, 0.65, -1.48);

    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.36, 1.48),
      sofaMat
    );
    sofaChaise.position.set(-0.4, 0.35, -0.55);
    sofaChaise.castShadow = true;

    const pillow1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.28, 0.12),
      neonMat
    );
    pillow1.position.set(-0.35, 0.64, -1.32);
    pillow1.rotation.y = 0.25;

    const pillow2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.28, 0.12),
      neonMat
    );
    pillow2.position.set(1.15, 0.64, -1.32);
    pillow2.rotation.y = -0.25;

    roomGroup.add(sofaBase, sofaBack, sofaChaise, pillow1, pillow2);

    // Circular Rug & Designer Coffee Table
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.18, 0.02, 36),
      rugMat
    );
    rug.position.set(0.58, 0.19, 0.38);
    rug.receiveShadow = true;

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 0.045, 28),
      capMat
    );
    tableTop.position.set(0.58, 0.48, 0.38);
    tableTop.castShadow = true;

    const tableRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.5, 0.012, 12, 36),
      neonMat
    );
    tableRim.rotation.x = Math.PI / 2;
    tableRim.position.set(0.58, 0.48, 0.38);

    const tablePed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.14, 0.28, 16),
      neonMat
    );
    tablePed.position.set(0.58, 0.33, 0.38);

    roomGroup.add(rug, tableTop, tableRim, tablePed);

    // Architectural Floor Lamp & Botanical Plant
    const lampPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 1.5, 12),
      capMat
    );
    lampPole.position.set(-1.55, 0.92, -1.35);

    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.23, 0.28, 18),
      neonMat
    );
    lampShade.position.set(-1.55, 1.66, -1.35);

    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.16, 0.32, 18),
      capMat
    );
    pot.position.set(-1.55, 0.34, 1.15);

    const plant = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.34, 1),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.72 })
    );
    plant.position.set(-1.55, 0.7, 1.15);
    plant.castShadow = true;

    roomGroup.add(lampPole, lampShade, pot, plant);
    scene.add(roomGroup);

    // Interactive Drag Orbit + Smooth Angle & Color Interpolation
    let isDragging = false;
    let prevX = 0;
    let userYaw = 0;

    const targetFloorColor = new THREE.Color();
    const targetWallColor = new THREE.Color();
    const targetSofaColor = new THREE.Color();
    const targetAccentColor = new THREE.Color();
    const targetAmbientColor = new THREE.Color();
    const targetPointColor = new THREE.Color();
    const targetCamPos = new THREE.Vector3();
    const currentLookAt = new THREE.Vector3(0, 0.7, 0);
    const targetLookAt = new THREE.Vector3();

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      userYaw += (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const syncSize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(container);
    window.addEventListener("resize", syncSize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mood = activeMoodRef.current;
      const angle = activeAngleRef.current;

      // Smoothly lerp materials & lights to selected mood
      targetFloorColor.setHex(mood.floorColor);
      targetWallColor.setHex(mood.wallColor);
      targetSofaColor.setHex(mood.sofaColor);
      targetAccentColor.setHex(mood.accentColor);
      targetAmbientColor.setHex(mood.ambientColor);
      targetPointColor.setHex(mood.pointLightColor);

      floorMat.color.lerp(targetFloorColor, 0.08);
      wallMat.color.lerp(targetWallColor, 0.08);
      sofaMat.color.lerp(targetSofaColor, 0.08);
      neonMat.color.lerp(targetAccentColor, 0.08);
      neonMat.emissive.lerp(targetAccentColor, 0.08);
      rugMat.color.lerp(targetAccentColor, 0.08);

      ambient.color.lerp(targetAmbientColor, 0.08);
      ambient.intensity += (mood.ambientIntensity - ambient.intensity) * 0.08;
      moodLamp.color.lerp(targetPointColor, 0.08);
      moodLamp.intensity +=
        (mood.pointLightIntensity - moodLamp.intensity) * 0.08;

      // Smoothly lerp camera to selected preset
      targetCamPos.set(...angle.pos);
      targetLookAt.set(...angle.target);
      camera.position.lerp(targetCamPos, 0.07);
      currentLookAt.lerp(targetLookAt, 0.07);
      camera.lookAt(currentLookAt);

      if (!isDragging && autoSwayRef.current) {
        roomGroup.rotation.y = userYaw + Math.sin(t * 0.65) * 0.24;
      } else {
        roomGroup.rotation.y = userYaw;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", syncSize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. LIVE 3D INTERIOR ATMOSPHERE & BLENDED GRADIENT STUDIO            */}
      {/* =================================================================== */}
      <section className="space-y-6 sm:space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] sm:text-[11px]">
              <Palette className="w-3.5 h-3.5 shrink-0" />
              <span>
                {lang === "en"
                  ? "LIVE 3D INTERIOR MOODBOARD & GRADIENT ENGINE"
                  : "লাইভ ৩ডি ইন্টেরিয়র মুডবোর্ড ও গ্রেডিয়েন্ট স্টুডিও"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {lang === "en"
                ? "Interactive Design Atmosphere Studio"
                : "ইন্টারেক্টিভ ৩ডি ডিজাইন অ্যাটমোস্ফিয়ার স্টুডিও"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            {lang === "en"
              ? "Switch lighting presets to transform the live 3D architectural room in real time, then copy the generated CSS gradient or hex tokens."
              : "যেকোনো থিমে ক্লিক করে রিয়েল-টাইমে ৩ডি রুমের লাইটিং বদলান এবং তৈরি হওয়া CSS গ্রেডিয়েন্ট বা হেক্স কালার কপি করুন।"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#070f2b] via-[#04091b] to-[#070f2b] border border-cyan-400/20 p-4 sm:p-6 lg:p-8 shadow-[0_25px_85px_rgba(0,0,0,0.9)]">
          {/* LEFT 5 COLS: MOOD PRESET CARDS */}
          <div className="min-w-0 lg:col-span-5 space-y-2.5 flex flex-col justify-between">
            {MOODBOARDS.map((mood) => {
              const selected = activeMood.id === mood.id;
              return (
                <button
                  key={mood.id}
                  onClick={() => setActiveMood(mood)}
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-purple-500/15 border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.2)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] text-cyan-300 font-bold tracking-wider">
                      {mood.tag}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {mood.palette.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="w-3.5 h-3.5 rounded-full border border-white/35 shadow-sm"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-display font-bold text-sm sm:text-base text-white">
                    {lang === "en" ? mood.nameEn : mood.nameBn}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {lang === "en" ? mood.descEn : mood.descBn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* RIGHT 7 COLS: LIVE 3D DESIGNER ROOM + GRADIENT INSPECTOR */}
          <div
            className={`min-w-0 lg:col-span-7 rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br ${activeMood.bgGradient} flex flex-col justify-between transition-colors duration-700`}
          >
            {/* Top Camera & Telemetry Control Bar */}
            <div className="p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#040817]/60 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-mono text-[10px] text-slate-300 inline-flex items-center gap-1">
                  <Camera className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span className="hidden sm:inline">VIEW:</span>
                </span>
                {CAMERA_ANGLES.map((angle) => (
                  <button
                    key={angle.id}
                    onClick={() => setActiveAngle(angle)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold transition cursor-pointer border ${
                      activeAngle.id === angle.id
                        ? "bg-cyan-400/20 text-cyan-300 border-cyan-400/50"
                        : "bg-white/[0.04] text-slate-300 border-white/10 hover:text-white"
                    }`}
                  >
                    {lang === "en" ? angle.labelEn : angle.labelBn}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setAutoSway((prev) => !prev)}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/15 font-mono text-[10px] text-slate-200 inline-flex items-center gap-1 cursor-pointer transition"
                  title="Toggle Auto-Orbit"
                >
                  {autoSway ? (
                    <>
                      <Pause className="w-3 h-3 text-cyan-400" />
                      <span>Orbit</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-emerald-400" />
                      <span>Paused</span>
                    </>
                  )}
                </button>

                <span className="px-2.5 py-1 rounded-lg bg-[#050b20]/90 border border-white/15 font-mono text-[10px] text-slate-300 hidden xs:inline-flex sm:inline-flex items-center gap-1">
                  <Rotate3D className="w-3 h-3 text-cyan-400" />
                  <span>{lang === "en" ? "Drag 3D" : "ড্র্যাগ করুন"}</span>
                </span>
              </div>
            </div>

            {/* Live 3D WebGL Living Room Canvas */}
            <div
              ref={roomMountRef}
              className="w-full h-[280px] sm:h-[340px] lg:h-[360px] cursor-grab active:cursor-grabbing touch-none"
            />

            {/* Bottom Blended Gradient Bar + Individual Hex Swatches */}
            <div className="m-3 sm:m-4 space-y-2.5 bg-[#050b20]/90 backdrop-blur-xl border border-white/15 p-3 sm:p-4 rounded-xl shadow-xl">
              {/* Blended Gradient Preview & Copy Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    style={{ background: activeMood.blendedGradientCss }}
                    className="w-10 h-6 rounded-lg border border-white/30 shrink-0 shadow-md"
                  />
                  <code className="font-mono text-[10px] text-cyan-200 truncate block">
                    {activeMood.blendedGradientCss}
                  </code>
                </div>
                <button
                  onClick={() => handleCopy(activeMood.blendedGradientCss)}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 font-mono text-[10px] text-cyan-300 font-bold transition cursor-pointer"
                >
                  {copiedText === activeMood.blendedGradientCss ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>COPIED CSS!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>COPY CSS GRADIENT</span>
                    </>
                  )}
                </button>
              </div>

              {/* Individual Hex Chips */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-slate-400">
                  {lang === "en" ? "DESIGN TOKENS:" : "ডিজাইন কালার টোকেন:"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeMood.palette.map((hex) => (
                    <button
                      key={hex}
                      onClick={() => handleCopy(hex)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-[10px] text-white transition cursor-pointer"
                    >
                      <span
                        style={{ backgroundColor: hex }}
                        className="w-2.5 h-2.5 rounded-full border border-white/40"
                      />
                      <span>{hex}</span>
                      {copiedText === hex ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-300" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. 4-STEP SPATIAL DESIGN & ARCHITECTURE PIPELINE                    */}
      {/* =================================================================== */}
      <section className="space-y-6 sm:space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-mono text-[10px] sm:text-[11px]">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === "en"
                ? "END-TO-END SPATIAL ENGINEERING WORKFLOW"
                : "সম্পূর্ণ থ্রিডি ডিজাইন ও ইঞ্জিনিয়ারিং ওয়ার্কফ্লো"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {lang === "en"
              ? "Spatial Design & WebGL Pipeline"
              : "কনসেপ্ট থেকে লাইভ থ্রিডি ওয়েব পাইপলাইন"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PIPELINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#08102e] to-[#04091b] border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-5 shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-lg bg-white/[0.04] border font-mono text-sm font-extrabold ${item.accent}`}
                  >
                    {item.step}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                  {lang === "en" ? item.titleEn : item.titleBn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === "en" ? item.descEn : item.descBn}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-cyan-300">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3 h-3 text-purple-400" />
                  <span>{item.deliverable}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. FEATURED DESIGN CASE STUDIES & CLIENT TESTIMONIALS               */}
      {/* =================================================================== */}
      <section className="space-y-6 sm:space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] sm:text-[11px]">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>
                {lang === "en"
                  ? "SELECTED ARCHITECTURAL & 3D CASE STUDIES"
                  : "নির্বাচিত আর্কিটেকচারাল ও থ্রিডি কেস স্টাডি"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              {lang === "en"
                ? "Featured Studio Case Studies"
                : "ফিচার্ড ডিজাইন প্রজেক্ট ও ফলাফল"}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.code}
              className="group p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#070d24]/95 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,243,255,0.12)] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md bg-cyan-400/15 border border-cyan-400/25 text-cyan-300 font-bold">
                    {cs.code}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400 font-bold">
                    {cs.metric}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-purple-300 tracking-wider">
                  {lang === "en" ? cs.categoryEn : cs.categoryBn}
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition leading-snug">
                  {lang === "en" ? cs.titleEn : cs.titleBn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === "en" ? cs.descEn : cs.descBn}
                </p>
              </div>

              <a
                href="#architecture-3d"
                className="pt-3 border-t border-white/10 inline-flex items-center justify-between font-mono text-xs text-cyan-300 group-hover:text-white transition"
              >
                <span>
                  {lang === "en" ? "EXPLORE LIVE 3D" : "লাইভ ৩ডি দেখুন"}
                </span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Client Endorsement Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border border-white/15 p-5 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
              {lang === "en"
                ? "“Transforming our static floor plans into an interactive 360° 3D cutaway studio completely elevated how our clients experience architecture online.”"
                : "“আমাদের সাধারণ ফ্লোর প্ল্যানগুলোকে ৩৬০° ইন্টারেক্টিভ থ্রিডি স্টুডিওতে রূপান্তর করার পর ক্লায়েন্টদের প্রেজেন্টেশন অভিজ্ঞতা পুরোপুরি বদলে গেছে।”"}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
              <Quote className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-white">
                Studio Atelier & Partners
              </p>
              <p className="font-mono text-[11px] text-slate-400">
                Principal Spatial Architects
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}