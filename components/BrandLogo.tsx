"use client";

import React, { useRef, useState } from "react";

export default function BrandLogo() {
  const logoCardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Interactive 3D Magnetic Tilt on Whole Logo Card (Works on Desktop & Mobile Touch)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = logoCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${nx * 14}deg) rotateX(${-ny * 14}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handlePointerLeave = () => {
    setHovered(false);
    const el = logoCardRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(600px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={logoCardRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className="inline-flex items-center gap-2.5 sm:gap-3.5 group select-none cursor-pointer py-0.5"
    >
      {/* 1. CRISP 3D-STYLED '3X' HEXAGON CRYSTAL EMBLEM (Mobile & Desktop Safe) */}
      <div className="relative w-11 h-11 sm:w-[52px] sm:h-[52px] flex items-center justify-center shrink-0">
        {/* Ambient Cyan-Purple Glow */}
        <div className="absolute inset-0.5 rounded-full bg-gradient-to-tr from-cyan-400/40 via-sky-400/20 to-purple-500/40 blur-md group-hover:blur-lg group-hover:scale-110 transition-all duration-500" />

        <svg
          viewBox="0 0 88 88"
          className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_3px_12px_rgba(0,243,255,0.42)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="hexRimGrad"
              x1="10"
              y1="10"
              x2="78"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>

            <linearGradient
              id="hexCoreFill"
              x1="14"
              y1="14"
              x2="74"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#081a38" />
              <stop offset="55%" stopColor="#050b1d" />
              <stop offset="100%" stopColor="#1b0f36" />
            </linearGradient>

            <linearGradient
              id="mono3XChrome"
              x1="22"
              y1="30"
              x2="66"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#d8b4fe" />
            </linearGradient>
          </defs>

          {/* Outer Cyan Gyroscope Ring */}
          <ellipse
            cx="44"
            cy="44"
            rx="40"
            ry="14"
            stroke="#00f3ff"
            strokeWidth="1.6"
            strokeDasharray="115 26"
            opacity="0.88"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 44 44"
              to="360 44 44"
              dur={hovered ? "3.5s" : "9s"}
              repeatCount="indefinite"
            />
          </ellipse>

          {/* Counter-Rotating Purple Gyroscope Ring */}
          <ellipse
            cx="44"
            cy="44"
            rx="38"
            ry="13"
            stroke="#c084fc"
            strokeWidth="1.4"
            strokeDasharray="95 30"
            opacity="0.78"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 44 44"
              to="0 44 44"
              dur={hovered ? "4.5s" : "12s"}
              repeatCount="indefinite"
            />
          </ellipse>

          {/* 3D Extruded Back Shadow Hexagon */}
          <polygon
            points="45.5,10 74.5,27 74.5,61 45.5,78 16.5,61 16.5,27"
            fill="#020617"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeOpacity="0.55"
            strokeLinejoin="round"
          />

          {/* Main Beveled Obsidian Hexagon Shield */}
          <polygon
            points="44,9 73,26 73,60 44,77 15,60 15,26"
            fill="url(#hexCoreFill)"
            stroke="url(#hexRimGrad)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Inner Architectural Frame */}
          <polygon
            points="44,15.5 67,29.2 67,56.8 44,70.5 21,56.8 21,29.2"
            fill="none"
            stroke="url(#hexRimGrad)"
            strokeWidth="1.2"
            strokeOpacity="0.62"
            strokeLinejoin="round"
          />

          {/* 3D Extrusion Depth for '3X' */}
          <text
            x="45.5"
            y="53.5"
            textAnchor="middle"
            fill="#06b6d4"
            opacity="0.75"
            fontSize="24"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
            letterSpacing="-0.5"
          >
            3X
          </text>

          {/* Razor-Sharp Front '3X' Monogram */}
          <text
            x="44"
            y="52"
            textAnchor="middle"
            fill="url(#mono3XChrome)"
            fontSize="24"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
            letterSpacing="-0.5"
          >
            3X
          </text>
        </svg>
      </div>

      {/* 2. STUDIO 3D-BEVELED WORDMARK + CONTINUOUS SHIMMER BAR */}
      <div className="flex flex-col justify-center">
        <svg
          viewBox="0 0 322 42"
          className="h-4 sm:h-[23px] w-auto overflow-visible drop-shadow-[0_3px_14px_rgba(0,243,255,0.3)] group-hover:drop-shadow-[0_4px_18px_rgba(168,85,247,0.5)] transition-all duration-300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="proMetalTop"
              x1="0"
              y1="5"
              x2="0"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#f8fafc" />
              <stop offset="53%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>

            <linearGradient
              id="proBevelSide"
              x1="0"
              y1="0"
              x2="322"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>

          {/* 3D Extruded Depth Layer */}
          <g
            transform="translate(2.4, 2.8)"
            fill="url(#proBevelSide)"
            opacity="0.9"
          >
            <path d="M4 6 H36 L24 17.5 H31 C36.5 17.5 40 20.8 40 25.8 C40 31.2 35.8 35 29.5 35 H4 V28.8 H28 C31.2 28.8 33 27.5 33 25.5 C33 23.5 31.2 22.3 28 22.3 H16.5 L26.5 12.2 H4 V6 Z" />
            <path d="M50 6 H74 C84.5 6 91 11.8 91 20.5 C91 29.2 84.5 35 74 35 H50 V6 Z M57.5 12.2 V28.8 H73 C79.5 28.8 83.3 25.5 83.3 20.5 C83.3 15.5 79.5 12.2 73 12.2 H57.5 Z" />
            <path d="M102 17.5 H124 V23.5 H102 V17.5 Z" />
            <path d="M135 6 H144 L156.5 17 L169 6 H178 L161.5 20.3 L179 35 H170 L156.5 23.6 L143 35 H134 L151.5 20.3 L135 6 Z" />
            <path d="M189 6 H196.5 V23.2 C196.5 27.2 199.2 29.2 204.5 29.2 C209.8 29.2 212.5 27.2 212.5 23.2 V6 H220 V23.5 C220 31.2 214.5 35.4 204.5 35.4 C194.5 35.4 189 31.2 189 23.5 V6 Z" />
            <path d="M233 6 H259.5 C265.8 6 269.5 9.2 269.5 13.8 C269.5 16.8 267.6 19 264.5 20 C268.5 21 271 23.6 271 27.2 C271 32.2 266.8 35 260 35 H233 V6 Z M240.5 11.8 V17.6 H258 C260.6 17.6 262 16.5 262 14.7 C262 12.9 260.6 11.8 258 11.8 H240.5 Z M240.5 22.8 V29.2 H259 C261.8 29.2 263.4 28 263.4 26 C263.4 24 261.8 22.8 259 22.8 H240.5 Z" />
            <path d="M282 20.5 C282 11.5 288.8 5.6 299.5 5.6 C310.2 5.6 317 11.5 317 20.5 C317 29.5 310.2 35.4 299.5 35.4 C288.8 35.4 282 29.5 282 20.5 Z M289.7 20.5 C289.7 26 293.6 29.2 299.5 29.2 C305.4 29.2 309.3 26 309.3 20.5 C309.3 15 305.4 11.8 299.5 11.8 C293.6 11.8 289.7 15 289.7 20.5 Z" />
          </g>

          {/* Front Brushed Chrome Layer */}
          <g fill="url(#proMetalTop)">
            <path d="M4 6 H36 L24 17.5 H31 C36.5 17.5 40 20.8 40 25.8 C40 31.2 35.8 35 29.5 35 H4 V28.8 H28 C31.2 28.8 33 27.5 33 25.5 C33 23.5 31.2 22.3 28 22.3 H16.5 L26.5 12.2 H4 V6 Z" />
            <path d="M50 6 H74 C84.5 6 91 11.8 91 20.5 C91 29.2 84.5 35 74 35 H50 V6 Z M57.5 12.2 V28.8 H73 C79.5 28.8 83.3 25.5 83.3 20.5 C83.3 15.5 79.5 12.2 73 12.2 H57.5 Z" />
            <path d="M102 17.5 H124 V23.5 H102 V17.5 Z" />
            <path d="M135 6 H144 L156.5 17 L169 6 H178 L161.5 20.3 L179 35 H170 L156.5 23.6 L143 35 H134 L151.5 20.3 L135 6 Z" />
            <path d="M189 6 H196.5 V23.2 C196.5 27.2 199.2 29.2 204.5 29.2 C209.8 29.2 212.5 27.2 212.5 23.2 V6 H220 V23.5 C220 31.2 214.5 35.4 204.5 35.4 C194.5 35.4 189 31.2 189 23.5 V6 Z" />
            <path d="M233 6 H259.5 C265.8 6 269.5 9.2 269.5 13.8 C269.5 16.8 267.6 19 264.5 20 C268.5 21 271 23.6 271 27.2 C271 32.2 266.8 35 260 35 H233 V6 Z M240.5 11.8 V17.6 H258 C260.6 17.6 262 16.5 262 14.7 C262 12.9 260.6 11.8 258 11.8 H240.5 Z M240.5 22.8 V29.2 H259 C261.8 29.2 263.4 28 263.4 26 C263.4 24 261.8 22.8 259 22.8 H240.5 Z" />
            <path d="M282 20.5 C282 11.5 288.8 5.6 299.5 5.6 C310.2 5.6 317 11.5 317 20.5 C317 29.5 310.2 35.4 299.5 35.4 C288.8 35.4 282 29.5 282 20.5 Z M289.7 20.5 C289.7 26 293.6 29.2 299.5 29.2 C305.4 29.2 309.3 26 309.3 20.5 C309.3 15 305.4 11.8 299.5 11.8 C293.6 11.8 289.7 15 289.7 20.5 Z" />
          </g>
        </svg>

        {/* Smooth Auto-Pulse Energy Underline Bar */}
        <div className="relative h-[3px] w-full mt-1.5 rounded-full overflow-hidden bg-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 shadow-[0_0_12px_rgba(0,243,255,0.9)]" />
          <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent animate-[pulse_2.4s_ease-in-out_infinite] -translate-x-full group-hover:translate-x-[320%] transition-transform duration-700 ease-out" />
        </div>
      </div>
    </div>
  );
}