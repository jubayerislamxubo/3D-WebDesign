"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  Copy,
  Check,
  Layers,
  Palette,
  Quote,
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
  bgGradient: string;
  accentHex: string;
  wallHex: string;
  woodHex: string;
  lightHex: string;
  palette: string[];
}

const MOODBOARDS: MoodPreset[] = [
  {
    id: "nordic",
    nameEn: "Minimalist Nordic Daylight",
    nameBn: "মিনিমালিস্ট নর্ডিক ডেলাইট",
    tag: "SCANDINAVIAN CALM",
    descEn: "Soft alabaster walls, natural bleached oak flooring & diffused skylight.",
    descBn: "নরম সাদা দেয়াল, প্রাকৃতিক ওক কাঠের ফ্লোর ও স্নিগ্ধ দিনের আলো।",
    bgGradient: "from-[#e2e8f0] via-[#f8fafc] to-[#cbd5e1]",
    accentHex: "#0284c7",
    wallHex: "#f8fafc",
    woodHex: "#d4a373",
    lightHex: "#38bdf8",
    palette: ["#F8FAFC", "#D4A373", "#94A3B8", "#0284C7"],
  },
  {
    id: "cyber",
    nameEn: "Cyber Spatial Neon",
    nameBn: "সাইবার স্পেশাল নিয়ন",
    tag: "FUTURISTIC STUDIO",
    descEn: "Obsidian matte concrete paired with electric cyan & ultraviolet LED strips.",
    descBn: "ডার্ক অবসিডিয়ান কংক্রিট এবং ইলেকট্রিক সায়ান ও ভায়োলেট এলইডি স্ট্রিপ।",
    bgGradient: "from-[#04091e] via-[#0b173d] to-[#13092b]",
    accentHex: "#00f3ff",
    wallHex: "#0f172a",
    woodHex: "#1e293b",
    lightHex: "#00f3ff",
    palette: ["#04091E", "#0F172A", "#00F3FF", "#A855F7"],
  },
  {
    id: "luxury-gold",
    nameEn: "Warm Champagne & Walnut",
    nameBn: "ওয়ার্ম শ্যাম্পেন ও ওয়ালনাট",
    tag: "5-STAR HOSPITALITY",
    descEn: "Rich American walnut paneling, brushed brass fixtures & amber ambient glow.",
    descBn: "আমেরিকান ওয়ালনাট প্যানেলিং, ব্রাশড ব্রাস ও উষ্ণ অ্যাম্বার লাইটিং।",
    bgGradient: "from-[#1c140d] via-[#2b1e12] to-[#140e08]",
    accentHex: "#fbbf24",
    wallHex: "#292018",
    woodHex: "#78350f",
    lightHex: "#fbbf24",
    palette: ["#1C140D", "#78350F", "#FBBF24", "#FEF3C7"],
  },
  {
    id: "emerald-villa",
    nameEn: "Biophilic Emerald Atrium",
    nameBn: "বায়োফিলিক এমারেল্ড অ্যাট্রিয়াম",
    tag: "ECO LUXURY",
    descEn: "Indoor botanical greenery, travertine stone & tranquil emerald water reflections.",
    descBn: "ইনডোর বোটানিক্যাল সবুজ গাছ, ট্র্যাভার্টাইন পাথর ও এমারেল্ড ওয়াটার।",
    bgGradient: "from-[#051b14] via-[#0a2e22] to-[#04140f]",
    accentHex: "#10b981",
    wallHex: "#0f2920",
    woodHex: "#92400e",
    lightHex: "#10b981",
    palette: ["#051B14", "#10B981", "#D1FAE5", "#92400E"],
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
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="space-y-20 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* =================================================================== */}
      {/* 1. INTERACTIVE INTERIOR MOODBOARD & COLOR PALETTE STUDIO            */}
      {/* =================================================================== */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] mb-3">
              <Palette className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "SPATIAL MOODBOARD & LIGHTING PALETTE"
                  : "স্পেশাল মুডবোর্ড ও লাইটিং প্যালেট"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {lang === "en"
                ? "Interactive Design Atmosphere Studio"
                : "ইন্টারেক্টিভ ডিজাইন ও কালার মুডবোর্ড"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            {lang === "en"
              ? "Switch architectural lighting moods and copy calibrated Hex color palettes for your next project."
              : "যেকোনো থিমে ক্লিক করে লাইভ রুম অ্যাটমোস্ফিয়ার বদলান এবং হেক্স কালার কোড কপি করুন।"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-[#060c22]/90 border border-white/10 p-4 sm:p-6 shadow-[0_25px_85px_rgba(0,0,0,0.85)]">
          {/* LEFT 5 COLS: MOOD PRESET BUTTONS */}
          <div className="lg:col-span-5 space-y-2.5">
            {MOODBOARDS.map((mood) => {
              const selected = activeMood.id === mood.id;
              return (
                <button
                  key={mood.id}
                  onClick={() => setActiveMood(mood)}
                  className={`w-full p-4 rounded-2xl border text-left transition cursor-pointer ${
                    selected
                      ? "bg-white/[0.08] border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.18)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-cyan-300">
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

          {/* RIGHT 7 COLS: LIVE ARCHITECTURAL MOOD PREVIEW CARD */}
          <div
            className={`lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br ${activeMood.bgGradient} p-6 sm:p-8 flex flex-col justify-between min-h-[360px] transition-all duration-500`}
          >
            {/* Simulated Isometric Architectural Room Vignette */}
            <div className="flex items-center justify-between">
              <span
                style={{
                  borderColor: activeMood.accentHex,
                  color: activeMood.accentHex,
                }}
                className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border font-mono text-[11px] font-bold"
              >
                ● {activeMood.tag}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md font-mono text-[11px] text-white">
                3200K – 5600K LUT
              </span>
            </div>

            {/* Layered 3D Architectural Swatch Sculpture */}
            <div className="my-6 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto w-full">
              <div
                style={{ backgroundColor: activeMood.wallHex }}
                className="h-28 sm:h-32 rounded-2xl border border-white/20 shadow-2xl p-3 flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/50 text-white w-fit">
                  WALL
                </span>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/60 text-white w-fit">
                  {activeMood.wallHex}
                </span>
              </div>
              <div
                style={{ backgroundColor: activeMood.woodHex }}
                className="h-28 sm:h-32 rounded-2xl border border-white/20 shadow-2xl p-3 flex flex-col justify-between translate-y-3"
              >
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/50 text-white w-fit">
                  TIMBER
                </span>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/60 text-white w-fit">
                  {activeMood.woodHex}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: activeMood.lightHex,
                  boxShadow: `0 0 35px ${activeMood.lightHex}66`,
                }}
                className="h-28 sm:h-32 rounded-2xl border border-white/30 shadow-2xl p-3 flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/60 text-white w-fit">
                  ACCENT
                </span>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/70 text-white w-fit">
                  {activeMood.lightHex}
                </span>
              </div>
            </div>

            {/* Click-to-Copy Hex Swatches */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/15 bg-black/45 backdrop-blur-md p-3 rounded-xl">
              <span className="font-mono text-[11px] text-slate-200">
                {lang === "en" ? "CLICK HEX TO COPY:" : "কালার কোড কপি করুন:"}
              </span>
              <div className="flex flex-wrap gap-2">
                {activeMood.palette.map((hex) => (
                  <button
                    key={hex}
                    onClick={() => handleCopyHex(hex)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-[11px] text-white transition cursor-pointer"
                  >
                    <span
                      style={{ backgroundColor: hex }}
                      className="w-3 h-3 rounded-full border border-white/40"
                    />
                    <span>{hex}</span>
                    {copiedHex === hex ? (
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