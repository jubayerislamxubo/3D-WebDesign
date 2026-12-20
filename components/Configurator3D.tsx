"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Box,
  Eye,
  Layers,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

interface Configurator3DProps {
  lang: "en" | "bn";
}

const ACCENT_FINISHES = [
  {
    name: "Cyber Cyan",
    nameBn: "সাইবার সায়ান",
    hex: "#00f3ff",
    colorInt: 0x00f3ff,
  },
  {
    name: "Royal Amethyst",
    nameBn: "রয়্যাল পার্পল",
    hex: "#a855f7",
    colorInt: 0xa855f7,
  },
  {
    name: "Solar Gold",
    nameBn: "সোলার গোল্ড",
    hex: "#f59e0b",
    colorInt: 0xf59e0b,
  },
  {
    name: "Crimson Titanium",
    nameBn: "ক্রিমসন রেড",
    hex: "#f43f5e",
    colorInt: 0xf43f5e,
  },
];

const CAMERA_VIEWS = [
  { id: "hero", label: "3/4 Hero", rotX: 0.18, rotY: -0.45, zoom: 5.2 },
  { id: "side", label: "Side Profile", rotX: 0.05, rotY: Math.PI / 2, zoom: 4.8 },
  { id: "driver", label: "Driver CAD", rotX: 0.35, rotY: 0.85, zoom: 4.2 },
];

export default function Configurator3D({ lang }: Configurator3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedFinish, setSelectedFinish] = useState(ACCENT_FINISHES[0]);
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeView, setActiveView] = useState("hero");

  const explodedRef = useRef(false);
  const wireframeRef = useRef(false);
  const autoRotateRef = useRef(true);
  const accentMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const allMeshesRef = useRef<THREE.Mesh[]>([]);
  const targetRotRef = useRef({ x: 0.18, y: -0.45 });
  const targetZoomRef = useRef(5.2);
  const mobileZoomScaleRef = useRef(1.0);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    allMeshesRef.current.forEach((m) => {
      const mat = m.material as
        | THREE.MeshStandardMaterial
        | THREE.MeshPhysicalMaterial;
      if (mat && "wireframe" in mat) {
        mat.wireframe = wireframe;
      }
    });
  }, [wireframe]);

  useEffect(() => {
    accentMaterialsRef.current.forEach((mat) => {
      mat.color.setHex(selectedFinish.colorInt);
      mat.emissive.setHex(selectedFinish.colorInt);
    });
  }, [selectedFinish]);

  const handleSelectView = (view: (typeof CAMERA_VIEWS)[number]) => {
    setActiveView(view.id);
    setAutoRotate(false);
    targetRotRef.current = { x: view.rotX, y: view.rotY };
    targetZoomRef.current = view.zoom;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const initW = container.clientWidth || 320;
    const initH = container.clientHeight || 290;
    mobileZoomScaleRef.current = initW < 460 ? 1.18 : 1.0;

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 100);
    camera.position.set(0, 0.25, 5.2 * mobileZoomScaleRef.current);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLightCyan = new THREE.PointLight(0x00f3ff, 14, 18);
    rimLightCyan.position.set(-4, 2, -3);
    scene.add(rimLightCyan);

    const rimLightPurple = new THREE.PointLight(0xa855f7, 12, 18);
    rimLightPurple.position.set(4, -2, 3);
    scene.add(rimLightPurple);

    const productGroup = new THREE.Group();
    productGroup.rotation.set(0.18, -0.45, 0);
    scene.add(productGroup);

    const matteBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1021,
      metalness: 0.78,
      roughness: 0.26,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
    });

    const chromeMetalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.95,
      roughness: 0.15,
    });

    const plushCushionMat = new THREE.MeshStandardMaterial({
      color: 0x161d35,
      metalness: 0.15,
      roughness: 0.72,
    });

    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: selectedFinish.colorInt,
      emissive: selectedFinish.colorInt,
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.2,
    });

    const driverGoldMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.9,
      roughness: 0.25,
    });

    accentMaterialsRef.current = [accentGlowMat];
    const meshes: THREE.Mesh[] = [];

    const headbandGroup = new THREE.Group();
    productGroup.add(headbandGroup);

    const archGeo = new THREE.TorusGeometry(1.18, 0.085, 24, 90, Math.PI);
    const archMesh = new THREE.Mesh(archGeo, matteBodyMat);
    archMesh.position.y = 0.25;
    headbandGroup.add(archMesh);
    meshes.push(archMesh);

    const padGeo = new THREE.TorusGeometry(
      1.09,
      0.065,
      20,
      70,
      Math.PI * 0.62
    );
    const padMesh = new THREE.Mesh(padGeo, plushCushionMat);
    padMesh.position.y = 0.25;
    padMesh.rotation.z = Math.PI * 0.19;
    headbandGroup.add(padMesh);
    meshes.push(padMesh);

    const bandGlowGeo = new THREE.TorusGeometry(
      1.265,
      0.015,
      12,
      80,
      Math.PI * 0.76
    );
    const bandGlowMesh = new THREE.Mesh(bandGlowGeo, accentGlowMat);
    bandGlowMesh.position.y = 0.25;
    bandGlowMesh.rotation.z = Math.PI * 0.12;
    headbandGroup.add(bandGlowMesh);
    meshes.push(bandGlowMesh);

    [-1, 1].forEach((side) => {
      const armGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.52, 16);
      const arm = new THREE.Mesh(armGeo, chromeMetalMat);
      arm.position.set(side * 1.18, 0.05, 0);
      headbandGroup.add(arm);
      meshes.push(arm);
    });

    const buildEarcup = (side: -1 | 1) => {
      const cupRoot = new THREE.Group();
      cupRoot.position.set(side * 1.14, -0.22, 0);
      productGroup.add(cupRoot);

      const shellGeo = new THREE.CylinderGeometry(0.56, 0.62, 0.26, 48);
      shellGeo.rotateZ(Math.PI / 2);
      const shell = new THREE.Mesh(shellGeo, matteBodyMat);
      shell.position.x = side * 0.16;
      cupRoot.add(shell);
      meshes.push(shell);

      const outerHaloGeo = new THREE.TorusGeometry(0.56, 0.022, 16, 64);
      outerHaloGeo.rotateY(Math.PI / 2);
      const outerHalo = new THREE.Mesh(outerHaloGeo, accentGlowMat);
      outerHalo.position.x = side * 0.29;
      cupRoot.add(outerHalo);
      meshes.push(outerHalo);

      const capGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.05, 40);
      capGeo.rotateZ(Math.PI / 2);
      const cap = new THREE.Mesh(capGeo, chromeMetalMat);
      cap.position.x = side * 0.3;
      cupRoot.add(cap);
      meshes.push(cap);

      const driverGroup = new THREE.Group();
      cupRoot.add(driverGroup);

      const diaphragmGeo = new THREE.CylinderGeometry(0.42, 0.34, 0.08, 40);
      diaphragmGeo.rotateZ(Math.PI / 2);
      const diaphragm = new THREE.Mesh(diaphragmGeo, driverGoldMat);
      driverGroup.add(diaphragm);
      meshes.push(diaphragm);

      const coilGeo = new THREE.TorusGeometry(0.26, 0.028, 16, 48);
      coilGeo.rotateY(Math.PI / 2);
      const coil = new THREE.Mesh(coilGeo, accentGlowMat);
      coil.position.x = -side * 0.04;
      driverGroup.add(coil);
      meshes.push(coil);

      const cushionGeo = new THREE.TorusGeometry(0.48, 0.145, 24, 56);
      cushionGeo.rotateY(Math.PI / 2);
      const cushion = new THREE.Mesh(cushionGeo, plushCushionMat);
      cushion.position.x = -side * 0.14;
      cupRoot.add(cushion);
      meshes.push(cushion);

      return { cupRoot, shell, outerHalo, cap, driverGroup, cushion };
    };

    const leftCup = buildEarcup(-1);
    const rightCup = buildEarcup(1);

    const baseGroup = new THREE.Group();
    baseGroup.position.y = -1.25;
    productGroup.add(baseGroup);

    const baseRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.012, 12, 90),
      accentGlowMat
    );
    baseRing1.rotation.x = Math.PI / 2;
    baseGroup.add(baseRing1);

    const baseRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.008, 12, 72),
      chromeMetalMat
    );
    baseRing2.rotation.x = Math.PI / 2;
    baseGroup.add(baseRing2);

    allMeshesRef.current = meshes;

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetRotRef.current.y += dx * 0.012;
      targetRotRef.current.x = Math.max(
        -0.85,
        Math.min(0.85, targetRotRef.current.x + dy * 0.012)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (autoRotateRef.current && !isDragging) {
        targetRotRef.current.y += 0.007;
      }

      productGroup.rotation.y +=
        (targetRotRef.current.y - productGroup.rotation.y) * 0.1;
      productGroup.rotation.x +=
        (targetRotRef.current.x - productGroup.rotation.x) * 0.1;

      const desiredZ = targetZoomRef.current * mobileZoomScaleRef.current;
      camera.position.z += (desiredZ - camera.position.z) * 0.08;

      productGroup.position.y = Math.sin(elapsed * 1.8) * 0.055;
      baseRing1.rotation.z = elapsed * 0.4;
      baseRing2.rotation.z = -elapsed * 0.6;

      const exp = explodedRef.current;
      headbandGroup.position.y +=
        ((exp ? 0.42 : 0) - headbandGroup.position.y) * 0.1;

      leftCup.cupRoot.position.x +=
        ((exp ? -1.42 : -1.14) - leftCup.cupRoot.position.x) * 0.1;
      rightCup.cupRoot.position.x +=
        ((exp ? 1.42 : 1.14) - rightCup.cupRoot.position.x) * 0.1;

      leftCup.shell.position.x +=
        ((exp ? -0.45 : -0.16) - leftCup.shell.position.x) * 0.1;
      leftCup.outerHalo.position.x +=
        ((exp ? -0.68 : -0.29) - leftCup.outerHalo.position.x) * 0.1;
      leftCup.cap.position.x +=
        ((exp ? -0.82 : -0.3) - leftCup.cap.position.x) * 0.1;
      leftCup.cushion.position.x +=
        ((exp ? 0.36 : 0.14) - leftCup.cushion.position.x) * 0.1;

      rightCup.shell.position.x +=
        ((exp ? 0.45 : 0.16) - rightCup.shell.position.x) * 0.1;
      rightCup.outerHalo.position.x +=
        ((exp ? 0.68 : 0.29) - rightCup.outerHalo.position.x) * 0.1;
      rightCup.cap.position.x +=
        ((exp ? 0.82 : 0.3) - rightCup.cap.position.x) * 0.1;
      rightCup.cushion.position.x +=
        ((exp ? -0.36 : -0.14) - rightCup.cushion.position.x) * 0.1;

      renderer.render(scene, camera);
    };
    animate();

    const syncSize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        mobileZoomScaleRef.current = w < 460 ? 1.18 : 1.0;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(container);
    window.addEventListener("resize", syncSize);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", syncSize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="configurator"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-x-clip"
    >
      <div className="obsidian-glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center border border-purple-400/20 shadow-[0_25px_90px_rgba(0,0,0,0.85)]">
        {/* Left Interactive 3D Product Stage (Clean Non-Overlapping Frame) */}
        <div className="min-w-0 lg:col-span-7 flex flex-col gap-2.5">
          {/* Top Camera Angle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono text-purple-300 bg-white/[0.04] border border-purple-400/30 inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-purple-400 shrink-0" />
              <span>STUDIO PBR • 360° CAD</span>
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {CAMERA_VIEWS.map((view) => (
                <button
                  key={view.id}
                  onClick={() => handleSelectView(view)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer border ${
                    activeView === view.id
                      ? "bg-cyan-400/20 text-cyan-300 border-cyan-400/50"
                      : "bg-white/[0.04] text-slate-300 border-white/10 hover:text-white"
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Canvas Viewport */}
          <div
            ref={mountRef}
            className="w-full h-[290px] sm:h-[390px] lg:h-[460px] rounded-2xl bg-[radial-gradient(circle_at_center,#0c1430_0%,#030510_85%)] border border-white/10 cursor-grab active:cursor-grabbing touch-none shadow-[inset_0_0_60px_rgba(0,243,255,0.06)] overflow-hidden"
          />

          {/* Bottom Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono text-slate-300 bg-white/[0.04] border border-white/10">
              {lang === "en"
                ? "Drag 360° to rotate • Tap Explode for CAD view"
                : "৩৬০° ঘুরাতে ড্র্যাগ করুন • CAD ভিউ দেখতে Explode চাপুন"}
            </span>

            <span className="px-3 py-1 rounded-full text-[10px] font-mono text-cyan-300 bg-cyan-400/10 border border-cyan-400/25">
              {selectedFinish.name.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Right Luxury Hardware Configurator Panel */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-purple-400">
            <Box className="w-4 h-4 shrink-0" />
            <span>04 / 3D PRODUCT CONFIGURATOR</span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight break-words">
              XUBO-01 Spatial Audio Pod
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {lang === "en"
                ? "Customize anodized finishes, inspect the internal 40mm acoustic drivers with Exploded CAD View, or toggle wireframe mesh topology."
                : "হেডফোনের কালার পরিবর্তন করুন, Exploded CAD ভিউতে ভেতরের ৪০মিমি অ্যাকোস্টিক ড্রাইভার দেখুন অথবা ওয়্যারফ্রেম মেশ অন করুন।"}
            </p>
          </div>

          {/* Finish Swatches */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 truncate">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">
                  {lang === "en" ? "NEON ACCENT FINISH" : "কালার ফিনিশ"}
                </span>
              </span>
              <span className="font-mono font-bold text-white shrink-0">
                {lang === "en" ? selectedFinish.name : selectedFinish.nameBn}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              {ACCENT_FINISHES.map((finish) => (
                <button
                  key={finish.name}
                  onClick={() => setSelectedFinish(finish)}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all cursor-pointer relative ${
                    selectedFinish.name === finish.name
                      ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#050816]"
                      : "opacity-75 hover:opacity-100 hover:scale-105"
                  }`}
                  style={{
                    backgroundColor: finish.hex,
                    boxShadow:
                      selectedFinish.name === finish.name
                        ? `0 0 20px ${finish.hex}`
                        : "none",
                  }}
                  title={finish.name}
                />
              ))}
            </div>
          </div>

          {/* CAD Action Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              onClick={() => setExploded(!exploded)}
              className={`w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                exploded
                  ? "bg-cyan-400 text-slate-950 border-cyan-400 shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                  : "bg-white/5 text-white border-white/15 hover:border-cyan-400/50"
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {exploded ? "Assemble" : "Explode Parts"}
              </span>
            </button>

            <button
              onClick={() => setWireframe(!wireframe)}
              className={`w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                wireframe
                  ? "bg-purple-500 text-white border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                  : "bg-white/5 text-white border-white/15 hover:border-purple-400/50"
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {wireframe ? "Solid PBR" : "Wireframe"}
              </span>
            </button>

            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                autoRotate
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                  : "bg-white/5 text-slate-300 border-white/15 hover:text-white"
              }`}
            >
              <RotateCw
                className={`w-4 h-4 shrink-0 ${autoRotate ? "animate-spin" : ""}`}
                style={{ animationDuration: "6s" }}
              />
              <span className="truncate">
                {autoRotate ? "Spin: ON" : "Spin: OFF"}
              </span>
            </button>
          </div>

          {/* Hardware Spec Pills */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2 sm:gap-3 text-center">
            <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/10 min-w-0">
              <p className="font-mono font-bold text-xs sm:text-sm text-cyan-400">
                40mm
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5 truncate">
                Beryllium Driver
              </p>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/10 min-w-0">
              <p className="font-mono font-bold text-xs sm:text-sm text-purple-400">
                -48dB
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5 truncate">
                Hybrid ANC
              </p>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/10 min-w-0">
              <p className="font-mono font-bold text-xs sm:text-sm text-emerald-400">
                48 Hrs
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5 truncate">
                Spatial Audio
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}