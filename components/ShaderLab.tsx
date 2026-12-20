"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Cpu, RotateCcw, Sliders, Sparkles, Waves, Zap } from "lucide-react";

interface ShaderLabProps {
  lang: "en" | "bn";
}

const SHADER_MODES = [
  { id: 0, label: "Quantum Core", labelBn: "কোয়ান্টাম কোর" },
  { id: 1, label: "Liquid Aurora", labelBn: "লিকুইড অরোরা" },
  { id: 2, label: "Cyber Matrix", labelBn: "সাইবার ম্যাট্রিক্স" },
];

export default function ShaderLab({ lang }: ShaderLabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rippleStrength, setRippleStrength] = useState(0.04);
  const [rgbShift, setRgbShift] = useState(0.016);
  const [activeMode, setActiveMode] = useState(0);
  const [coords, setCoords] = useState({ x: "0.50", y: "0.50" });

  const glitchTriggerRef = useRef(0);
  const clickWaveRef = useRef(0);
  const clickPosRef = useRef(new THREE.Vector2(0.5, 0.5));

  const uniformsRef = useRef({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(800, 500) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uHover: { value: 0.35 },
    uRipple: { value: 0.04 },
    uRgb: { value: 0.016 },
    uGlitch: { value: 0 },
    uClickPos: { value: new THREE.Vector2(0.5, 0.5) },
    uClickTime: { value: 10.0 },
    uMode: { value: 0 },
  });

  useEffect(() => {
    uniformsRef.current.uRipple.value = rippleStrength;
  }, [rippleStrength]);

  useEffect(() => {
    uniformsRef.current.uRgb.value = rgbShift;
  }, [rgbShift]);

  useEffect(() => {
    uniformsRef.current.uMode.value = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    const initW = container.clientWidth || 320;
    const initH = container.clientHeight || 280;
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    uniformsRef.current.uResolution.value.set(initW, initH);

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform float uHover;
      uniform float uRipple;
      uniform float uRgb;
      uniform float uGlitch;
      uniform vec2 uClickPos;
      uniform float uClickTime;
      uniform float uMode;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p *= 2.05;
          amp *= 0.5;
        }
        return v;
      }

      vec3 renderScene(vec2 uv) {
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

        vec3 deepBg = vec3(0.015, 0.024, 0.075);
        vec3 cyan = vec3(0.0, 0.95, 1.0);
        vec3 purple = vec3(0.66, 0.33, 0.97);
        vec3 emerald = vec3(0.06, 0.72, 0.5);

        vec3 col = deepBg;

        if (uMode < 0.5) {
          float n = fbm(p * 3.2 + vec2(uTime * 0.25, -uTime * 0.2));
          float n2 = fbm(p * 5.0 - n * 1.5 + uTime * 0.15);

          col += mix(purple, cyan, n2) * smoothstep(0.25, 0.85, n) * 0.48;

          vec2 dotGrid = fract(p * 18.0) - 0.5;
          float dots = smoothstep(0.08, 0.02, length(dotGrid));
          col += dots * cyan * 0.12;

          float d = length(p);
          float coreGlow = 0.08 / (d + 0.06);
          col += mix(cyan, purple, 0.4 + 0.4 * sin(uTime)) * coreGlow * 0.42;

          float r1 = smoothstep(0.012, 0.0, abs(d - (0.24 + sin(uTime * 1.6) * 0.015)));
          float r2 = smoothstep(0.008, 0.0, abs(d - (0.35 + cos(uTime * 1.2) * 0.02)));
          col += r1 * cyan * 1.35;
          col += r2 * purple * 1.1;

          for (int i = 0; i < 3; i++) {
            float ang = uTime * (1.1 + float(i) * 0.35) + float(i) * 2.09;
            vec2 satPos = vec2(cos(ang), sin(ang)) * (i == 1 ? 0.35 : 0.24);
            float satGlow = 0.012 / (length(p - satPos) + 0.008);
            col += satGlow * (i == 1 ? purple : cyan) * 0.7;
          }
        }
        else if (uMode < 1.5) {
          vec2 q = p * 2.4;
          float f1 = fbm(q + uTime * 0.28);
          float f2 = fbm(q + f1 * 2.2 - uTime * 0.22);
          float ribbon = smoothstep(0.18, 0.0, abs(sin(p.y * 5.5 + f2 * 5.0 + uTime)));
          col += mix(cyan, purple, f1) * 0.55 * f2;
          col += mix(emerald, cyan, f2) * ribbon * 1.15;
        }
        else {
          vec2 gridUv = p * 11.0;
          vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
          float line = min(grid.x, grid.y);
          float gridMask = 1.0 - min(line, 1.0);
          float scan = smoothstep(0.15, 0.0, abs(fract(p.y * 0.8 - uTime * 0.35) - 0.5));
          col += gridMask * mix(cyan, purple, uv.x) * 0.55;
          col += scan * cyan * 0.35;
        }

        float cursorDist = length(p - m);
        float cursorHalo = 0.045 / (cursorDist + 0.08);
        col += cyan * cursorHalo * 0.45 * uHover;

        float vig = smoothstep(1.35, 0.35, length(p));
        col *= mix(0.55, 1.05, vig);

        return col;
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 diff = (uv - uMouse) * vec2(aspect, 1.0);
        float dist = length(diff);

        float decay = smoothstep(0.55, 0.0, dist);
        float ripple = sin(dist * 34.0 - uTime * 6.5) * uRipple * decay * uHover;

        vec2 clickDiff = (uv - uClickPos) * vec2(aspect, 1.0);
        float clickDist = length(clickDiff);
        float waveRadius = uClickTime * 0.85;
        float shockRing = smoothstep(0.08, 0.0, abs(clickDist - waveRadius)) * exp(-uClickTime * 2.2);
        float shockDisp = sin((clickDist - waveRadius) * 45.0) * shockRing * 0.035;

        float glitchOffset = 0.0;
        if (uGlitch > 0.01) {
          float slice = step(0.82, sin(uv.y * 45.0 + uTime * 35.0));
          glitchOffset = slice * (sin(uTime * 65.0) * 0.045) * uGlitch;
        }

        vec2 distortedUv = uv + vec2(ripple + shockDisp + glitchOffset, ripple + shockDisp);
        float shift = uRgb * (decay * uHover + 0.2 + shockRing * 1.8 + uGlitch * 2.2);

        float r = renderScene(distortedUv + vec2(shift, 0.0)).r;
        float g = renderScene(distortedUv).g;
        float b = renderScene(distortedUv - vec2(shift, 0.0)).b;

        vec3 finalColor = vec3(r, g, b) + vec3(0.0, 0.9, 1.0) * shockRing * 0.65;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: uniformsRef.current,
      vertexShader,
      fragmentShader,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return { x: 0.5, y: 0.5 };
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, 1.0 - (clientY - rect.top) / rect.height));
      uniformsRef.current.uMouse.value.set(x, y);
      uniformsRef.current.uHover.value = 1.0;
      setCoords({ x: x.toFixed(2), y: y.toFixed(2) });
      return { x, y };
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = updatePointer(e.clientX, e.clientY);
      clickPosRef.current.set(pt.x, pt.y);
      uniformsRef.current.uClickPos.value.set(pt.x, pt.y);
      clickWaveRef.current = 0.01;
      uniformsRef.current.uClickTime.value = 0.01;
    };

    const onPointerLeave = () => {
      uniformsRef.current.uHover.value = 0.35;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerleave", onPointerLeave);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      uniformsRef.current.uTime.value += dt;

      if (uniformsRef.current.uClickTime.value < 5.0) {
        uniformsRef.current.uClickTime.value += dt;
      }

      if (glitchTriggerRef.current > 0) {
        glitchTriggerRef.current = Math.max(0, glitchTriggerRef.current - 0.025);
        uniformsRef.current.uGlitch.value = glitchTriggerRef.current;
      }
      renderer.render(scene, camera);
    };
    animate();

    // Responsive ResizeObserver for container dimension changes across all viewports
    const syncSize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h, false);
        uniformsRef.current.uResolution.value.set(w, h);
      }
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(container);
    window.addEventListener("resize", syncSize);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", syncSize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleReset = () => {
    setRippleStrength(0.04);
    setRgbShift(0.016);
    setActiveMode(0);
    glitchTriggerRef.current = 0.6;
  };

  return (
    <section
      id="shader-lab"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-x-clip"
    >
      <div className="obsidian-glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center border border-cyan-400/20 shadow-[0_25px_90px_rgba(0,0,0,0.85)]">
        {/* Left Studio Controls (order-2 on mobile so interactive canvas shows right after heading or cleanly stacked) */}
        <div className="min-w-0 lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-cyan-400">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>03 / WEBGL GLSL SHADER LAB</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight break-words">
            {lang === "en"
              ? "Real-Time Liquid & RGB Distortion"
              : "রিয়েল-টাইম লিকুইড ও গ্লিচ শেডার"}
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {lang === "en"
              ? "Move cursor or touch to bend fluid light waves, tap anywhere inside the viewport to emit a shockwave ring, or switch GPU shader presets below."
              : "ক্যানভাসে মাউস বা আঙুল নাড়িয়ে আলোর ঢেউ তৈরি করুন, ট্যাপ করে শকওয়েভ ছাড়ুন অথবা নিচের শেডার মোড পরিবর্তন করুন।"}
          </p>

          {/* Shader Mode Preset Selector */}
          <div className="space-y-2">
            <span className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{lang === "en" ? "SHADER PRESET" : "শেডার মোড"}</span>
            </span>
            <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2">
              {SHADER_MODES.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`px-2.5 py-2.5 rounded-xl text-[11px] font-mono font-bold transition cursor-pointer border text-center truncate ${
                    activeMode === mode.id
                      ? "bg-cyan-400/15 text-cyan-300 border-cyan-400/60 shadow-[0_0_18px_rgba(0,243,255,0.2)]"
                      : "bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {lang === "en" ? mode.label : mode.labelBn}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-3 sm:space-y-4 pt-1">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex justify-between items-center gap-2 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium truncate">
                  <Waves className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">
                    {lang === "en" ? "Liquid Ripple Force" : "লিকুইড ঢেউয়ের তীব্রতা"}
                  </span>
                </span>
                <span className="font-mono font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md shrink-0">
                  {Math.round(rippleStrength * 1000)}
                </span>
              </div>
              <input
                type="range"
                min="0.005"
                max="0.09"
                step="0.005"
                value={rippleStrength}
                onChange={(e) => setRippleStrength(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex justify-between items-center gap-2 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium truncate">
                  <Sliders className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="truncate">
                    {lang === "en" ? "Chromatic RGB Shift" : "RGB কালার শিফট"}
                  </span>
                </span>
                <span className="font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md shrink-0">
                  {Math.round(rgbShift * 1000)}
                </span>
              </div>
              <input
                type="range"
                min="0.002"
                max="0.05"
                step="0.002"
                value={rgbShift}
                onChange={(e) => setRgbShift(parseFloat(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
            <button
              onClick={() => {
                glitchTriggerRef.current = 1.0;
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition cursor-pointer shadow-[0_0_25px_rgba(0,243,255,0.3)]"
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span>{lang === "en" ? "Trigger Glitch Pulse" : "গ্লিচ পালস দিন"}</span>
            </button>

            <button
              onClick={handleReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition cursor-pointer"
              title="Reset Defaults"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Right Interactive GLSL Canvas with Telemetry HUD */}
        <div className="min-w-0 lg:col-span-7 relative">
          <div
            ref={containerRef}
            className="w-full h-[280px] sm:h-[380px] lg:h-[460px] rounded-2xl overflow-hidden border border-cyan-400/30 cursor-crosshair shadow-[0_0_60px_rgba(0,243,255,0.14)] touch-none"
          />

          {/* Top Live GPU Telemetry Badge */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="obsidian-glass px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono text-cyan-300 border border-cyan-400/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>GLSL FRAGMENT • 60 FPS</span>
            </span>

            <span className="obsidian-glass px-2.5 py-1 rounded-full text-[10px] font-mono text-slate-300 border border-white/10 hidden sm:inline">
              UV ({coords.x}, {coords.y})
            </span>
          </div>

          {/* Bottom Interaction Hint */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto pointer-events-none">
            <span className="obsidian-glass inline-block max-w-full truncate px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono text-slate-300 border border-white/10">
              {lang === "en"
                ? "Touch / Hover to ripple • Tap to emit shockwave"
                : "টাচ / মাউস নাড়ান • ট্যাপ করে শকওয়েভ দিন"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}