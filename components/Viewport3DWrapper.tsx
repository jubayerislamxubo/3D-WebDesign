"use client";

import React, { useEffect, useRef, useState } from "react";

interface Viewport3DWrapperProps {
  children: React.ReactNode;
  minHeight?: string;
  sectionLabel?: string;
}

// Global Staggered Boot Queue: boots heavy 3D sections one-by-one in the background
// while the user reads the Hero section, so there is ZERO waiting when scrolling!
let globalBootSlot = 0;

function isHandheldDevice(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isPhoneUA = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    ua
  );
  return isPhoneUA || window.innerWidth < 768;
}

export default function Viewport3DWrapper({
  children,
  minHeight = "560px",
}: Viewport3DWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [booted, setBooted] = useState<boolean>(true);
  const [inViewport, setInViewport] = useState<boolean>(true);

  useEffect(() => {
    const mobile = isHandheldDevice();
    setIsMobile(mobile);

    if (!mobile) {
      // Laptop / Desktop: Instant 100% native execution
      setBooted(true);
      setInViewport(true);
      return;
    }

    // Mobile: Start unbooted, then warm up smoothly in background queue (1 every 320ms)
    setBooted(false);
    const slotIndex = globalBootSlot++;
    const delayMs = 350 + slotIndex * 320;

    const bootTimer = setTimeout(() => {
      setBooted(true);
    }, delayMs);

    return () => clearTimeout(bootTimer);
  }, []);

  // Keep alive once booted; only pause GPU paint when far off-screen
  useEffect(() => {
    if (!isMobile || !booted) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      {
        rootMargin: "900px 0px 900px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile, booted]);

  // Laptop / Desktop: Zero wrapper overhead
  if (!isMobile) {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: booted ? undefined : minHeight,
        contentVisibility: inViewport ? "visible" : "auto",
      }}
      className="relative w-full"
    >
      {booted ? (
        <div className="transition-opacity duration-500 ease-out opacity-100">
          {children}
        </div>
      ) : (
        <div
          style={{ minHeight }}
          className="w-full bg-gradient-to-b from-[#030712] via-[#050c1d] to-[#030712]"
        />
      )}
    </div>
  );
}