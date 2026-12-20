"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Compass,
  Eye,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

interface VirtualTourProps {
  lang: "en" | "bn";
}

interface HotspotItem {
  id: string;
  title: string;
  titleBn: string;
  spec: string;
  desc: string;
  descBn: string;
}

const SPATIAL_ROOMS = [
  {
    id: 0,
    code: "01",
    name: "Cyber Design Atrium",
    nameBn: "সাইবার ডিজাইন অ্যাট্রিয়াম",
    desc: "Main holographic architectural studio where Next.js & spatial 3D interfaces are prototyped.",
    descBn: "হোলোগ্রাফিক স্টুডিও যেখানে আধুনিক Next.js ও ৩ডি ওয়েব ইন্টারফেস ডিজাইন করা হয়।",
    primaryHex: "#00f3ff",
    secondaryHex: "#38bdf8",
    bgTop: "#030b1f",
    bgHorizon: "#082f49",
    primaryInt: 0x00f3ff,
    secondaryInt: 0x38bdf8,
    hotspots: [
      {
        id: "h1",
        title: "Spatial UI Grid Core",
        titleBn: "স্পেশাল UI গ্রিড কোর",
        spec: "TAILWIND • FRAMER • GSAP",
        desc: "Responsive fluid layout engine calibrated for 4K desktop & mobile viewports.",
        descBn: "৪কে ডেস্কটপ ও মোবাইলের জন্য নিখুঁত রেসপনসিভ লেআউট ইঞ্জিন।",
      },
      {
        id: "h2",
        title: "Real-Time PBR Lighting",
        titleBn: "রিয়েল-টাইম PBR লাইটিং",
        spec: "THREE.JS • WEBGL 2.0",
        desc: "Physically based reflections and 60FPS interactive camera choreography.",
        descBn: "ফিজিক্যালি-বেজড রিফ্লেকশন ও ৬০ FPS ইন্টার‍্যাক্টিভ ক্যামেরা সিস্টেম।",
      },
      {
        id: "h3",
        title: "Design Token Vault",
        titleBn: "ডিজাইন টোকেন ভল্ট",
        spec: "TYPESCRIPT • ATOMIC UI",
        desc: "Modular component architecture built for rapid enterprise deployment.",
        descBn: "দ্রুত এন্টারপ্রাইজ ডিপ্লয়মেন্টের জন্য মডুলার কম্পোনেন্ট আর্কিটেকচার।",
      },
    ] as HotspotItem[],
  },
  {
    id: 1,
    code: "02",
    name: "GLSL Shader Foundry",
    nameBn: "GLSL শেডার ফাউন্ড্রি",
    desc: "High-frequency GPU compute chamber running custom vertex & fragment distortion shaders.",
    descBn: "হাই-স্পিড GPU চেম্বার যেখানে কাস্টম ওয়েবজিএল ও ফ্লুইড শেডার তৈরি করা হয়।",
    primaryHex: "#a855f7",
    secondaryHex: "#ec4899",
    bgTop: "#0d041c",
    bgHorizon: "#3b0764",
    primaryInt: 0xa855f7,
    secondaryInt: 0xec4899,
    hotspots: [
      {
        id: "s1",
        title: "Liquid Wave Synthesizer",
        titleBn: "লিকুইড ওয়েভ সিন্থেসাইজার",
        spec: "GLSL FRAGMENT • FBM NOISE",
        desc: "Procedural simplex & FBM plasma waves reacting at sub-millisecond latency.",
        descBn: "মিলিসেকেন্ড রেসপন্সে কাজ করা প্রোসিডুরাল প্লাজমা ওয়েভ ইঞ্জিন।",
      },
      {
        id: "s2",
        title: "Chromatic RGB Lens",
        titleBn: "ক্রোম্যাটিক RGB লেন্স",
        spec: "POST-PROCESSING PIPELINE",
        desc: "Dynamic optical dispersion and shockwave displacement matrices.",
        descBn: "ডাইনামিক অপটিক্যাল ডিসপারশন এবং শকওয়েভ ডিসপ্লেসমেন্ট সিস্টেম।",
      },
      {
        id: "s3",
        title: "60FPS Frame Scheduler",
        titleBn: "৬০FPS ফ্রেম শিডিউলার",
        spec: "HARDWARE ACCELERATED",
        desc: "Zero-drop GPU memory management across mobile and desktop browsers.",
        descBn: "মোবাইল ও ডেস্কটপ ব্রাউজারে স্মুথ GPU মেমোরি অপ্টিমাইজেশন।",
      },
    ] as HotspotItem[],
  },
  {
    id: 2,
    code: "03",
    name: "MERN Cloud Vault",
    nameBn: "MERN ক্লাউড ভল্ট",
    desc: "Distributed full-stack server hub powering Amar Shop & Madrasa Management clusters.",
    descBn: "Amar Shop ও Madrasa Management পরিচালনাকারী ডিস্ট্রিবিউটেড ক্লাউড সার্ভার হাব।",
    primaryHex: "#10b981",
    secondaryHex: "#00f3ff",
    bgTop: "#021310",
    bgHorizon: "#064e3b",
    primaryInt: 0x10b981,
    secondaryInt: 0x00f3ff,
    hotspots: [
      {
        id: "m1",
        title: "Amar Shop Commerce API",
        titleBn: "Amar Shop কমার্স API",
        spec: "NEXT.JS • MONGODB • TRXID",
        desc: "High-concurrency order pipeline with instant bKash/Nagad TrxID verification.",
        descBn: "বিকাশ/নগদ TrxID ভেরিফিকেশনসহ হাই-স্পিড ই-কমার্স অর্ডার ইঞ্জিন।",
      },
      {
        id: "m2",
        title: "Madrasa ERP Realtime DB",
        titleBn: "মাদ্রাসা ERP রিয়েলটাইম ডেটাবেস",
        spec: "SUPABASE • POSTGRES • AUTH",
        desc: "Automated fee ledger, payroll, and attendance tracking with role security.",
        descBn: "অটোমেটেড ফি লেজার, পেরোল ও রোল-বেজড সিকিউরিটি সিস্টেম।",
      },
      {
        id: "m3",
        title: "Edge CDN & Security Shield",
        titleBn: "এজ CDN ও সিকিউরিটি শিল্ড",
        spec: "99.9% UPTIME • SSL • JWT",
        desc: "Encrypted session architecture with sub-45ms global API response.",
        descBn: "এনক্রিপ্টেড সেশন ও ৪৫ms-এর কম গ্লোবাল API রেসপন্স টাইম।",
      },
    ] as HotspotItem[],
  },
];

export default function VirtualTour({ lang }: VirtualTourProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeRoom, setActiveRoom] = useState(0);
  const [autoPan, setAutoPan] = useState(true);
  const [yawDeg, setYawDeg] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(
    SPATIAL_ROOMS[0].hotspots[0]
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  const room = SPATIAL_ROOMS[activeRoom];
  const autoPanRef = useRef(true);

  useEffect(() => {
    autoPanRef.current = autoPan;
  }, [autoPan]);

  useEffect(() => {
    setSelectedHotspot(SPATIAL_ROOMS[activeRoom].hotspots[0]);
  }, [activeRoom]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const initW = container.clientWidth || 320;
    const initH = container.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(72, initW / initH, 0.1, 100);
    camera.position.set(0, 0, 0.01);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // 1. High-Resolution Equirectangular Architectural Dome Texture
    const panoCanvas = document.createElement("canvas");
    panoCanvas.width = 2048;
    panoCanvas.height = 1024;
    const ctx = panoCanvas.getContext("2d")!;

    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, room.bgTop);
    grad.addColorStop(0.45, "#060b1d");
    grad.addColorStop(0.5, room.bgHorizon);
    grad.addColorStop(0.55, "#060b1d");
    grad.addColorStop(1, room.bgTop);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2048, 1024);

    ctx.fillStyle = room.primaryHex;
    ctx.globalAlpha = 0.14;
    ctx.fillRect(0, 495, 2048, 34);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = room.primaryHex;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.24;
    for (let x = 0; x <= 2048; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    for (let y = 0; y <= 1024; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(2048, y);
      ctx.stroke();
    }

    for (let i = 0; i < 160; i++) {
      const sx = Math.random() * 2048;
      const sy = Math.random() * 1024;
      const r = Math.random() * 2.5 + 0.8;
      ctx.fillStyle = i % 3 === 0 ? room.secondaryHex : "#ffffff";
      ctx.globalAlpha = Math.random() * 0.7 + 0.2;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const texture = new THREE.CanvasTexture(panoCanvas);
    const sphereGeo = new THREE.SphereGeometry(22, 64, 42);
    sphereGeo.scale(-1, 1, 1);
    const sphereMat = new THREE.MeshBasicMaterial({ map: texture });
    const dome = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(dome);

    // 2. Floating 3D Architectural Sculptures Inside the Room
    const artifacts: THREE.Group[] = [];
    for (let i = 0; i < 6; i++) {
      const group = new THREE.Group();
      const angle = (i / 6) * Math.PI * 2;
      group.position.set(
        Math.cos(angle) * 7.5,
        (i % 2 === 0 ? 1 : -1) * 0.8,
        Math.sin(angle) * 7.5
      );

      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 0),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? room.primaryInt : room.secondaryInt,
          wireframe: true,
        })
      );
      group.add(core);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.015, 12, 64),
        new THREE.MeshBasicMaterial({
          color: room.primaryInt,
          transparent: true,
          opacity: 0.65,
        })
      );
      ring.rotation.x = Math.PI / 2.5;
      group.add(ring);

      scene.add(group);
      artifacts.push(group);
    }

    // 360° Drag & Touch Look Controls
    let isDragging = false;
    let lon = 0;
    let lat = 0;
    let startX = 0;
    let startY = 0;
    let startLon = 0;
    let startLat = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLon = lon;
      startLat = lat;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      lon = (startX - e.clientX) * 0.22 + startLon;
      lat = Math.max(-65, Math.min(65, (e.clientY - startY) * 0.22 + startLat));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let animId: number;
    let frameCount = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      frameCount++;

      if (!isDragging && autoPanRef.current) {
        lon += 0.14;
      }

      if (frameCount % 6 === 0) {
        setYawDeg(Math.round(((lon % 360) + 360) % 360));
      }

      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      camera.lookAt(
        10 * Math.sin(phi) * Math.cos(theta),
        10 * Math.cos(phi),
        10 * Math.sin(phi) * Math.sin(theta)
      );

      artifacts.forEach((art, idx) => {
        art.rotation.y += 0.012;
        art.children[1].rotation.z += idx % 2 === 0 ? 0.02 : -0.02;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Responsive ResizeObserver for container & fullscreen transitions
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

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", syncSize);
      sphereGeo.dispose();
      sphereMat.dispose();
      renderer.dispose();
      texture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeRoom, room]);

  return (
    <section
      id="virtual-tour"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-x-clip"
    >
      <div className="obsidian-glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 border border-cyan-400/20 shadow-[0_25px_90px_rgba(0,0,0,0.85)]">
        {/* Top Studio Header & Single-Row Room Selector */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 sm:gap-6">
          <div className="min-w-0 space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-cyan-400">
              <Compass className="w-4 h-4 shrink-0" />
              <span>05 / 360° IMMERSIVE VIRTUAL TOUR</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight break-words">
              {lang === "en"
                ? "Explore JUBAYER XUBO Spatial Rooms"
                : "জুবায়ের এক্সুবো ৩৬০° ভার্চুয়াল ট্যুর"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {lang === "en"
                ? "Drag 360° around each virtual studio room and inspect interactive engineering nodes below."
                : "মাউস বা আঙুল দিয়ে ৩৬০° চারপাশে ঘুরিয়ে দেখুন এবং নিচের হটস্পট নোডগুলো ক্লিক করে বিস্তারিত জানুন।"}
            </p>
          </div>

          {/* Clean Responsive Room Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 shrink-0">
            {SPATIAL_ROOMS.map((r) => {
              const isSelected = activeRoom === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setActiveRoom(r.id)}
                  className={`px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-mono font-bold transition cursor-pointer border text-left flex items-center gap-2.5 min-w-0 ${
                    isSelected
                      ? "bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 border-cyan-300 shadow-[0_0_24px_rgba(0,243,255,0.35)]"
                      : "bg-white/[0.04] text-slate-300 border-white/10 hover:border-cyan-400/40 hover:text-white"
                  }`}
                >
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] shrink-0 ${
                      isSelected
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-white/10 text-cyan-400"
                    }`}
                  >
                    {r.code}
                  </span>
                  <span className="truncate">
                    {lang === "en" ? r.name : r.nameBn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 360° Interactive Panorama Stage + Responsive Info Cards */}
        <div
          ref={wrapperRef}
          className={
            isFullscreen
              ? "fixed inset-0 z-[100] w-screen h-screen bg-[#030510] flex flex-col"
              : "space-y-4"
          }
        >
          {/* Unobstructed 360° Panorama Viewport */}
          <div
            className={`relative overflow-hidden border border-cyan-400/25 bg-[#030510] touch-none ${
              isFullscreen
                ? "flex-1 w-full h-full rounded-none border-0"
                : "rounded-2xl h-[320px] sm:h-[440px] lg:h-[520px] shadow-[inset_0_0_60px_rgba(0,243,255,0.08)]"
            }`}
          >
            <div
              ref={containerRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />

            {/* Top-Left & Top-Right Live 360° Telemetry HUD */}
            <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-[#040817]/80 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-full border border-cyan-400/30 text-[10px] sm:text-xs font-mono text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>360° DOME</span>
                <span className="text-white/25">|</span>
                <span className="text-white">YAW {yawDeg}°</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
                <button
                  onClick={() => setAutoPan((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#040817]/80 backdrop-blur-md border border-white/15 hover:border-cyan-400/50 text-[11px] font-mono text-slate-200 cursor-pointer transition"
                >
                  {autoPan ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="hidden sm:inline">Auto-Pan</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="hidden sm:inline">Resume</span>
                    </>
                  )}
                </button>

                <button
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#040817]/80 backdrop-blur-md border border-cyan-400/35 hover:bg-cyan-400/20 text-[11px] font-mono font-bold text-cyan-300 cursor-pointer transition"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>Exit</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden xs:inline sm:inline">
                        Fullscreen
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Drag Hint Inside Canvas */}
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
              <span className="bg-[#040817]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-slate-300 border border-white/10 inline-flex items-center gap-1.5">
                <Eye className="w-3 h-3 text-cyan-400 shrink-0" />
                <span>
                  {lang === "en"
                    ? "Drag 360° to look around"
                    : "চারপাশে দেখতে ৩৬০° ড্র্যাগ করুন"}
                </span>
              </span>
            </div>
          </div>

          {/* Room Info & Interactive Hotspots Cards (Cleanly below canvas so 3D view is 100% clear) */}
          <div
            className={
              isFullscreen
                ? "p-4 bg-[#030712]/95 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-4"
                : "grid grid-cols-1 lg:grid-cols-12 gap-4"
            }
          >
            {/* Room Info Card */}
            <div className="min-w-0 lg:col-span-5 rounded-2xl p-4 sm:p-5 bg-white/[0.03] border border-white/15 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-cyan-400">
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>ACTIVE CHAMBER</span>
              </div>
              <h4 className="font-display font-bold text-white text-base sm:text-lg break-words">
                {room.code}. {lang === "en" ? room.name : room.nameBn}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === "en" ? room.desc : room.descBn}
              </p>
            </div>

            {/* Interactive Engineering Nodes Inspector */}
            <div className="min-w-0 lg:col-span-7 rounded-2xl p-4 sm:p-5 bg-white/[0.03] border border-cyan-400/25 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>
                    {lang === "en"
                      ? "INTERACTIVE ROOM HOTSPOTS"
                      : "ইন্টার‍্যাক্টিভ রুম নোডসমূহ"}
                  </span>
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  {room.hotspots.map((hs, idx) => (
                    <button
                      key={hs.id}
                      onClick={() => setSelectedHotspot(hs)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer border ${
                        selectedHotspot?.id === hs.id
                          ? "bg-purple-500/25 text-purple-200 border-purple-400"
                          : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                      }`}
                    >
                      NODE 0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {selectedHotspot && (
                <div className="pt-2.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">
                        {lang === "en"
                          ? selectedHotspot.title
                          : selectedHotspot.titleBn}
                      </span>
                    </p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {lang === "en"
                        ? selectedHotspot.desc
                        : selectedHotspot.descBn}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/30 text-[10px] font-mono text-cyan-300 shrink-0 self-start sm:self-center">
                    {selectedHotspot.spec}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}