import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-3.5 select-none group">
      {/* Double-Layer Hexagon JX Monogram */}
      <div className="relative w-11 h-11 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(0,243,255,0.5)] transition-transform duration-500 group-hover:scale-105"
        >
          <defs>
            <linearGradient id="jxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f3ff" />
              <stop offset="55%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          {/* Outer Glowing Hexagon */}
          <polygon
            points="50,4 92,27 92,73 50,96 8,73 8,27"
            fill="rgba(3, 4, 11, 0.85)"
            stroke="url(#jxGrad)"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Inner Thin Hexagon */}
          <polygon
            points="50,13 84,32 84,68 50,87 16,68 16,32"
            fill="none"
            stroke="url(#jxGrad)"
            strokeWidth="1.2"
            opacity="0.55"
          />
          {/* JX Letters */}
          <text
            x="50"
            y="62"
            textAnchor="middle"
            fill="url(#jxGrad)"
            fontFamily="var(--font-syne), sans-serif"
            fontWeight="800"
            fontSize="34"
            letterSpacing="-1"
          >
            JX
          </text>
        </svg>
      </div>

      {/* Wordmark */}
      {!compact && (
        <div className="flex flex-col">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-[0.14em] text-white text-glow-white leading-none">
            JUBAYER
          </span>
          <span className="font-display font-bold text-[11px] sm:text-xs tracking-[0.42em] bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent mt-1 leading-none">
            XUBO
          </span>
          <span className="h-[1.5px] w-full bg-gradient-to-r from-cyan-400 to-purple-500 mt-1.5 rounded-full opacity-80" />
        </div>
      )}
    </div>
  );
}