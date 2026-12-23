"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type ThemeId = "pool" | "pergola" | "firepit" | "garden";
type CameraView = "hero" | "terrace" | "skyline" | "plan";

interface DecorationTheme {
  id: ThemeId;
  tag: string;
  title: string;
  description: string;
  spec: string;
  stripColor: string;
  accentLight: string;
  tokens: string[];
  gradient: string;
}

const THEMES: DecorationTheme[] = [
  {
    id: "pool",
    tag: "RESORT PENTHOUSE",
    title: "Infinity Pool & Sun Deck",
    description:
      "Illuminated rooftop infinity pool, teakwood sun deck, dual poolside loungers with parasols & perimeter glass LED rails.",
    spec: "AREA: 1,850 SQ.FT • DECK + POOL",
    stripColor: "#38bdf8",
    accentLight: "#7dd3fc",
    tokens: ["#071324", "#0284c7", "#38bdf8", "#8b5a2b"],
    gradient: "linear-gradient(135deg, #071324 0%, #0284c7 50%, #38bdf8 100%)",
  },
  {
    id: "pergola",
    tag: "EXECUTIVE LOUNGE",
    title: "Timber Pergola & Sofa Suite",
    description:
      "Architectural slatted cedar pergola, L-shaped luxury outdoor sofa, marble coffee table & warm amber cove lighting.",
    spec: "AREA: 1,620 SQ.FT • SHADED LOUNGE",
    stripColor: "#f59e0b",
    accentLight: "#fcd34d",
    tokens: ["#111018", "#78350f", "#f59e0b", "#e2e8f0"],
    gradient: "linear-gradient(135deg, #111018 0%, #78350f 50%, #f59e0b 100%)",
  },
  {
    id: "firepit",
    tag: "NIGHTLIFE TERRACE",
    title: "Sky Bar, BBQ & Firepit",
    description:
      "Modern marble bar counter with stools, central glowing ember firepit, lounge seating & panoramic city-light ambiance.",
    spec: "AREA: 2,100 SQ.FT • BAR + FIREPIT",
    stripColor: "#fb923c",
    accentLight: "#fdba74",
    tokens: ["#0f0a14", "#7c2d12", "#fb923c", "#facc15"],
    gradient: "linear-gradient(135deg, #0f0a14 0%, #7c2d12 50%, #fb923c 100%)",
  },
  {
    id: "garden",
    tag: "BIOPHILIC CAD STUDIO",
    title: "CAD Garden & Reflection Pool",
    description:
      "Architectural blueprint grid overlay, stone walkways, sculpted planter beds, zen water strip & cyan perimeter lines.",
    spec: "AREA: 1,940 SQ.FT • CAD BLUEPRINT",
    stripColor: "#00f3ff",
    accentLight: "#22d3ee",
    tokens: ["#030b14", "#064e3b", "#10b981", "#00f3ff"],
    gradient: "linear-gradient(135deg, #030b14 0%, #064e3b 48%, #00f3ff 100%)",
  },
];

export default function RooftopCADDecorations({
  lang = "en",
}: {
  lang?: "en" | "bn";
}) {
  const [activeTheme, setActiveTheme] = useState<ThemeId>("pool");
  const [cameraView, setCameraView] = useState<CameraView>("hero");
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [lightsOn, setLightsOn] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    theme: activeTheme,
    view: cameraView,
    autoOrbit,
    lightsOn,
  });

  useEffect(() => {
    stateRef.current = {
      theme: activeTheme,
      view: cameraView,
      autoOrbit,
      lightsOn,
    };
  }, [activeTheme, cameraView, autoOrbit, lightsOn]);

  const currentTheme = THEMES.find((t) => t.id === activeTheme) || THEMES[0];

  const handleCopy = (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050b18");
    scene.fog = new THREE.FogExp2("#050b18", 0.018);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 160);
    camera.position.set(13, 8.5, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Brighter, Architectural Lighting
    const hemiLight = new THREE.HemisphereLight("#b8d4ff", "#0f172a", 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.35);
    keyLight.position.set(14, 22, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#38bdf8", 0.75);
    rimLight.position.set(-14, 10, -12);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight("#7dd3fc", 5.5, 22);
    accentPoint.position.set(0, 2.8, 0);
    scene.add(accentPoint);

    // Full Moon
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#f0f7ff" })
    );
    moon.position.set(13, 12.5, -24);
    scene.add(moon);

    // Distant High-Rise Building Skyline
    const cityGroup = new THREE.Group();
    const towerMat = new THREE.MeshStandardMaterial({
      color: "#0f1a2e",
      roughness: 0.55,
      metalness: 0.45,
    });
    const winWarm = new THREE.MeshBasicMaterial({ color: "#ffd07b" });
    const winCool = new THREE.MeshBasicMaterial({ color: "#7dd3fc" });
    const skylineSpecs = [
      [-18, -18, 5, 24, 5],
      [-11, -21, 6, 30, 6],
      [-2, -23, 5.5, 22, 5],
      [7, -21, 6.5, 28, 6],
      [16, -18, 5, 25, 5],
      [-21, -7, 5, 20, 6],
      [20, -6, 5.5, 23, 5.5],
    ];
    skylineSpecs.forEach(([x, z, w, h, d], idx) => {
      const building = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), towerMat);
      building.position.set(x, h / 2 - 16, z);
      cityGroup.add(building);

      for (let r = 0; r < 5; r++) {
        for (let c = -1; c <= 1; c++) {
          const pane = new THREE.Mesh(
            new THREE.PlaneGeometry(0.6, 0.7),
            (r + c + idx) % 3 === 0 ? winCool : winWarm
          );
          pane.position.set(x + c * 1.25, -4 + r * 2.1, z + d / 2 + 0.05);
          cityGroup.add(pane);
        }
      }
    });
    scene.add(cityGroup);

    // Main High-Rise Rooftop Building Structure
    const slabMat = new THREE.MeshStandardMaterial({
      color: "#2a3242",
      roughness: 0.6,
      metalness: 0.25,
    });
    const buildingBase = new THREE.Mesh(new THREE.BoxGeometry(12, 4.2, 12), slabMat);
    buildingBase.position.y = -2.1;
    scene.add(buildingBase);

    // Deck Flooring
    const deckMat = new THREE.MeshStandardMaterial({
      color: "#334155",
      roughness: 0.5,
      metalness: 0.2,
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.22, 11.6), deckMat);
    deck.position.y = 0.05;
    scene.add(deck);

    // Staircase Core / Elevator Penthouse on Back Corner
    const coreMat = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.45,
      metalness: 0.35,
    });
    const elevatorCore = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.2, 2.8), coreMat);
    elevatorCore.position.set(-3.8, 1.7, -4.1);
    scene.add(elevatorCore);

    const coreWindow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.1),
      new THREE.MeshPhysicalMaterial({
        color: "#0ea5e9",
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
      })
    );
    coreWindow.position.set(-3.8, 1.65, -2.68);
    scene.add(coreWindow);

    // Perimeter LED Strips & Glass Railings
    const stripMat = new THREE.MeshBasicMaterial({ color: "#38bdf8" });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#bae6fd",
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
    });
    const rails: [number, number, number, number, number][] = [
      [0, 5.75, 11.6, 0.08, 0.08],
      [0, -5.75, 11.6, 0.08, 0.08],
      [5.75, 0, 0.08, 11.6, 0.08],
      [-5.75, 0, 0.08, 11.6, 0.08],
    ];
    rails.forEach(([x, z, w, d]) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, d), stripMat);
      strip.position.set(x, 0.22, z);
      scene.add(strip);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, d), glassMat);
      glass.position.set(x, 0.78, z);
      scene.add(glass);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.07, d),
        new THREE.MeshStandardMaterial({ color: "#0f172a", metalness: 0.7 })
      );
      cap.position.set(x, 1.32, z);
      scene.add(cap);
    });

    // Helper: Modern Architectural Planter Box
    const createPlanter = (x: number, z: number, w = 1.4, d = 1.4) => {
      const g = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.65, d),
        new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.55 })
      );
      box.position.y = 0.45;
      g.add(box);

      const foliage = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.85, 0.55, d * 0.85),
        new THREE.MeshStandardMaterial({ color: "#15803d", roughness: 0.85 })
      );
      foliage.position.y = 0.9;
      g.add(foliage);

      g.position.set(x, 0, z);
      return g;
    };
    scene.add(createPlanter(4.7, -4.7), createPlanter(-4.7, 4.7), createPlanter(4.7, 4.7));

    // ================= THEME 1: INFINITY POOL & SUN DECK =================
    const poolGroup = new THREE.Group();
    const woodDeck = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 0.14, 5.2),
      new THREE.MeshStandardMaterial({ color: "#7c4a24", roughness: 0.75 })
    );
    woodDeck.position.set(1.1, 0.22, 1.5);
    poolGroup.add(woodDeck);

    const poolWater = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.18, 3.3),
      new THREE.MeshStandardMaterial({
        color: "#0284c7",
        emissive: "#0369a1",
        emissiveIntensity: 0.7,
        roughness: 0.1,
        metalness: 0.3,
      })
    );
    poolWater.position.set(1.8, 0.24, -2.1);
    poolGroup.add(poolWater);

    // Dual Sun Loungers
    [-1.1, 1.1].forEach((offset) => {
      const lounger = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.28, 2.2),
        new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.4 })
      );
      lounger.position.set(1.1 + offset, 0.42, 2.1);
      poolGroup.add(lounger);
    });

    // Beach Parasol Umbrella
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: "#cbd5e1", metalness: 0.8 })
    );
    pole.position.set(1.1, 1.5, 2.1);
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(1.75, 0.65, 8),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.7 })
    );
    canopy.position.set(1.1, 2.85, 2.1);
    poolGroup.add(pole, canopy);
    scene.add(poolGroup);

    // ================= THEME 2: TIMBER PERGOLA & LOUNGE =================
    const pergolaGroup = new THREE.Group();
    const timberMat = new THREE.MeshStandardMaterial({ color: "#92400e", roughness: 0.65 });
    [
      [-1.5, -1.5],
      [4.2, -1.5],
      [-1.5, 3.6],
      [4.2, 3.6],
    ].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.2, 0.26), timberMat);
      col.position.set(px, 1.7, pz);
      pergolaGroup.add(col);
    });
    for (let i = 0; i < 9; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.16, 0.22), timberMat);
      slat.position.set(1.35, 3.3, -1.5 + i * 0.64);
      pergolaGroup.add(slat);
    }
    // L-Shaped Outdoor Sofa
    const sofaMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.8 });
    const sofaA = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.65, 1.1), sofaMat);
    sofaA.position.set(1.35, 0.5, -0.4);
    const sofaB = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 2.8), sofaMat);
    sofaB.position.set(2.7, 0.5, 1.2);
    const coffeeTable = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.36, 1.1),
      new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.3 })
    );
    coffeeTable.position.set(0.7, 0.38, 1.5);
    pergolaGroup.add(sofaA, sofaB, coffeeTable);
    scene.add(pergolaGroup);

    // ================= THEME 3: SKY BAR, BBQ & FIREPIT =================
    const firepitGroup = new THREE.Group();
    const barCounter = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.15, 1.1),
      new THREE.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.25 })
    );
    barCounter.position.set(1.5, 0.72, -3.2);
    firepitGroup.add(barCounter);

    [0, 1.5, 3.0].forEach((sx) => {
      const stool = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.24, 0.78, 16),
        new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.5 })
      );
      stool.position.set(sx, 0.55, -2.1);
      firepitGroup.add(stool);
    });

    const fireTable = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.25, 0.48, 24),
      new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.6 })
    );
    fireTable.position.set(1.2, 0.4, 1.8);
    const emberGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.14, 18),
      new THREE.MeshBasicMaterial({ color: "#ff7b00" })
    );
    emberGlow.position.set(1.2, 0.66, 1.8);
    firepitGroup.add(fireTable, emberGlow);
    scene.add(firepitGroup);

    // ================= THEME 4: BIOPHILIC CAD GARDEN =================
    const cadGroup = new THREE.Group();
    const cadGrid = new THREE.GridHelper(11.4, 18, "#00f3ff", "#0e7490");
    cadGrid.position.y = 0.2;
    cadGroup.add(cadGrid);

    const zenWater = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.16, 4.4),
      new THREE.MeshStandardMaterial({
        color: "#0d9488",
        emissive: "#0f766e",
        emissiveIntensity: 0.6,
        roughness: 0.1,
      })
    );
    zenWater.position.set(1.4, 0.22, 0.8);
    cadGroup.add(zenWater);
    scene.add(cadGroup);

    // Mouse drag orbit
    let isDragging = false;
    let prevX = 0;
    let orbitAngle = 0.72;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      orbitAngle -= (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const { theme, view, autoOrbit: orbiting, lightsOn: powered } = stateRef.current;

      const selected = THEMES.find((item) => item.id === theme) || THEMES[0];
      stripMat.color.set(powered ? selected.stripColor : "#1e293b");
      accentPoint.color.set(selected.accentLight);
      accentPoint.intensity = powered ? 6.0 : 0.8;

      poolGroup.visible = theme === "pool";
      pergolaGroup.visible = theme === "pergola";
      firepitGroup.visible = theme === "firepit";
      cadGroup.visible = theme === "garden";

      if (orbiting && !isDragging && view === "hero") {
        orbitAngle += 0.0022;
      }

      const target = new THREE.Vector3();
      if (view === "hero") {
        target.set(Math.sin(orbitAngle) * 15.5, 8.8, Math.cos(orbitAngle) * 15.5);
      } else if (view === "terrace") {
        target.set(7.5, 4.2, 8.5);
      } else if (view === "skyline") {
        target.set(-9.5, 5.5, 11.5);
      } else {
        target.set(0, 17.5, 0.25);
      }

      camera.position.lerp(target, 0.06);
      camera.lookAt(0, 0.8, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div className="mb-10 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-[11px] font-mono tracking-[0.2em] text-cyan-300 uppercase mb-3">
          <span>
            {lang === "bn"
              ? "হাই-রাইজ বিল্ডিং ও রুফটপ ডেকোরেশন কনফিগারেটর"
              : "HIGH-RISE ROOFTOP DECORATION CONFIGURATOR"}
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          {lang === "bn"
            ? "বড় বিল্ডিংয়ের ছাদ ডেকোরেশন স্টুডিও"
            : "Architectural Building Rooftop Studio"}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 4 Selectable Building Rooftop Decorations */}
        <div className="lg:col-span-4 flex flex-col gap-3.5">
          {THEMES.map((item) => {
            const isSelected = item.id === activeTheme;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTheme(item.id)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? "bg-[#0a162c]/95 border-cyan-400/60 shadow-[0_0_30px_rgba(0,243,255,0.16)]"
                    : "bg-[#070d1d]/85 border-white/10 hover:border-white/25 hover:bg-[#0b1328]/90"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-[0.18em] text-cyan-300/90 uppercase">
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {item.tokens.map((hex) => (
                      <span
                        key={hex}
                        className="w-2.5 h-2.5 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-2.5">
                  {item.description}
                </p>
                <div className="text-[10px] font-mono text-slate-300/80 bg-white/[0.04] inline-block px-2 py-0.5 rounded border border-white/10">
                  {item.spec}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Live 3D Architectural Viewport */}
        <div className="lg:col-span-8 flex flex-col rounded-3xl border border-white/10 bg-[#050a18]/95 overflow-hidden shadow-[0_25px_75px_rgba(0,0,0,0.88)]">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#070e20]/90">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase mr-1">
                VIEW:
              </span>
              {(
                [
                  ["hero", "Isometric Hero"],
                  ["terrace", "Terrace Focus"],
                  ["skyline", "Skyline"],
                  ["plan", "CAD Plan"],
                ] as [CameraView, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setCameraView(id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    cameraView === id
                      ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/40"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setLightsOn((prev) => !prev)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-all ${
                  lightsOn
                    ? "border-amber-400/40 bg-amber-400/15 text-amber-300"
                    : "border-white/15 bg-white/5 text-slate-400"
                }`}
              >
                {lightsOn ? "Lights ON" : "Lights OFF"}
              </button>
              <button
                onClick={() => setAutoOrbit((prev) => !prev)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-all ${
                  autoOrbit
                    ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                    : "border-white/15 bg-white/5 text-slate-400"
                }`}
              >
                Orbit
              </button>
            </div>
          </div>

          {/* 3D Canvas */}
          <div
            ref={mountRef}
            className="w-full h-[390px] sm:h-[450px] cursor-grab active:cursor-grabbing relative"
          />

          {/* Bottom Design Tokens Bar */}
          <div className="px-4 py-3.5 border-t border-white/10 bg-[#070e20]/90 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-lg border border-white/20 shrink-0"
                  style={{ background: currentTheme.gradient }}
                />
                <code className="text-[11px] font-mono text-slate-300 truncate max-w-[340px] sm:max-w-[440px]">
                  {currentTheme.gradient}
                </code>
              </div>

              <button
                onClick={() => handleCopy(currentTheme.gradient)}
                className="px-3.5 py-1.5 rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-[11px] font-mono text-cyan-300 hover:bg-cyan-400/25 transition-all"
              >
                {copied ? "COPIED!" : "COPY CSS GRADIENT"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/5">
              <span className="text-[10px] font-mono text-slate-400 uppercase mr-1">
                DESIGN TOKENS:
              </span>
              {currentTheme.tokens.map((hex) => (
                <button
                  key={hex}
                  onClick={() => handleCopy(hex)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-[11px] font-mono text-slate-200 transition-all"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                  <span>{hex}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}