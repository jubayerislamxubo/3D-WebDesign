"use client";

import React, { useEffect, useRef, useState } from "react";

interface Viewport3DWrapperProps {
  children: React.ReactNode;
  minHeight?: string;
}

export default function Viewport3DWrapper({
  children,
  minHeight = "560px",
}: Viewport3DWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Always true by default -> Laptop/Desktop renders immediately with ZERO loading state
  const [shouldRender, setShouldRender] = useState<boolean>(true);
  const [isMobilePhone, setIsMobilePhone] = useState<boolean>(false);

  useEffect(() => {
    // Only true on actual mobile phones (Android / iPhone / narrow mobile screen)
    const ua = navigator.userAgent || "";
    const handheld =
      /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
      window.innerWidth < 640;

    if (!handheld) {
      // Laptop / Desktop: Keep true forever, zero interference
      setIsMobilePhone(false);
      setShouldRender(true);
      return;
    }

    // Mobile Phone: Manage WebGL context limit so Hero3D background never turns white
    setIsMobilePhone(true);

    const el = containerRef.current;
    if (!el) return;

    // Immediately check if already near top of screen on initial load
    const rect = el.getBoundingClientRect();
    const nearInitialView = rect.top < window.innerHeight + 600;
    setShouldRender(nearInitialView);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShouldRender(entry.isIntersecting);
      },
      {
        // Preload 650px before user scrolls to it -> seamless, no waiting
        rootMargin: "650px 0px 650px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Laptop / Desktop: Pure native render
  if (!isMobilePhone) {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      style={{ minHeight: shouldRender ? undefined : minHeight }}
      className="w-full relative"
    >
      {shouldRender ? (
        children
      ) : (
        <div
          style={{ minHeight }}
          className="w-full bg-gradient-to-b from-[#030712] via-[#060e20] to-[#030712]"
        />
      )}
    </div>
  );
}