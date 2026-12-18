"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Layers,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";

interface RenderAndMaterialStudioProps {
  lang: "en" | "bn";
}

interface PbrMaterial {
  id: string;
  nameEn: string;
  nameBn: string;
  category: string;
  roughness: number;
  metalness: number;
  ior: string;
  swatchStyle: string;
  orbStyle: string;
  descEn: string;
  descBn: string;
  cssToken: string;
}

const PBR_MATERIALS: PbrMaterial[] = [
  {
    id: "brushed-titanium",
    nameEn: "Anodized Aerospace Titanium",
    nameBn: "অ্যানোডাইজড অ্যারোস্পেস টাইটানিয়াম",
    category: "METALLIC PBR • 4K",
    roughness: 0.24,
    metalness: 0.92,
    ior: "2.14",
    swatchStyle: "linear-gradient(135deg, #cbd5e1 0%, #64748b 50%, #1e293b 100%)",
    orbStyle:
      "radial-gradient(circle at 30% 25%, #f8fafc 0%, #94a3b8 38%, #1e293b 78%, #020617 100%)",
    descEn: "Micro-brushed anisotropic reflections calibrated for precision hardware & architectural trim.",
    descBn: "প্রিসিশন হার্ডওয়্যার ও আর্কিটেকচারাল ফিনিশিংয়ের জন্য মাইক্রো-ব্রাশড মেটালিক শেডার।",
    cssToken: "metalness: 0.92; roughness: 0.24; ior: 2.14;",
  },
  {
    id: "smoked-walnut",
    nameEn: "Smoked American Black Walnut",
    nameBn: "স্মোকড আমেরিকান ব্ল্যাক ওয়ালনাট",
    category: "ORGANIC TIMBER • 8K",
    roughness: 0.48,
    metalness: 0.04,
    ior: "1.52",
    swatchStyle: "linear-gradient(135deg, #92400e 0%, #451a03 55%, #1c0a00 100%)",
    orbStyle:
      "radial-gradient(circle at 32% 28%, #d97706 0%, #78350f 45%, #291204 82%, #0f0500 100%)",
    descEn: "Satin-oiled hardwood grain with subsurface clearcoat sheen and natural cavity occlusion.",
    descBn: "স্যাটিন-অয়েলড প্রাকৃতিক কাঠের টেক্সচার ও সফট ক্লিয়ারকোট রিফ্লেকশন।",
    cssToken: "metalness: 0.04; roughness: 0.48; clearcoat: 0.35;",
  },
  {
    id: "nero-marble",
    nameEn: "Nero Marquina Obsidian Marble",
    nameBn: "নেরো মারকুইনা অবসিডিয়ান মার্বেল",
    category: "ARCHITECTURAL STONE • 8K",
    roughness: 0.12,
    metalness: 0.08,
    ior: "1.49",
    swatchStyle: "linear-gradient(135deg, #1e293b 0%, #090d16 50%, #00f3ff 100%)",
    orbStyle:
      "radial-gradient(circle at 28% 24%, #ffffff 0%, #334155 28%, #090d16 68%, #02040a 100%)",
    descEn: "Mirror-honed volcanic stone with crisp mineral veining and specular studio highlights.",
    descBn: "মিরর-পলিশড প্রাকৃতিক মার্বেল পাথর এবং ক্রিস্প স্টুডিও স্পেকুলার হাইলাইট।",
    cssToken: "metalness: 0.08; roughness: 0.12; specular: 0.95;",
  },
  {
    id: "dichroic-glass",
    nameEn: "Dichroic Spatial Prism Glass",
    nameBn: "ডাইক্রোয়িক স্পেশাল প্রিজম গ্লাস",
    category: "TRANSMISSIVE SHADER",
    roughness: 0.08,
    metalness: 0.15,
    ior: "1.68",
    swatchStyle: "linear-gradient(135deg, #00f3ff 0%, #a855f7 50%, #ec4899 100%)",
    orbStyle:
      "radial-gradient(circle at 30% 25%, #ffffff 0%, #00f3ff 30%, #7e22ce 68%, #1e1b4b 100%)",
    descEn: "Thin-film iridescent interference glass that shifts hue across viewing angles.",
    descBn: "ভিউয়িং অ্যাঙ্গেল পরিবর্তনের সাথে সাথে রঙ বদলানো প্রিজম গ্লাস শেডার।",
    cssToken: "transmission: 0.92; roughness: 0.08; iridescence: 1.0;",
  },
];

export default function RenderAndMaterialStudio({
  lang,
}: RenderAndMaterialStudioProps) {
  const [selectedMat, setSelectedMat] = useState<PbrMaterial>(PBR_MATERIALS[0]);
  const [lightAngle, setLightAngle] = useState<number>(32);
  const [copied, setCopied] = useState(false);

  const handleCopyToken = () => {
    navigator.clipboard?.writeText(selectedMat.cssToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section
      id="material-studio"
      className="py-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-8"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-mono text-[11px] mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "PHYSICALLY BASED RENDERING (PBR) LAB"
                : "ফিজিক্যালি বেসড রেন্ডারিং (PBR) স্টুডিও"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {lang === "en"
              ? "Architectural Surface & Material Studio"
              : "আর্কিটেকচারাল সারফেস ও মেটেরিয়াল ল্যাব"}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          {lang === "en"
            ? "Inspect calibrated surface roughness, metalness, and studio specular response across real-world architectural finishes."
            : "যেকোনো মেটেরিয়ালে ক্লিক করে সারফেস রাফনেস, মেটালনেস এবং স্টুডিও লাইটিং রিফ্লেকশন পরীক্ষা করুন।"}
        </p>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-[#060c22]/95 border border-white/10 p-5 sm:p-7 shadow-[0_25px_85px_rgba(0,0,0,0.85)]">
        {/* Left 5 Cols: Material Selector */}
        <div className="lg:col-span-5 space-y-3">
          {PBR_MATERIALS.map((mat) => {
            const active = selectedMat.id === mat.id;
            return (
              <button
                key={mat.id}
                onClick={() => setSelectedMat(mat)}
                className={`w-full p-4 rounded-2xl border text-left transition cursor-pointer flex items-center gap-4 ${
                  active
                    ? "bg-white/[0.08] border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.18)]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/25"
                }`}
              >
                <span
                  style={{ background: mat.swatchStyle }}
                  className="w-11 h-11 rounded-xl border border-white/25 shrink-0 shadow-lg"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-cyan-300">
                    {mat.category}
                  </p>
                  <p className="font-display font-bold text-sm sm:text-base text-white truncate">
                    {lang === "en" ? mat.nameEn : mat.nameBn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 7 Cols: Interactive Material Calibration Sphere & Spec Readout */}
        <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#07102b] via-[#040818] to-[#110826] border border-white/15 p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 font-mono text-[11px] text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{selectedMat.category}</span>
            </span>

            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>LIGHT KEY: {lightAngle}°</span>
            </div>
          </div>

          {/* Interactive Shader Sphere Preview */}
          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            <div className="relative flex items-center justify-center">
              <div
                style={{
                  background: selectedMat.orbStyle,
                  transform: `rotate(${lightAngle}deg)`,
                }}
                className="w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-white/25 shadow-[0_25px_60px_rgba(0,243,255,0.22)] transition-transform duration-200"
              />
              <div className="absolute -bottom-3 px-3 py-0.5 rounded-full bg-black/80 border border-white/15 font-mono text-[10px] text-cyan-300">
                IOR {selectedMat.ior}
              </div>
            </div>

            {/* Live PBR Telemetry Bars */}
            <div className="w-full sm:w-64 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-400">METALNESS</span>
                  <span className="text-cyan-300 font-bold">
                    {Math.round(selectedMat.metalness * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${selectedMat.metalness * 100}%` }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-400">SURFACE ROUGHNESS</span>
                  <span className="text-purple-300 font-bold">
                    {Math.round(selectedMat.roughness * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${selectedMat.roughness * 100}%` }}
                    className="h-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Interactive Studio Key-Light Angle Slider */}
              <div className="pt-1 space-y-1">
                <label className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-cyan-400" />
                    <span>ROTATE STUDIO KEY LIGHT</span>
                  </span>
                  <span>{lightAngle}°</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={lightAngle}
                  onChange={(e) => setLightAngle(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Description & Copy Shader Token Bar */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            <p className="text-xs text-slate-300">
              {lang === "en" ? selectedMat.descEn : selectedMat.descBn}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-black/45 px-3.5 py-2.5 rounded-xl border border-white/10">
              <code className="font-mono text-[11px] text-cyan-300">
                {selectedMat.cssToken}
              </code>
              <button
                onClick={handleCopyToken}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/40 font-mono text-[10px] text-cyan-300 font-bold transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY SHADER TOKEN</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}