"use client";

import React, { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import {
  ArrowUpRight,
  Bot,
  Box,
  Compass,
  Cpu,
  Gamepad2,
  Globe,
  Globe2,
  Layers,
  Menu,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

interface NavbarProps {
  lang: "en" | "bn";
  setLang: React.Dispatch<React.SetStateAction<"en" | "bn">>;
}

const NAV_LINKS = [
  { href: "#hero", labelEn: "3D CORE", labelBn: "৩ডি কোর" },
  { href: "#shader-lab", labelEn: "SHADER LAB", labelBn: "শেডার ল্যাব" },
  { href: "#configurator", labelEn: "3D STUDIO", labelBn: "৩ডি স্টুডিও" },
  { href: "#virtual-tour", labelEn: "360° TOUR", labelBn: "৩৬০° ট্যুর" },
  { href: "#telemetry", labelEn: "3D EARTH", labelBn: "৩ডি পৃথিবী" },
];

const OS_MODULES = [
  {
    id: "earth",
    href: "#telemetry",
    titleEn: "3D Satellite Earth & Country Fly-In",
    titleBn: "৩ডি স্যাটেলাইট পৃথিবী ও কান্ট্রি ডাইভ",
    descEn: "Search any country and trigger cinematic orbital zoom-in",
    descBn: "যেকোনো দেশের নাম লিখে সিনেমাটিক স্যাটেলাইট জুম দেখুন",
    tag: "WEBGL GLOBE",
    icon: Globe2,
    accent: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    id: "shader",
    href: "#shader-lab",
    titleEn: "Interactive GLSL Shader Lab",
    titleBn: "ইন্টারেক্টিভ GLSL শেডার ল্যাব",
    descEn: "Real-time GPU fragment shaders, plasma & liquid distortion",
    descBn: "রিয়েল-টাইম জিপিইউ শেডার ও লিকুইড ডিস্টরশন",
    tag: "GPU SHADER",
    icon: Layers,
    accent: "text-purple-400 border-purple-400/30 bg-purple-400/10",
  },
  {
    id: "studio",
    href: "#configurator",
    titleEn: "3D Spatial Product Configurator",
    titleBn: "৩ডি স্পেশাল প্রোডাক্ট স্টুডিও",
    descEn: "Inspect and customize 3D hardware in real-time lighting",
    descBn: "রিয়েল-টাইম ৩ডি লাইটিংয়ে প্রোডাক্ট কাস্টমাইজ করুন",
    tag: "3D MESH",
    icon: Box,
    accent: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    id: "tour",
    href: "#virtual-tour",
    titleEn: "360° Spatial Virtual Rooms",
    titleBn: "৩৬০° স্পেশাল ভার্চুয়াল রুম",
    descEn: "Step inside panoramic futuristic environments",
    descBn: "প্যানোরামিক ফিউচারিস্টিক ভার্চুয়াল রুমে প্রবেশ করুন",
    tag: "360° VR",
    icon: Compass,
    accent: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  },
  {
    id: "game",
    href: "#telemetry",
    titleEn: "VOID DRIFT 3D // Starfighter",
    titleBn: "ভয়েড ড্রিফট ৩ডি // স্পেস গেম",
    descEn: "Full-screen 3D WebGL space interceptor arcade",
    descBn: "ফুল-স্ক্রিন ৩ডি মহাকাশ আর্কেড গেম খেলুন",
    tag: "60 FPS 3D",
    icon: Gamepad2,
    accent: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  },
];

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [osOpen, setOsOpen] = useState(false);

  // Keyboard shortcut: Ctrl+K or Cmd+K opens Spatial OS Launcher, Esc closes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleModuleJump = (href: string) => {
    setOsOpen(false);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
        <nav className="max-w-7xl mx-auto obsidian-glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
          {/* Brand Logo */}
          <a href="#hero" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono tracking-wider text-slate-300">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-cyan-400 transition-colors"
              >
                {lang === "en" ? item.labelEn : item.labelBn}
              </a>
            ))}
          </div>

          {/* Right Controls (Language + Launch OS + Mobile Menu Toggle) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition cursor-pointer"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === "en" ? "বাংলা" : "EN"}</span>
            </button>

            <button
              onClick={() => setOsOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-xs hover:brightness-110 transition cursor-pointer shadow-[0_0_20px_rgba(0,243,255,0.35)]"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Launch OS</span>
              <span className="hidden md:inline-block px-1.5 py-0.5 rounded bg-black/20 font-mono text-[9px]">
                ⌘K
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 obsidian-glass rounded-2xl p-5 border border-cyan-400/25 shadow-2xl space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-cyan-400/15 text-xs font-mono text-slate-200 hover:text-cyan-300 border border-white/5 transition"
                >
                  {lang === "en" ? item.labelEn : item.labelBn}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileOpen(false);
                setOsOpen(true);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>
                {lang === "en"
                  ? "Launch Spatial OS"
                  : "স্পেশাল ওএস চালু করুন"}
              </span>
            </button>
          </div>
        )}
      </header>

      {/* SPATIAL OS COMMAND LAUNCHER MODAL */}
      {osOpen && (
        <div
          className="fixed inset-0 z-[110] bg-[#020512]/80 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setOsOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-[#070d24]/95 border border-cyan-400/35 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* OS Top Bar */}
            <div className="px-5 py-4 border-b border-white/10 bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-purple-500/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs sm:text-sm text-white tracking-wide flex items-center gap-2">
                    <span>JUBAYER XUBO // SPATIAL OS v3.0</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-400 font-mono text-[9px]">
                      ONLINE
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {lang === "en"
                      ? "Select any interactive 3D engine module to launch instantly"
                      : "যেকোনো ইন্টারেক্টিভ ৩ডি ইঞ্জিন মডিউল সিলেক্ট করে চালু করুন"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOsOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* OS Modules Grid */}
            <div className="p-4 sm:p-5 space-y-2.5 max-h-[65vh] overflow-y-auto">
              {OS_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    onClick={() => handleModuleJump(mod.href)}
                    className="w-full group p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-cyan-400/45 transition flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${mod.accent}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-xs sm:text-sm text-white group-hover:text-cyan-300 transition">
                          {lang === "en" ? mod.titleEn : mod.titleBn}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {lang === "en" ? mod.descEn : mod.descBn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-white/5 font-mono text-[10px] text-slate-300">
                        {mod.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* OS Bottom Bar */}
            <div className="px-5 py-3 border-t border-white/10 bg-[#040817] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {lang === "en"
                    ? "PRESS ESC TO CLOSE • CTRL+K ANYTIME"
                    : "বন্ধ করতে ESC চাপুন • যেকোনো সময় CTRL+K"}
                </span>
              </span>
              <span className="text-cyan-400 flex items-center gap-1">
                <Bot className="w-3.5 h-3.5" />
                <span>ZARVIS AI READY</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}