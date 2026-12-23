"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import Viewport3DWrapper from "@/components/Viewport3DWrapper";
import DesignShowcaseSections from "@/components/DesignShowcaseSections";
import CozyTeaLounge3D from "@/components/CozyTeaLounge3D";
import RooftopCADDecorations from "@/components/RooftopCADDecorations";
import MidnightRooftopJam from "@/components/MidnightRooftopJam";
import Architecture3D from "@/components/Architecture3D";
import VirtualTour from "@/components/VirtualTour";
import Configurator3D from "@/components/Configurator3D";
import RenderAndMaterialStudio from "@/components/RenderAndMaterialStudio";
import ShaderLab from "@/components/ShaderLab";
import SereneFluteSanctuary from "@/components/SereneFluteSanctuary";
import GlobeAndGame from "@/components/GlobeAndGame";
import AiAndContact from "@/components/AiAndContact";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "bn">("en");

  return (
    <main className="relative min-h-screen film-grain bg-[#030712] text-white selection:bg-cyan-400/30">
      {/* 1. Navigation & Global 3D Background + Hero (Always Active) */}
      <Navbar lang={lang} setLang={setLang} />
      <Hero3D lang={lang} />

      {/* 2. Featured Portfolio & Design Proof */}
      <div className="relative z-10 border-t border-white/5">
        <Viewport3DWrapper minHeight="620px">
          <DesignShowcaseSections lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 3. Cozy 3D Living Room Tea Lounge */}
      <div
        id="tea-lounge"
        className="relative z-10 scroll-mt-20 border-t border-white/10 bg-[#03140e]/55"
      >
        <Viewport3DWrapper minHeight="600px">
          <CozyTeaLounge3D lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 3.5. Interactive 3D Rooftop & CAD Decorations Studio */}
      <div
        id="rooftop-cad"
        className="relative z-10 scroll-mt-20 border-t border-white/10 bg-[#04091a]/65"
      >
        <Viewport3DWrapper minHeight="620px">
          <RooftopCADDecorations lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 4. 3:00 AM Rooftop Guitar Jam */}
      <div
        id="rooftop-jam"
        className="relative z-10 scroll-mt-20 border-t border-white/10 bg-[#050b18]/55"
      >
        <Viewport3DWrapper minHeight="600px">
          <MidnightRooftopJam lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 5. Architectural Visualization & Virtual Walkthrough */}
      <div className="relative z-10 border-t border-white/10">
        <Viewport3DWrapper minHeight="580px">
          <Architecture3D lang={lang} />
        </Viewport3DWrapper>
        <Viewport3DWrapper minHeight="580px">
          <VirtualTour lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 6. Commercial 3D Product & Shader Engineering */}
      <div className="relative z-10 border-t border-white/10">
        <Viewport3DWrapper minHeight="580px">
          <Configurator3D lang={lang} />
        </Viewport3DWrapper>
        <Viewport3DWrapper minHeight="560px">
          <RenderAndMaterialStudio lang={lang} />
        </Viewport3DWrapper>
        <Viewport3DWrapper minHeight="560px">
          <ShaderLab lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 7. Banyan Flute Sanctuary */}
      <div className="relative z-10 border-t border-white/10 bg-[#041014]/55">
        <Viewport3DWrapper minHeight="580px">
          <SereneFluteSanctuary lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 8. Interactive 3D World Map & Country Fly-In */}
      <div className="relative z-10 border-t border-white/10">
        <Viewport3DWrapper minHeight="600px">
          <GlobeAndGame lang={lang} />
        </Viewport3DWrapper>
      </div>

      {/* 9. AI Assistant & Contact */}
      <div className="relative z-10 border-t border-white/10">
        <AiAndContact lang={lang} />
      </div>
    </main>
  );
}