"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

interface Viewport3DWrapperProps {
  children: React.ReactNode;
  minHeight?: string;
}

function checkIsPhone(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  return (
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
    window.innerWidth < 640
  );
}

export default function Viewport3DWrapper({
  children,
  minHeight = "560px",
}: Viewport3DWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPhone, setIsPhone] = useState<boolean>(false);
  const [shouldRender, setShouldRender] = useState<boolean>(true);

  // Run BEFORE browser paints on client so mobile NEVER mounts all 12 canvases at once
  useLayoutEffect(() => {
    const phone = checkIsPhone();
    setIsPhone(phone);
    if (phone) {
      setShouldRender(false);
    }
  }, []);

  useEffect(() => {
    if (!isPhone) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShouldRender(entry.isIntersecting);
      },
      {
        // Preload 400px before scrolling into view (keeps max 2-3 WebGL canvases alive on phone)
        rootMargin: "400px 0px 400px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isPhone]);

  // Laptop / Desktop: 100% instant native render, zero loading state
  if (!isPhone) {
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