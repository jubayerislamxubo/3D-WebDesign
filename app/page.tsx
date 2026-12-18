"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import Architecture3D from "@/components/Architecture3D";
import RenderAndMaterialStudio from "@/components/RenderAndMaterialStudio";
import ShaderLab from "@/components/ShaderLab";
import Configurator3D from "@/components/Configurator3D";
import VirtualTour from "@/components/VirtualTour";
import DesignShowcaseSections from "@/components/DesignShowcaseSections";
import GlobeAndGame from "@/components/GlobeAndGame";
import AiAndContact from "@/components/AiAndContact";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "bn">("en");

  return (
    <main className="relative min-h-screen film-grain">
      <Navbar lang={lang} setLang={setLang} />
      <Hero3D lang={lang} />
      <Architecture3D lang={lang} />
      <RenderAndMaterialStudio lang={lang} />
      <ShaderLab lang={lang} />
      <Configurator3D lang={lang} />
      <VirtualTour lang={lang} />
      <DesignShowcaseSections lang={lang} />
      <GlobeAndGame lang={lang} />
      <AiAndContact lang={lang} />
    </main>
  );
}