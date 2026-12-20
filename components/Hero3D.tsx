"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  Box,
  Compass,
  Play,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Hero3DProps {
  lang: "en" | "bn";
}

export default function Hero3D({ lang }: Hero3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bloomStageRef = useRef<HTMLDivElement>(null);
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardCenterRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth || 1280,
      h: container.clientHeight || window.innerHeight || 800,
    });

    const { w: initW, h: initH } = getSize();

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.032);

    const camera = new THREE.PerspectiveCamera(48, initW / initH, 0.1, 1000);
    camera.position.set(0, 0, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const coreGroup = new THREE.Group();
    const isDesktop = window.innerWidth >= 1024;
    coreGroup.position.set(isDesktop ? 2.4 : 0, isDesktop ? 0.1 : -1.15, 0);
    coreGroup.scale.setScalar(isDesktop ? 1 : 0.72);
    scene.add(coreGroup);

    // Sculpted Metallic-Glass Core
    const icoGeo = new THREE.IcosahedronGeometry(1.42, 2);
    const icoMat = new THREE.MeshPhysicalMaterial({
      color: 0x071226,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: 0x00f3ff,
      emissiveIntensity: 0.18,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icosahedron);

    const wireGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.016, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.75,
      })
    );
    ring1.rotation.x = Math.PI / 2.8;
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.014, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.65,
      })
    );
    ring2.rotation.y = Math.PI / 3.5;
    coreGroup.add(ring2);

    // Deep Space Starfield & Nebula Particles across the whole site
    const starCount = 1800;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const cyan = new THREE.Color(0x00f3ff);
    const purple = new THREE.Color(0xa855f7);
    const white = new THREE.Color(0xffffff);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 44;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 44;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 44;

      const pick = Math.random();
      const chosen = pick < 0.38 ? cyan : pick < 0.72 ? purple : white;
      starColors[i3] = chosen.r;
      starColors[i3 + 1] = chosen.g;
      starColors[i3 + 2] = chosen.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointLight1 = new THREE.PointLight(0x00f3ff, 22, 25);
    pointLight1.position.set(5, 4, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, 22, 25);
    pointLight2.position.set(-4, -3, 4);
    scene.add(pointLight2);

    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Track full-page scroll so the 3D background animates smoothly through all sections
    let scrollProgress = 0;
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.to(coreGroup.position, {
        x: 0,
        y: 0.2,
        z: -2.4,
        scrollTrigger: {
          trigger: bloomStageRef.current,
          start: "top 85%",
          end: "center center",
          scrub: 1.2,
        },
      });

      const leftCard = cardLeftRef.current;
      const centerCard = cardCenterRef.current;
      const rightCard = cardRightRef.current;

      if (leftCard && centerCard && rightCard && bloomStageRef.current) {
        const desktopView = window.innerWidth >= 1024;

        if (desktopView) {
          gsap.set([leftCard, centerCard, rightCard], {
            xPercent: -50,
            x: 420,
            y: 30,
            opacity: 0,
            scale: 0.9,
            rotate: 0,
            transformOrigin: "50% 100%",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: bloomStageRef.current,
              start: "top 80%",
              end: "center 45%",
              scrub: 1.1,
            },
          });

          tl.to([leftCard, centerCard, rightCard], {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 0.96,
            duration: 0.45,
            ease: "power2.out",
          })
            .to(
              leftCard,
              {
                x: -235,
                y: 12,
                rotate: -11,
                scale: 0.98,
                duration: 0.55,
                ease: "power3.out",
              },
              "bloom"
            )
            .to(
              centerCard,
              {
                x: 0,
                y: -14,
                rotate: 0,
                scale: 1.03,
                duration: 0.55,
                ease: "power3.out",
              },
              "bloom"
            )
            .to(
              rightCard,
              {
                x: 235,
                y: 12,
                rotate: 11,
                scale: 0.98,
                duration: 0.55,
                ease: "power3.out",
              },
              "bloom"
            );
        } else {
          gsap.fromTo(
            [leftCard, centerCard, rightCard],
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.15,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: bloomStageRef.current,
                start: "top 85%",
              },
            }
          );
        }
      }
    }, sectionRef);

    let animId: number;
    let time = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.016;

      icosahedron.rotation.y = time * 0.24;
      icosahedron.rotation.x = time * 0.14;
      wireMesh.rotation.y = -time * 0.18;
      ring1.rotation.z = time * 0.35;
      ring2.rotation.x = time * 0.28;

      // Continuous starfield drift + scroll parallax across all sections
      stars.rotation.y = time * 0.025 + scrollProgress * 1.4;
      stars.rotation.x = scrollProgress * 0.65;
      camera.position.y = -scrollProgress * 1.8;

      coreGroup.rotation.y += (mouse.x * 0.5 - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (-mouse.y * 0.35 - coreGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    const syncSize = () => {
      if (!container) return;
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      const desktop = window.innerWidth >= 1024;
      coreGroup.position.x = desktop ? 2.4 : 0;
      coreGroup.scale.setScalar(desktop ? 1 : 0.72);
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(container);
    window.addEventListener("resize", syncSize);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncSize);
      ctx.revert();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative overflow-hidden">
      {/* Global Fixed 3D Space Background Visible Across All Sections */}
      <div
        ref={mountRef}
        className="fixed inset-0 z-0 pointer-events-none opacity-90"
      />

      {/* CHAPTER 01: Flagship Interactive 3D Design Showcase Hero */}
      <div className="relative z-10 min-h-screen flex items-center pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Column: Clean Project Value Proposition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full obsidian-glass border border-cyan-400/25 text-[10px] sm:text-xs font-mono text-cyan-300 tracking-wider max-w-full">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
              <span className="truncate">
                {lang === "en"
                  ? "NEXT-GEN SPATIAL WEB • REAL-TIME 3D ENGINE"
                  : "নেক্সট-জেন স্পেশাল ওয়েব • রিয়েল-টাইম ৩ডি ইঞ্জিন"}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.12] text-white">
              {lang === "en" ? (
                <>
                  Crafting{" "}
                  <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                    Immersive 3D
                  </span>{" "}
                  &amp; Spatial Web Experiences.
                </>
              ) : (
                <>
                  আধুনিক{" "}
                  <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                    ইমার্সিভ ৩ডি
                  </span>{" "}
                  ও ইন্টার‍্যাক্টিভ ওয়েব ডিজাইন।
                </>
              )}
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-xl leading-relaxed font-normal">
              {lang === "en"
                ? "Step inside an interactive digital showroom featuring custom GLSL fluid shaders, 360° CAD product configurators, virtual architectural rooms, and real-time 3D telemetry."
                : "কাস্টম GLSL ফ্লুইড শেডার, ৩৬০° প্রোডাক্ট কনফিগারেটর, ভার্চুয়াল রুম ট্যুর এবং রিয়েল-টাইম ৩ডি ইন্টার‍্যাক্টিভ অভিজ্ঞতা উপভোগ করুন।"}
            </p>

            {/* Primary Exploration Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1">
              <a
                href="#shader-lab"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-bold text-sm hover:brightness-110 transition shadow-[0_8px_28px_rgba(0,243,255,0.28)]"
              >
                <span>
                  {lang === "en"
                    ? "Explore Interactive Lab"
                    : "ইন্টার‍্যাক্টিভ ল্যাব দেখুন"}
                </span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#configurator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl obsidian-glass border border-white/15 hover:border-cyan-400/50 text-sm font-semibold text-white transition"
              >
                <Play className="w-4 h-4 text-cyan-400" />
                <span>
                  {lang === "en" ? "Launch 3D Studio" : "৩ডি স্টুডিও চালু করুন"}
                </span>
              </a>
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div>
                <p className="font-mono text-xl sm:text-3xl font-bold text-white">
                  60 FPS
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  {lang === "en" ? "WebGL Pipeline" : "স্মুথ রেন্ডারিং"}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-3xl font-bold text-cyan-400">
                  GLSL
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  {lang === "en" ? "Fluid Shaders" : "রিয়েল-টাইম শেডার"}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-3xl font-bold text-purple-400">
                  360°
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  {lang === "en" ? "Spatial Worlds" : "ভার্চুয়াল ট্যুর"}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Module Quick-Jump Preview */}
          <div className="lg:col-span-5 hidden lg:flex flex-col items-end justify-end min-h-[440px]">
            <div className="obsidian-glass rounded-2xl p-5 border border-cyan-400/20 max-w-xs w-full space-y-3 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  SPATIAL MODULES
                </span>
                <span className="text-emerald-400">● READY</span>
              </div>

              <div className="space-y-2 text-xs">
                <a
                  href="#shader-lab"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-cyan-400/15 border border-white/5 text-slate-200 hover:text-cyan-300 transition"
                >
                  <span>01. Quantum Shader Lab</span>
                  <span className="font-mono text-[10px] text-cyan-400">→</span>
                </a>
                <a
                  href="#configurator"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-purple-500/15 border border-white/5 text-slate-200 hover:text-purple-300 transition"
                >
                  <span>02. 3D Audio Configurator</span>
                  <span className="font-mono text-[10px] text-purple-400">→</span>
                </a>
                <a
                  href="#virtual-tour"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/5 text-slate-200 hover:text-emerald-300 transition"
                >
                  <span>03. 360° Virtual Chambers</span>
                  <span className="font-mono text-[10px] text-emerald-400">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHAPTER 02: Scroll-Triggered Interactive Feature Showcase Cards */}
      <div
        ref={bloomStageRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-28"
      >
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-cyan-400">
            {lang === "en" ? "INTERACTIVE ARCHITECTURE" : "ইন্টার‍্যাক্টিভ আর্কিটেকচার"}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {lang === "en"
              ? "Engineered to Captivate Every Scroll"
              : "প্রতিটি স্ক্রলেই জীবন্ত ৩ডি অভিজ্ঞতা"}
          </h2>
        </div>

        <div className="relative lg:h-[430px] flex flex-col lg:block items-center justify-center gap-6">
          {/* CARD 01 */}
          <a
            href="#shader-lab"
            ref={cardLeftRef as unknown as React.RefObject<HTMLAnchorElement>}
            className="lg:absolute lg:left-1/2 lg:top-4 w-full max-w-[340px] sm:max-w-[325px] min-h-[340px] sm:h-[385px] rounded-3xl bg-[#070b1c]/90 backdrop-blur-2xl p-6 sm:p-7 border border-white/15 hover:border-cyan-400/70 hover:z-30 lg:hover:scale-105 transition-[border-color,box-shadow] duration-300 flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.8)] group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[11px] font-mono tracking-widest text-cyan-400 font-semibold">
                  01 • SHADER LAB
                </span>
                <div className="w-9 h-9 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white leading-snug">
                {lang === "en"
                  ? "Real-Time GLSL Fluid & Shockwaves"
                  : "রিয়েল-টাইম GLSL ফ্লুইড শেডার"}
              </h3>

              <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                {lang === "en"
                  ? "Manipulate quantum plasma fields, liquid aurora waves, and chromatic RGB dispersion directly inside a GPU-accelerated fragment viewport."
                  : "মাউস নাড়িয়ে ও ক্লিক করে কোয়ান্টাম প্লাজমা ওয়েভ, লিকুইড অরোরা এবং শকওয়েভ ইফেক্ট সরাসরি নিয়ন্ত্রণ করুন।"}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>GLSL FRAGMENT</span>
              <span className="text-cyan-400">EXPLORE →</span>
            </div>
          </a>

          {/* CARD 02 */}
          <a
            href="#configurator"
            ref={cardCenterRef as unknown as React.RefObject<HTMLAnchorElement>}
            className="lg:absolute lg:left-1/2 lg:top-4 z-20 w-full max-w-[340px] sm:max-w-[325px] min-h-[340px] sm:h-[385px] rounded-3xl bg-[#090e24]/95 backdrop-blur-2xl p-6 sm:p-7 border border-purple-400/35 hover:border-purple-400/80 hover:z-30 lg:hover:scale-105 transition-[border-color,box-shadow] duration-300 flex flex-col justify-between shadow-[0_28px_75px_rgba(0,0,0,0.9)] group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[11px] font-mono tracking-widest text-purple-400 font-semibold">
                  02 • 3D STUDIO
                </span>
                <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400">
                  <Box className="w-4 h-4" />
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white leading-snug">
                {lang === "en"
                  ? "Interactive 3D Product Configurator"
                  : "ইন্টার‍্যাক্টিভ ৩ডি প্রোডাক্ট স্টুডিও"}
              </h3>

              <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                {lang === "en"
                  ? "Rotate 360°, swap anodized metallic finishes, switch studio camera presets, and inspect internal drivers in Exploded CAD View."
                  : "৩৬০° ঘুরিয়ে কালার পরিবর্তন করুন, ক্যামেরা অ্যাঙ্গেল বদলান এবং Exploded CAD ভিউতে ভেতরের যন্ত্রাংশ দেখুন।"}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>PBR HARDWARE</span>
              <span className="text-purple-400">LAUNCH →</span>
            </div>
          </a>

          {/* CARD 03 */}
          <a
            href="#virtual-tour"
            ref={cardRightRef as unknown as React.RefObject<HTMLAnchorElement>}
            className="lg:absolute lg:left-1/2 lg:top-4 w-full max-w-[340px] sm:max-w-[325px] min-h-[340px] sm:h-[385px] rounded-3xl bg-[#070b1c]/90 backdrop-blur-2xl p-6 sm:p-7 border border-white/15 hover:border-emerald-400/70 hover:z-30 lg:hover:scale-105 transition-[border-color,box-shadow] duration-300 flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.8)] group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[11px] font-mono tracking-widest text-emerald-400 font-semibold">
                  03 • SPATIAL TOUR
                </span>
                <div className="w-9 h-9 rounded-xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center text-emerald-400">
                  <Compass className="w-4 h-4" />
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white leading-snug">
                {lang === "en"
                  ? "360° Virtual Worlds & Telemetry"
                  : "৩৬০° ভার্চুয়াল রুম ও গ্লোব"}
              </h3>

              <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                {lang === "en"
                  ? "Step inside panoramic spatial chambers with interactive hotspot nodes, explore a live 3D data globe, or pilot the cyber arcade arena."
                  : "৩৬০° প্যানোরামা রুম, ইন্টার‍্যাক্টিভ হটস্পট নোড, লাইভ ৩ডি গ্লোব এবং সাইবার আর্কেড গেম উপভোগ করুন।"}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>PANORAMA &amp; GLOBE</span>
              <span className="text-emerald-400">ENTER →</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}