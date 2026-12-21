"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import DesignShowcaseSections from "@/components/DesignShowcaseSections";
import CozyTeaLounge3D from "@/components/CozyTeaLounge3D";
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
      {/* 1. Navigation & Global 3D Background + Hero */}
      <Navbar lang={lang} setLang={setLang} />
      <Hero3D lang={lang} />

      {/* 2. Featured Portfolio & Design Proof */}
      <div className="relative z-10 border-t border-white/5">
        <DesignShowcaseSections lang={lang} />
      </div>

      {/* 3. Cozy 3D Living Room Tea Lounge (সোফায় বসে ২ জনের চায়ের আড্ডা) */}
      <div className="relative z-10 border-t border-white/10 bg-[#03140e]/55">
        <CozyTeaLounge3D lang={lang} />
      </div>

      {/* 4. 3:00 AM Rooftop Guitar Jam */}
      <div className="relative z-10 border-t border-white/10 bg-[#050b18]/55">
        <MidnightRooftopJam lang={lang} />
      </div>

      {/* 5. Architectural Visualization & Virtual Walkthrough */}
      <div className="relative z-10 border-t border-white/10">
        <Architecture3D lang={lang} />
        <VirtualTour lang={lang} />
      </div>

      {/* 6. Commercial 3D Product & Shader Engineering */}
      <div className="relative z-10 border-t border-white/10">
        <Configurator3D lang={lang} />
        <RenderAndMaterialStudio lang={lang} />
        <ShaderLab lang={lang} />
      </div>

      {/* 7. Banyan Flute Sanctuary (বটছায়ায় বাঁশির সুর) */}
      <div className="relative z-10 border-t border-white/10 bg-[#041014]/55">
        <SereneFluteSanctuary lang={lang} />
      </div>

      {/* 8. Interactive 3D World Map & Country Fly-In */}
      <div className="relative z-10 border-t border-white/10">
        <GlobeAndGame lang={lang} />
      </div>

      {/* 9. AI Assistant & Contact */}
      <div className="relative z-10 border-t border-white/10">
        <AiAndContact lang={lang} />
      </div>
    </main>
  );
}