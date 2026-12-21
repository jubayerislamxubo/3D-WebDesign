"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BrandLogo() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const logoCardRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  // 1. True 3D Extruded '3X' Mesh + Beveled Hexagon + Dual Gyro Rings
  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const size = 60;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 2, 3));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Outer Sculpted Obsidian-Metallic Hexagon Shield
    const outerHexShape = new THREE.Shape();
    const rOut = 1.32;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const x = Math.cos(a) * rOut;
      const y = Math.sin(a) * rOut;
      if (i === 0) outerHexShape.moveTo(x, y);
      else outerHexShape.lineTo(x, y);
    }
    outerHexShape.closePath();

    const outerHexGeo = new THREE.ExtrudeGeometry(outerHexShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 3,
    });
    outerHexGeo.center();

    const outerHexMat = new THREE.MeshPhysicalMaterial({
      color: 0x050b1c,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.16,
    });
    const outerHexMesh = new THREE.Mesh(outerHexGeo, outerHexMat);
    rootGroup.add(outerHexMesh);

    // Glowing Neon Rim Frame
    const rimLine = new THREE.LineSegments(
      new THREE.EdgesGeometry(outerHexGeo, 25),
      new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.9,
      })
    );
    rimLine.scale.setScalar(1.015);
    rootGroup.add(rimLine);

    // True 3D Extruded '3' and 'X' Meshes Floating Inside the Shield
    const build3DMonogram = () => {
      const monoGroup = new THREE.Group();

      // Shape for '3'
      const s3 = new THREE.Shape();
      s3.moveTo(-0.74, 0.44);
      s3.lineTo(-0.14, 0.44);
      s3.lineTo(-0.38, 0.12);
      s3.lineTo(-0.22, 0.12);
      s3.quadraticCurveTo(-0.08, 0.12, -0.08, -0.08);
      s3.quadraticCurveTo(-0.08, -0.44, -0.36, -0.44);
      s3.lineTo(-0.74, -0.44);
      s3.lineTo(-0.74, -0.26);
      s3.lineTo(-0.38, -0.26);
      s3.quadraticCurveTo(-0.26, -0.26, -0.26, -0.1);
      s3.quadraticCurveTo(-0.26, 0.02, -0.4, 0.02);
      s3.lineTo(-0.56, 0.02);
      s3.lineTo(-0.36, 0.27);
      s3.lineTo(-0.74, 0.27);
      s3.closePath();

      // Shape for 'X'
      const sX = new THREE.Shape();
      sX.moveTo(0.08, 0.44);
      sX.lineTo(0.28, 0.44);
      sX.lineTo(0.42, 0.17);
      sX.lineTo(0.56, 0.44);
      sX.lineTo(0.76, 0.44);
      sX.lineTo(0.53, 0.01);
      sX.lineTo(0.78, -0.44);
      sX.lineTo(0.58, -0.44);
      sX.lineTo(0.42, -0.15);
      sX.lineTo(0.26, -0.44);
      sX.lineTo(0.06, -0.44);
      sX.lineTo(0.31, 0.01);
      sX.closePath();

      const extrudeOpts = {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 2,
      };

      const metalMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.85,
        roughness: 0.12,
        clearcoat: 1,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.35,
      });

      const mesh3 = new THREE.Mesh(
        new THREE.ExtrudeGeometry(s3, extrudeOpts),
        metalMat
      );
      const meshX = new THREE.Mesh(
        new THREE.ExtrudeGeometry(sX, extrudeOpts),
        metalMat
      );

      mesh3.position.z = 0.14;
      meshX.position.z = 0.14;
      monoGroup.add(mesh3, meshX);
      return monoGroup;
    };

    const monogram3D = build3DMonogram();
    rootGroup.add(monogram3D);

    // Dual Smooth Orbital Rings
    const ringCyan = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.024, 16, 100),
      new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.85,
      })
    );
    ringCyan.rotation.x = Math.PI / 2.6;
    rootGroup.add(ringCyan);

    const ringPurple = new THREE.Mesh(
      new THREE.TorusGeometry(1.74, 0.02, 16, 100),
      new THREE.MeshBasicMaterial({
        color: 0xc084fc,
        transparent: true,
        opacity: 0.78,
      })
    );
    ringPurple.rotation.y = Math.PI / 2.7;
    rootGroup.add(ringPurple);

    // Dynamic Studio Lights
    const cyanLight = new THREE.PointLight(0x00f3ff, 26, 15);
    cyanLight.position.set(-2.5, 2.5, 4);
    const purpleLight = new THREE.PointLight(0xa855f7, 26, 15);
    purpleLight.position.set(2.5, -2.5, 4);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(0, 2, 5);
    scene.add(cyanLight, purpleLight, keyLight);

    let animId: number;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentSpeed = 1;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smoothly interpolate rotation speed on hover
      const targetSpeed = hoveredRef.current ? 2.6 : 1.0;
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      elapsed += dt * currentSpeed;

      // Silky 3D floating motion for the entire hexagon + 3X mesh
      rootGroup.rotation.y = Math.sin(elapsed * 0.9) * 0.36;
      rootGroup.rotation.x = Math.cos(elapsed * 0.7) * 0.18;
      rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.04;

      // Subtle depth pop on 3X letters
      monogram3D.position.z = Math.sin(elapsed * 1.4) * 0.03;

      // Gyroscope rings smooth spin
      ringCyan.rotation.z = elapsed * 1.2;
      ringPurple.rotation.x = elapsed * 1.05;
      ringPurple.rotation.z = -elapsed * 0.75;

      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 2. Interactive 3D Magnetic Tilt on Whole Logo Card
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = logoCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${nx * 14}deg) rotateX(${-ny * 14}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    const el = logoCardRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(600px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={logoCardRef}
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className="inline-flex items-center gap-3 sm:gap-3.5 group select-none cursor-pointer py-0.5"
    >
      {/* LIVE 3D EXTRUDED '3X' CRYSTAL EMBLEM */}
      <div className="relative w-12 h-12 sm:w-[54px] sm:h-[54px] flex items-center justify-center shrink-0">
        <div className="absolute inset-0.5 rounded-full bg-gradient-to-tr from-cyan-400/40 via-sky-400/20 to-purple-500/40 blur-md group-hover:blur-lg group-hover:scale-110 transition-all duration-500" />
        <div
          ref={canvasWrapRef}
          className="relative z-10 w-full h-full pointer-events-none"
        />
      </div>

      {/* STUDIO 3D-BEVELED WORDMARK + CONTINUOUS SHIMMER BAR */}
      <div className="flex flex-col justify-center">
        <svg
          viewBox="0 0 322 42"
          className="h-5 sm:h-[24px] w-auto overflow-visible drop-shadow-[0_3px_14px_rgba(0,243,255,0.3)] group-hover:drop-shadow-[0_4px_18px_rgba(168,85,247,0.5)] transition-all duration-300"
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
          <g transform="translate(2.4, 2.8)" fill="url(#proBevelSide)" opacity="0.9">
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