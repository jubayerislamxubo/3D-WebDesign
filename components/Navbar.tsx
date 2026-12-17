"use client";

import React, { useState } from "react";
import BrandLogo from "./BrandLogo";
import { Globe, Menu, Terminal, X } from "lucide-react";

interface NavbarProps {
  lang: "en" | "bn";
  setLang: React.Dispatch<React.SetStateAction<"en" | "bn">>;
}

const NAV_LINKS = [
  { href: "#hero", labelEn: "3D CORE", labelBn: "৩ডি কোর" },
  { href: "#shader-lab", labelEn: "SHADER LAB", labelBn: "শেডার ল্যাব" },
  { href: "#configurator", labelEn: "3D STUDIO", labelBn: "৩ডি স্টুডিও" },
  { href: "#virtual-tour", labelEn: "360° TOUR", labelBn: "৩৬০° ট্যুর" },
  { href: "#xubo-os", labelEn: "XUBOOS", labelBn: "প্রজেক্টসমূহ" },
  { href: "#contact", labelEn: "CONTACT", labelBn: "যোগাযোগ" },
];

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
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

          <a
            href="#xubo-os"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-xs hover:opacity-90 transition shadow-[0_0_20px_rgba(0,243,255,0.3)]"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Launch OS</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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

          <a
            href="#xubo-os"
            onClick={() => setMobileOpen(false)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
          >
            <Terminal className="w-4 h-4" />
            <span>Launch XuboOS Portfolio</span>
          </a>
        </div>
      )}
    </header>
  );
}