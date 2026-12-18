"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Palette,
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
    id: "nordic",
    nameEn: "Minimalist Nordic Daylight",
    nameBn: "মিনিমালিস্ট নর্ডিক ডেলাইট",
    tag: "SCANDINAVIAN CALM",
    descEn: "Soft alabaster walls, natural bleached oak flooring & diffused daylight.",
    descBn: "নরম সাদা দেয়াল, প্রাকৃতিক ওক কাঠের ফ্লোর ও স্নিগ্ধ দিনের আলো।",
    wallColor: 0xf8fafc,
    floorColor: 0xd4a373,
    sofaColor: 0xe2e8f0,
    accentColor: 0x0284c7,
    ambientColor: 0xffffff,
    ambientIntensity: 1.3,
    pointLightColor: 0xfffbeb,
    pointLightIntensity: 2.2,
    bgGradient: "from-[#cbd5e1] via-[#e2e8f0] to-[#94a3b8]",
    accentHex: "#0284c7",
    palette: ["#F8FAFC", "#D4A373", "#94A3B8", "#0284C7"],
    blendedGradientCss:
      "linear-gradient(135deg, #F8FAFC 0%, #D4A373 35%, #94A3B8 70%, #0284C7 100%)",
  },
  {
    id: "cyber",
    nameEn: "Cyber Spatial Neon",
    nameBn: "সাইবার স্পেশাল নিয়ন",
    tag: "FUTURISTIC STUDIO",
    descEn: "Obsidian matte concrete paired with electric cyan & ultraviolet LED strips.",
    descBn: "ডার্ক অবসিডিয়ান কংক্রিট এবং ইলেকট্রিক সায়ান ও ভায়োলেট এলইডি স্ট্রিপ।",
    wallColor: 0x1e293b,
    floorColor: 0x0f172a,
    sofaColor: 0x475569,
    accentColor: 0x00f3ff,
    ambientColor: 0x38bdf8,
    ambientIntensity: 0.85,
    pointLightColor: 0x00f3ff,
    pointLightIntensity: 4.8,
    bgGradient: "from-[#030718] via-[#091538] to-[#120829]",
    accentHex: "#00f3ff",
    palette: ["#04091E", "#0F172A", "#00F3FF", "#A855F7"],
    blendedGradientCss:
      "linear-gradient(135deg, #04091E 0%, #0F172A 30%, #00F3FF 68%, #A855F7 100%)",
  },
  {
    id: "luxury-gold",
    nameEn: "Warm Champagne & Walnut",
    nameBn: "ওয়ার্ম শ্যাম্পেন ও ওয়ালনাট",
    tag: "5-STAR HOSPITALITY",
    descEn: "Rich American walnut paneling, brushed brass fixtures & amber glow.",
    descBn: "আমেরিকান ওয়ালনাট প্যানেলিং, ব্রাশড ব্রাস ও উষ্ণ অ্যাম্বার লাইটিং।",
    wallColor: 0x3b2c20,
    floorColor: 0x78350f,
    sofaColor: 0xfef3c7,
    accentColor: 0xfbbf24,
    ambientColor: 0xfde68a,
    ambientIntensity: 0.9,
    pointLightColor: 0xf59e0b,
    pointLightIntensity: 4.5,
    bgGradient: "from-[#1c140d] via-[#2e2013] to-[#140e08]",
    accentHex: "#fbbf24",
    palette: ["#1C140D", "#78350F", "#FBBF24", "#FEF3C7"],
    blendedGradientCss:
      "linear-gradient(135deg, #1C140D 0%, #78350F 35%, #FBBF24 72%, #FEF3C7 100%)",
  },
  {
    id: "emerald-villa",
    nameEn: "Biophilic Emerald Atrium",
    nameBn: "বায়োফিলিক এমারেল্ড অ্যাট্রিয়াম",
    tag: "ECO LUXURY",
    descEn: "Indoor botanical greenery, travertine stone & tranquil emerald water glow.",
    descBn: "ইনডোর বোটানিক্যাল সবুজ গাছ, ট্র্যাভার্টাইন পাথর ও এমারেল্ড লাইটিং।",
    wallColor: 0x133b2e,
    floorColor: 0x855834,
    sofaColor: 0xd1fae5,
    accentColor: 0x10b981,
    ambientColor: 0xa7f3d0,
    ambientIntensity: 0.95,
    pointLightColor: 0x10b981,
    pointLightIntensity: 4.2,
    bgGradient: "from-[#041912] via-[#0a2e22] to-[#03120d]",
    accentHex: "#10b981",
    palette: ["#051B14", "#10B981", "#D1FAE5", "#855834"],
    blendedGradientCss:
      "linear-gradient(135deg, #051B14 0%, #10B981 40%, #D1FAE5 75%, #855834 100%)",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    titleEn: "Spatial Concept & CAD Blueprint",
    titleBn: "স্পেশাল কনসেপ্ট ও ক্যাড ব্লুপ্রিন্ট",
    descEn: "Precision architectural floor plans, ergonomic zoning & wireframe structural layout.",
    descBn: "নিখুঁত আর্কিটেকচারাল ফ্লোর প্ল্যান, রুম জোনিং ও ওয়্যারফ্রেম লেআউট ডিজাইন।",
    deliverable: "CAD / DWG / 3D Mesh",
  },
  {
    step: "02",
    titleEn: "High-Poly 3D & Procedural Modeling",
    titleBn: "হাই-পলি ৩ডি ও প্রসিডিউরাল মডেলিং",
    descEn: "Custom furniture, bevelled architecture, glass enclosures & micro-surface geometry.",
    descBn: "কাস্টম ফার্নিচার, গ্লাস এনক্লোজার এবং সূক্ষ্ম থ্রিডি আর্কিটেকচারাল ডিটেইলিং।",
    deliverable: "GLTF / GLB / Three.js",
  },
  {
    step: "03",
    titleEn: "PBR Texturing & Raytraced Lighting",
    titleBn: "পিবিআর টেক্সচারিং ও স্টুডিও লাইটিং",
    descEn: "Physically based wood, marble & metallic shaders with soft global illumination.",
    descBn: "বাস্তবসম্মত কাঠ, মার্বেল ও মেটালিক শেডার এবং সফট শ্যাডো লাইটিং।",
    deliverable: "4K PBR Maps + ACES",
  },
  {
    step: "04",
    titleEn: "Interactive 60 FPS Web Deployment",
    titleBn: "ইন্টারেক্টিভ ৬০ FPS ওয়েব ডেপ্লয়মেন্ট",
    descEn: "GPU-accelerated browser experience with 360° orbit, hotspots & instant configurators.",
    descBn: "ব্রাউজারে ৩৬০° রোটেট, রুম হটস্পট এবং ইনস্ট্যান্ট কনফিগারেটরসহ লাইভ ওয়েবসাইট।",
    deliverable: "Next.js + WebGL 2.0",
  },
];

const CASE_STUDIES = [
  {
    code: "CASE-01",
    categoryEn: "ARCHITECTURAL VISUALIZATION",
    categoryBn: "আর্কিটেকচারাল ভিজ্যুয়ালাইজেশন",
    titleEn: "Skyline Villa 360° Interactive Sales Suite",
    titleBn: "স্কাইলাইন ভিলা ৩৬০° ইন্টারেক্টিভ সেলস স্যুট",
    metric: "+68% Buyer Engagement",
    descEn: "Replaced static PDF brochures with a live 3D cutaway apartment explorer featuring day/night lighting.",
    descBn: "সাধারণ পিডিএফ ব্রোশিওরের বদলে লাইভ ৩ডি কাটঅ্যাওয়ে ফ্ল্যাট ভিউয়ার তৈরি করে বায়ার এনগেজমেন্ট বৃদ্ধি।",
  },
  {
    code: "CASE-02",
    categoryEn: "INDUSTRIAL PRODUCT DESIGN",
    categoryBn: "ইন্ডাস্ট্রিয়াল প্রোডাক্ট ডিজাইন",
    titleEn: "Aether Acoustic Studio Hardware Configurator",
    titleBn: "অ্যাথার অ্যাকোস্টিক স্টুডিও হার্ডওয়্যার কনফিগারেটর",
    metric: "3.4x Conversion Lift",
    descEn: "Real-time titanium, carbon & gold finish customizer with exploded internal engineering breakdown.",
    descBn: "রিয়েল-টাইম টাইটানিয়াম, কার্বন ও গোল্ড ফিনিশ কাস্টমাইজার এবং ৩ডি এক্সপ্লোডেড ভিউ।",
  },
  {
    code: "CASE-03",
    categoryEn: "SPATIAL WEB EXPERIENCE",
    categoryBn: "স্পেশাল ওয়েব এক্সপেরিয়েন্স",
    titleEn: "Quantum GLSL Fluid & Virtual Gallery",
    titleBn: "কোয়ান্টাম জিএলএসএল ফ্লুইড ও ভার্চুয়াল গ্যালারি",
    metric: "60 FPS on Mobile & Desktop",
    descEn: "Custom vertex/fragment shaders and interactive virtual exhibition rooms built for creative agencies.",
    descBn: "ক্রিয়েটিভ এজেন্সির জন্য কাস্টম জিএলএসএল শেডার এবং ইন্টারেক্টিভ ভার্চুয়াল এক্সিবিশন রুম।",
  },
];

export default function DesignShowcaseSections({
  lang,
}: DesignShowcaseSectionsProps) {
  const [activeMood, setActiveMood] = useState<MoodPreset>(MOODBOARDS[1]);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const roomMountRef = useRef<HTMLDivElement>(null);

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedText(val);
    setTimeout(() => setCopiedText(null), 1600);
  };

  // Live 3D Interactive Designer Living Room Vignette
  useEffect(() => {
    const container = roomMountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(4.5, 3.5, 5.2);
    camera.lookAt(0, 0.65, 0);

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
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting tailored to Selected Atmosphere Mood
    const ambient = new THREE.AmbientLight(
      activeMood.ambientColor,
      activeMood.ambientIntensity
    );
    scene.add(ambient);

    const sunDir = new THREE.DirectionalLight(0xffffff, 1.6);
    sunDir.position.set(5, 8, 6);
    sunDir.castShadow = true;
    sunDir.shadow.mapSize.width = 1024;
    sunDir.shadow.mapSize.height = 1024;
    scene.add(sunDir);

    const moodLamp = new THREE.PointLight(
      activeMood.pointLightColor,
      activeMood.pointLightIntensity,
      12
    );
    moodLamp.position.set(-0.5, 2.3, -0.4);
    scene.add(moodLamp);

    // Build 3D Designer Living Room Cutaway
    const roomGroup = new THREE.Group();

    const floorMat = new THREE.MeshStandardMaterial({
      color: activeMood.floorColor,
      roughness: 0.45,
      metalness: 0.08,
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: activeMood.wallColor,
      roughness: 0.42,
      metalness: 0.06,
    });

    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.35,
      metalness: 0.3,
    });

    const sofaMat = new THREE.MeshStandardMaterial({
      color: activeMood.sofaColor,
      roughness: 0.72,
    });

    const neonMat = new THREE.MeshStandardMaterial({
      color: activeMood.accentColor,
      emissive: activeMood.accentColor,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });

    // Floor Slab
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.22, 4.0),
      floorMat
    );
    floor.receiveShadow = true;
    roomGroup.add(floor);

    // Back Wall & Left Wall with Dark Caps
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.1, 0.2),
      wallMat
    );
    backWall.position.set(0, 1.15, -1.9);
    backWall.castShadow = true;
    backWall.receiveShadow = true;

    const backCap = new THREE.Mesh(
      new THREE.BoxGeometry(4.42, 0.07, 0.22),
      capMat
    );
    backCap.position.set(0, 2.22, -1.9);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 2.1, 4.0),
      wallMat
    );
    leftWall.position.set(-2.1, 1.15, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;

    const leftCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.07, 4.02),
      capMat
    );
    leftCap.position.set(-2.1, 2.22, 0);

    roomGroup.add(backWall, backCap, leftWall, leftCap);

    // Glowing Architectural LED Cove Strip on Back Wall
    const ledBar = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.06, 0.06),
      neonMat
    );
    ledBar.position.set(0.1, 1.95, -1.78);
    roomGroup.add(ledBar);

    // Framed Modern Wall Art
    const artFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.78, 0.06),
      capMat
    );
    artFrame.position.set(0.3, 1.28, -1.78);
    const artCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.65, 0.07),
      neonMat
    );
    artCanvas.position.set(0.3, 1.28, -1.77);
    roomGroup.add(artFrame, artCanvas);

    // Designer L-Sectional Sofa
    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.36, 0.85),
      sofaMat
    );
    sofaBase.position.set(0.35, 0.29, -1.15);
    sofaBase.castShadow = true;

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.44, 0.18),
      sofaMat
    );
    sofaBack.position.set(0.35, 0.58, -1.48);

    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.36, 1.45),
      sofaMat
    );
    sofaChaise.position.set(-0.39, 0.29, -0.55);
    sofaChaise.castShadow = true;

    roomGroup.add(sofaBase, sofaBack, sofaChaise);

    // Circular Rug & Designer Coffee Table
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 0.02, 32),
      new THREE.MeshStandardMaterial({
        color: activeMood.accentColor,
        roughness: 0.85,
        transparent: true,
        opacity: 0.45,
      })
    );
    rug.position.set(0.55, 0.12, 0.35);
    rug.receiveShadow = true;

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.05, 24),
      capMat
    );
    tableTop.position.set(0.55, 0.42, 0.35);
    tableTop.castShadow = true;

    const tablePed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.14, 0.28, 16),
      neonMat
    );
    tablePed.position.set(0.55, 0.26, 0.35);

    roomGroup.add(rug, tableTop, tablePed);

    // Architectural Standing Floor Lamp & Botanical Plant
    const lampPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.45, 12),
      capMat
    );
    lampPole.position.set(-1.55, 0.84, -1.35);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 0.28, 16),
      neonMat
    );
    lampShade.position.set(-1.55, 1.56, -1.35);

    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.15, 0.32, 16),
      capMat
    );
    pot.position.set(-1.55, 0.27, 1.15);
    const plant = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.32, 1),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 })
    );
    plant.position.set(-1.55, 0.62, 1.15);
    plant.castShadow = true;

    roomGroup.add(lampPole, lampShade, pot, plant);
    scene.add(roomGroup);

    // Interactive Drag Orbit + Gentle Auto-Sway
    let isDragging = false;
    let prevX = 0;
    let userYaw = 0;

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

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!isDragging) {
        roomGroup.rotation.y = userYaw + Math.sin(t * 0.65) * 0.24;
      } else {
        roomGroup.rotation.y = userYaw;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [activeMood]);

  return (
    <div className="space-y-20 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* =================================================================== */}
      {/* 1. LIVE 3D INTERIOR ATMOSPHERE & BLENDED GRADIENT STUDIO            */}
      {/* =================================================================== */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] mb-3">
              <Palette className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "LIVE 3D INTERIOR MOODBOARD & GRADIENT GENERATOR"
                  : "লাইভ ৩ডি ইন্টেরিয়র মুডবোর্ড ও গ্রেডিয়েন্ট স্টুডিও"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {lang === "en"
                ? "Interactive Design Atmosphere Studio"
                : "ইন্টারেক্টিভ ৩ডি ডিজাইন অ্যাটমোস্ফিয়ার স্টুডিও"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            {lang === "en"
              ? "Transform the live 3D room lighting and copy the blended CSS Gradient code or individual Hex swatches."
              : "বামপাশের থিমে ক্লিক করে লাইভ ৩ডি রুমের লাইটিং বদলান এবং সব রঙের মিশ্রণে তৈরি গ্রেডিয়েন্ট কোড কপি করুন।"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-gradient-to-b from-[#070f2b] via-[#04091b] to-[#070f2b] border border-cyan-400/20 p-4 sm:p-6 shadow-[0_25px_85px_rgba(0,0,0,0.9)]">
          {/* LEFT 5 COLS: MOOD PRESET BUTTONS */}
          <div className="lg:col-span-5 space-y-2.5 flex flex-col justify-between">
            {MOODBOARDS.map((mood) => {
              const selected = activeMood.id === mood.id;
              return (
                <button
                  key={mood.id}
                  onClick={() => setActiveMood(mood)}
                  className={`w-full p-4 rounded-2xl border text-left transition cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.2)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-cyan-300 font-bold">
                      {mood.tag}
                    </span>
                    <div className="flex items-center gap-1">
                      {mood.palette.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="w-3.5 h-3.5 rounded-full border border-white/30"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-display font-bold text-base text-white">
                    {lang === "en" ? mood.nameEn : mood.nameBn}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === "en" ? mood.descEn : mood.descBn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* RIGHT 7 COLS: LIVE 3D DESIGNER ROOM + BLENDED GRADIENT CODE */}
          <div
            className={`lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br ${activeMood.bgGradient} flex flex-col justify-between transition-all duration-500`}
          >
            {/* Top HUD */}
            <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-2">
              <span
                style={{
                  borderColor: activeMood.accentHex,
                  color: activeMood.accentHex,
                }}
                className="px-3 py-1 rounded-full bg-[#050b20]/90 backdrop-blur-md border font-mono text-[11px] font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3" />
                <span>{activeMood.tag}</span>
              </span>

              <span className="px-3 py-1 rounded-full bg-[#050b20]/90 backdrop-blur-md border border-white/15 font-mono text-[11px] text-slate-200 flex items-center gap-1.5">
                <Rotate3D className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {lang === "en" ? "DRAG 3D ROOM" : "৩ডি রুম ঘুরান"}
                </span>
              </span>
            </div>

            {/* Guaranteed Explicit-Height 3D WebGL Living Room Canvas */}
            <div
              ref={roomMountRef}
              style={{ height: "330px" }}
              className="relative z-10 w-full cursor-grab active:cursor-grabbing"
            />

            {/* Bottom Blended Gradient Bar + Individual Hex Swatches */}
            <div className="relative z-10 m-4 space-y-2.5 bg-[#050b20]/92 backdrop-blur-xl border border-white/15 p-3.5 rounded-xl shadow-xl">
              {/* Blended Gradient Preview & Copy Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    style={{ background: activeMood.blendedGradientCss }}
                    className="w-10 h-6 rounded-lg border border-white/30 shrink-0 shadow-md"
                  />
                  <code className="font-mono text-[10px] text-cyan-200 truncate">
                    {activeMood.blendedGradientCss}
                  </code>
                </div>
                <button
                  onClick={() => handleCopy(activeMood.blendedGradientCss)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 font-mono text-[10px] text-cyan-300 font-bold transition cursor-pointer"
                >
                  {copiedText === activeMood.blendedGradientCss ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>COPIED GRADIENT!</span>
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
                  {lang === "en" ? "BASE HEX SWATCHES:" : "বেস হেক্স কালার:"}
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
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-mono text-[11px]">
            <Compass className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "END-TO-END DESIGN WORKFLOW"
                : "সম্পূর্ণ থ্রিডি ডিজাইন ওয়ার্কফ্লো"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            {lang === "en"
              ? "Spatial Design & WebGL Pipeline"
              : "কনসেপ্ট থেকে লাইভ থ্রিডি ওয়েব পাইপলাইন"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PIPELINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="group p-5 rounded-3xl bg-gradient-to-b from-[#08102e] to-[#04091b] border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-cyan-400/80 group-hover:text-cyan-300">
                    {item.step}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {lang === "en" ? item.titleEn : item.titleBn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === "en" ? item.descEn : item.descBn}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 font-mono text-[10px] text-cyan-300">
                OUTPUT: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. FEATURED DESIGN CASE STUDIES & CLIENT TESTIMONIALS               */}
      {/* =================================================================== */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[11px] mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "SELECTED ARCHITECTURAL & 3D CASE STUDIES"
                  : "নির্বাচিত আর্কিটেকচারাল ও থ্রিডি কেস স্টাডি"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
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
              className="group p-6 rounded-3xl bg-[#070d24]/95 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,243,255,0.12)] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-cyan-400/15 text-cyan-300">
                    {cs.code}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400 font-bold">
                    {cs.metric}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-purple-300">
                  {lang === "en" ? cs.categoryEn : cs.categoryBn}
                </p>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition">
                  {lang === "en" ? cs.titleEn : cs.titleBn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === "en" ? cs.descEn : cs.descBn}
                </p>
              </div>

              <a
                href="#architecture-3d"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 group-hover:translate-x-1 transition"
              >
                <span>
                  {lang === "en" ? "EXPLORE LIVE 3D" : "লাইভ ৩ডি দেখুন"}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Client Endorsement Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
              {lang === "en"
                ? "“Transforming our static floor plans into an interactive 360° 3D cutaway studio completely elevated how our clients experience architecture online.”"
                : "“আমাদের সাধারণ ফ্লোর প্ল্যানগুলোকে ৩৬০° ইন্টারেক্টিভ থ্রিডি স্টুডিওতে রূপান্তর করার পর ক্লায়েন্টদের প্রেজেন্টেশন অভিজ্ঞতা পুরোপুরি বদলে গেছে।”"}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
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