"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Activity,
  Crosshair,
  Gamepad2,
  Globe2,
  MapPin,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Server,
  Shield,
  Trophy,
  Wifi,
  Zap,
} from "lucide-react";

interface GlobeAndGameProps {
  lang: "en" | "bn";
}

const GLOBAL_HUBS = [
  {
    id: "dhaka",
    name: "Dhaka HQ",
    country: "Bangladesh",
    lat: 23.81,
    lon: 90.41,
    latency: "12ms",
    status: "PRIMARY CORE",
    colorHex: "#00f3ff",
    colorInt: 0x00f3ff,
  },
  {
    id: "dubai",
    name: "Dubai Edge",
    country: "UAE",
    lat: 25.2,
    lon: 55.27,
    latency: "34ms",
    status: "ACTIVE NODE",
    colorHex: "#10b981",
    colorInt: 0x10b981,
  },
  {
    id: "london",
    name: "London EU",
    country: "UK",
    lat: 51.5,
    lon: -0.12,
    latency: "42ms",
    status: "ACTIVE NODE",
    colorHex: "#a855f7",
    colorInt: 0xa855f7,
  },
  {
    id: "nyc",
    name: "New York US",
    country: "USA",
    lat: 40.71,
    lon: -74.0,
    latency: "48ms",
    status: "ACTIVE NODE",
    colorHex: "#38bdf8",
    colorInt: 0x38bdf8,
  },
  {
    id: "tokyo",
    name: "Tokyo APAC",
    country: "Japan",
    lat: 35.68,
    lon: 139.69,
    latency: "39ms",
    status: "ACTIVE NODE",
    colorHex: "#f59e0b",
    colorInt: 0xf59e0b,
  },
  {
    id: "singapore",
    name: "Singapore SG",
    country: "Singapore",
    lat: 1.35,
    lon: 103.81,
    latency: "24ms",
    status: "ACTIVE NODE",
    colorHex: "#ec4899",
    colorInt: 0xec4899,
  },
];

export default function GlobeAndGame({ lang }: GlobeAndGameProps) {
  const globeRef = useRef<HTMLDivElement>(null);
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);

  const [selectedHub, setSelectedHub] = useState(GLOBAL_HUBS[0]);
  const targetGlobeRotRef = useRef<{ x: number; y: number } | null>(null);

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [shield, setShield] = useState(100);
  const [combo, setCombo] = useState(1);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Load saved High Score
  useEffect(() => {
    const saved = localStorage.getItem("xubo_void_highscore");
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  // Focus Globe camera smoothly onto selected hub
  const handleFocusHub = (hub: (typeof GLOBAL_HUBS)[number]) => {
    setSelectedHub(hub);
    const targetY = -((hub.lon + 90) * (Math.PI / 180));
    const targetX = hub.lat * (Math.PI / 180) * 0.55;
    targetGlobeRotRef.current = { x: targetX, y: targetY };
  };

  // Listen for native fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      const fsActive = Boolean(document.fullscreenElement);
      setIsFullscreen(fsActive);
      setTimeout(() => {
        if (gameCanvasRef.current && gameContainerRef.current) {
          gameCanvasRef.current.width = gameContainerRef.current.clientWidth;
          gameCanvasRef.current.height = gameContainerRef.current.clientHeight;
        }
      }, 60);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const wrapper = gameContainerRef.current;
    if (!wrapper) return;
    try {
      if (!document.fullscreenElement) {
        await wrapper.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  // 1. PRO 3D TELEMETRY DATA GLOBE (Continents + Animated Data Packets + Atmosphere)
  useEffect(() => {
    const container = globeRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5.15;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Start facing Dhaka HQ nicely
    globeGroup.rotation.y = -((90.41 + 90) * (Math.PI / 180));
    globeGroup.rotation.x = 0.22;
    scene.add(globeGroup);

    // A. Procedural Dotted Continents Texture on High-Res Sphere
    const mapCanvas = document.createElement("canvas");
    mapCanvas.width = 1024;
    mapCanvas.height = 512;
    const mCtx = mapCanvas.getContext("2d")!;

    // Deep Ocean Base
    mCtx.fillStyle = "#04091b";
    mCtx.fillRect(0, 0, 1024, 512);

    // Subtle Lat/Lon Grid on Ocean
    mCtx.strokeStyle = "rgba(0, 243, 255, 0.08)";
    mCtx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 32) {
      mCtx.beginPath();
      mCtx.moveTo(x, 0);
      mCtx.lineTo(x, 512);
      mCtx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      mCtx.beginPath();
      mCtx.moveTo(0, y);
      mCtx.lineTo(1024, y);
      mCtx.stroke();
    }

    // Simplified Geographic Landmass Polygons (Normalized 0..1 lon/lat)
    const continents: [number, number][][] = [
      // North America
      [
        [0.12, 0.18],
        [0.28, 0.15],
        [0.33, 0.28],
        [0.26, 0.44],
        [0.21, 0.46],
        [0.15, 0.32],
      ],
      // South America
      [
        [0.28, 0.52],
        [0.37, 0.56],
        [0.39, 0.72],
        [0.32, 0.86],
        [0.29, 0.68],
      ],
      // Europe
      [
        [0.46, 0.18],
        [0.58, 0.16],
        [0.6, 0.31],
        [0.47, 0.33],
      ],
      // Africa
      [
        [0.46, 0.37],
        [0.59, 0.38],
        [0.62, 0.58],
        [0.55, 0.76],
        [0.5, 0.62],
        [0.45, 0.48],
      ],
      // Asia & South Asia (Dhaka/India/Middle East/Japan)
      [
        [0.6, 0.18],
        [0.88, 0.18],
        [0.9, 0.38],
        [0.8, 0.48],
        [0.74, 0.49],
        [0.68, 0.43],
        [0.61, 0.39],
      ],
      // Australia
      [
        [0.8, 0.62],
        [0.91, 0.62],
        [0.91, 0.75],
        [0.8, 0.75],
      ],
    ];

    // Offscreen mask to render crisp cyber-dots only over landmasses
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = 1024;
    maskCanvas.height = 512;
    const maskCtx = maskCanvas.getContext("2d")!;
    maskCtx.fillStyle = "#ffffff";
    continents.forEach((poly) => {
      maskCtx.beginPath();
      poly.forEach(([nx, ny], i) => {
        if (i === 0) maskCtx.moveTo(nx * 1024, ny * 512);
        else maskCtx.lineTo(nx * 1024, ny * 512);
      });
      maskCtx.closePath();
      maskCtx.fill();
    });

    const maskData = maskCtx.getImageData(0, 0, 1024, 512).data;
    for (let y = 6; y < 506; y += 6) {
      for (let x = 6; x < 1018; x += 6) {
        const idx = (y * 1024 + x) * 4;
        if (maskData[idx] > 128) {
          mCtx.fillStyle = x > 620 && x < 840 ? "#00f3ff" : "#38bdf8";
          mCtx.globalAlpha = 0.75;
          mCtx.beginPath();
          mCtx.arc(x, y, 1.85, 0, Math.PI * 2);
          mCtx.fill();
        }
      }
    }
    mCtx.globalAlpha = 1;

    const earthTex = new THREE.CanvasTexture(mapCanvas);
    const earthGeo = new THREE.SphereGeometry(1.9, 64, 64);
    const earthMat = new THREE.MeshBasicMaterial({ map: earthTex });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earth);

    // Subtle Outer Wireframe Cage
    const wireGeo = new THREE.SphereGeometry(1.925, 32, 32);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Atmospheric Outer Halo Glow Ring
    const haloGeo = new THREE.RingGeometry(1.96, 2.18, 64);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    scene.add(haloMesh);

    // Dual Satellite Orbit Rings
    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.012, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.42,
      })
    );
    orbit1.rotation.x = Math.PI / 2.5;
    orbit1.rotation.y = Math.PI / 7;
    globeGroup.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.009, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.28,
      })
    );
    orbit2.rotation.x = -Math.PI / 3;
    globeGroup.add(orbit2);

    // Helper: Lat/Lon to 3D Position
    const latLonToVec3 = (lat: number, lon: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // Place Hub Beacons + Pulsing Rings
    const pulseRings: THREE.Mesh[] = [];
    const hubVectors = GLOBAL_HUBS.map((hub, idx) => {
      const pos = latLonToVec3(hub.lat, hub.lon, 1.94);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(idx === 0 ? 0.068 : 0.048, 16, 16),
        new THREE.MeshBasicMaterial({ color: hub.colorInt })
      );
      beacon.position.copy(pos);
      globeGroup.add(beacon);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.065, 0.105, 32),
        new THREE.MeshBasicMaterial({
          color: hub.colorInt,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
        })
      );
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(ring);
      pulseRings.push(ring);

      return { pos, color: hub.colorInt };
    });

    // Build Curved Data Arcs + Travelling Light Packets
    const curves: THREE.QuadraticBezierCurve3[] = [];
    const packets: { mesh: THREE.Mesh; curveIdx: number; t: number; speed: number }[] = [];

    for (let i = 1; i < hubVectors.length; i++) {
      const start = hubVectors[0].pos;
      const end = hubVectors[i].pos;
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(2.62);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      curves.push(curve);

      const points = curve.getPoints(48);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const arcMat = new THREE.LineBasicMaterial({
        color: hubVectors[i].color,
        transparent: true,
        opacity: 0.55,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      // Travelling Glowing Data Packet along the curve
      const pktMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeGroup.add(pktMesh);
      packets.push({
        mesh: pktMesh,
        curveIdx: i - 1,
        t: i * 0.18,
        speed: 0.0055 + i * 0.0007,
      });
    }

    // Drag & Touch Rotation Controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      targetGlobeRotRef.current = null;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      globeGroup.rotation.y += dx * 0.008;
      globeGroup.rotation.x = Math.max(
        -0.75,
        Math.min(0.75, globeGroup.rotation.x + dy * 0.008)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (targetGlobeRotRef.current && !isDragging) {
        globeGroup.rotation.y +=
          (targetGlobeRotRef.current.y - globeGroup.rotation.y) * 0.08;
        globeGroup.rotation.x +=
          (targetGlobeRotRef.current.x - globeGroup.rotation.x) * 0.08;
      } else if (!isDragging) {
        globeGroup.rotation.y += 0.0035;
      }

      // Animate Pulsing Hub Rings
      pulseRings.forEach((ring, idx) => {
        const s = 1 + ((elapsed * 1.4 + idx * 0.3) % 1) * 1.35;
        ring.scale.set(s, s, 1);
        (ring.material as THREE.MeshBasicMaterial).opacity =
          0.85 * (1 - ((elapsed * 1.4 + idx * 0.3) % 1));
      });

      // Animate Data Packets flying along arcs
      packets.forEach((pkt) => {
        pkt.t = (pkt.t + pkt.speed) % 1;
        const pt = curves[pkt.curveIdx].getPoint(pkt.t);
        pkt.mesh.position.copy(pt);
      });

      orbit1.rotation.z += 0.004;
      orbit2.rotation.z -= 0.003;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      earthTex.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 2. VOID DRIFT: Responsive + Fullscreen Cyber Space Arcade Engine
  useEffect(() => {
    if (!gameActive) return;
    const canvas = gameCanvasRef.current;
    const wrapper = gameContainerRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d")!;

    const syncSize = () => {
      canvas.width = wrapper.clientWidth;
      canvas.height = wrapper.clientHeight;
    };
    syncSize();

    let playerX = canvas.width / 2;
    let targetX = canvas.width / 2;
    let currentScore = 0;
    let currentShield = 100;
    let currentCombo = 1;
    let screenShake = 0;
    let running = true;

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.2 + 0.6,
      speed: Math.random() * 4 + 2,
      color: Math.random() > 0.5 ? "#00f3ff" : "#a855f7",
    }));

    const entities: {
      x: number;
      y: number;
      r: number;
      speed: number;
      type: "orb" | "mine" | "shield";
      rot: number;
    }[] = [];

    const lasers: { x: number; y: number; speed: number }[] = [];
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }[] = [];

    const spawnExplosion = (x: number, y: number, color: string, count = 18) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = Math.random() * 5 + 1.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 1.0,
          color,
        });
      }
    };

    const fireLaser = () => {
      const py = canvas.height - 62;
      lasers.push({ x: playerX - 15, y: py, speed: 15 });
      lasers.push({ x: playerX + 15, y: py, speed: 15 });
    };

    const updateTargetFromClientX = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      const relX = clientX - rect.left;
      targetX = Math.max(36, Math.min(canvas.width - 36, relX));
    };

    const onMouseMove = (e: MouseEvent) => updateTargetFromClientX(e.clientX);
    const onMouseDown = () => {
      if (running) fireLaser();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateTargetFromClientX(e.touches[0].clientX);
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateTargetFromClientX(e.touches[0].clientX);
        if (running) fireLaser();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && running) {
        e.preventDefault();
        fireLaser();
      }
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", syncSize);

    let frame = 0;
    let animId: number;

    const loop = () => {
      if (!running) return;
      animId = requestAnimationFrame(loop);
      frame++;

      if (
        canvas.width !== wrapper.clientWidth ||
        canvas.height !== wrapper.clientHeight
      ) {
        syncSize();
      }

      playerX += (targetX - playerX) * 0.2;

      ctx.save();
      if (screenShake > 0) {
        const dx = (Math.random() - 0.5) * screenShake;
        const dy = (Math.random() - 0.5) * screenShake;
        ctx.translate(dx, dy);
        screenShake *= 0.85;
      }

      ctx.fillStyle = "rgba(3, 5, 16, 0.42)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const step = canvas.width < 600 ? 50 : 80;
      ctx.strokeStyle = "rgba(0, 243, 255, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= canvas.width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvas.height);
        ctx.stroke();
      }

      stars.forEach((s) => {
        s.y += s.speed + currentScore * 0.004;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = s.color;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(s.x, s.y, s.size, s.size * 2.5);
      });
      ctx.globalAlpha = 1;

      if (frame % 22 === 0) fireLaser();

      const spawnRate = canvas.width > 1100 ? 15 : 20;
      if (frame % spawnRate === 0) {
        const roll = Math.random();
        const type = roll < 0.07 ? "shield" : roll < 0.45 ? "mine" : "orb";
        const margin = Math.min(50, canvas.width * 0.08);
        entities.push({
          x: Math.random() * (canvas.width - margin * 2) + margin,
          y: -30,
          r: type === "mine" ? 19 : 13,
          speed: 3.5 + Math.min(5.5, currentScore * 0.012),
          type,
          rot: 0,
        });
      }

      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i];
        l.y -= l.speed;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00f3ff";
        ctx.fillStyle = "#00f3ff";
        ctx.fillRect(l.x - 2, l.y - 16, 4, 22);
        ctx.shadowBlur = 0;

        if (l.y < -30) lasers.splice(i, 1);
      }

      const py = canvas.height - 62;
      ctx.save();
      ctx.translate(playerX, py);

      const flameH = 16 + Math.random() * 12;
      ctx.fillStyle = "#00f3ff";
      ctx.beginPath();
      ctx.moveTo(-11, 18);
      ctx.lineTo(-5, 18 + flameH);
      ctx.lineTo(0, 18);
      ctx.moveTo(0, 18);
      ctx.lineTo(5, 18 + flameH);
      ctx.lineTo(11, 18);
      ctx.fill();

      ctx.shadowBlur = 18;
      ctx.shadowColor = "#00f3ff";
      ctx.fillStyle = "#0a1128";
      ctx.strokeStyle = "#00f3ff";
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.lineTo(28, 16);
      ctx.lineTo(11, 11);
      ctx.lineTo(0, 20);
      ctx.lineTo(-11, 11);
      ctx.lineTo(-28, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#a855f7";
      ctx.beginPath();
      ctx.ellipse(0, -2, 5, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      for (let i = entities.length - 1; i >= 0; i--) {
        const ent = entities[i];
        ent.y += ent.speed;
        ent.rot += 0.05;

        let destroyedByLaser = false;
        if (ent.type === "mine") {
          for (let j = lasers.length - 1; j >= 0; j--) {
            const l = lasers[j];
            if (Math.hypot(ent.x - l.x, ent.y - l.y) < ent.r + 10) {
              lasers.splice(j, 1);
              destroyedByLaser = true;
              currentScore += 15 * currentCombo;
              setScore(currentScore);
              spawnExplosion(ent.x, ent.y, "#f43f5e", 22);
              break;
            }
          }
        }
        if (destroyedByLaser) {
          entities.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(ent.x, ent.y);
        ctx.rotate(ent.rot);

        if (ent.type === "orb") {
          ctx.shadowBlur = 15;
          ctx.shadowColor = "#a855f7";
          ctx.fillStyle = "#a855f7";
          ctx.beginPath();
          ctx.arc(0, 0, ent.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(0, 0, ent.r * 0.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (ent.type === "shield") {
          ctx.shadowBlur = 15;
          ctx.shadowColor = "#10b981";
          ctx.strokeStyle = "#10b981";
          ctx.lineWidth = 3;
          ctx.strokeRect(-10, -10, 20, 20);
          ctx.fillStyle = "#10b981";
          ctx.fillRect(-3, -6, 6, 12);
          ctx.fillRect(-6, -3, 12, 6);
        } else {
          ctx.shadowBlur = 16;
          ctx.shadowColor = "#f43f5e";
          ctx.fillStyle = "#be123c";
          ctx.strokeStyle = "#fb7185";
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const rad = s % 2 === 0 ? ent.r + 5 : ent.r - 5;
            const ang = (s / 8) * Math.PI * 2;
            if (s === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.restore();

        const dist = Math.hypot(ent.x - playerX, ent.y - py);
        if (dist < ent.r + 22) {
          if (ent.type === "orb") {
            currentScore += 10 * currentCombo;
            currentCombo = Math.min(5, currentCombo + 1);
            setScore(currentScore);
            setCombo(currentCombo);
            spawnExplosion(ent.x, ent.y, "#a855f7", 14);
          } else if (ent.type === "shield") {
            currentShield = Math.min(100, currentShield + 25);
            setShield(currentShield);
            spawnExplosion(ent.x, ent.y, "#10b981", 16);
          } else {
            currentShield -= 35;
            currentCombo = 1;
            screenShake = 16;
            setShield(Math.max(0, currentShield));
            setCombo(1);
            spawnExplosion(ent.x, ent.y, "#f43f5e", 28);

            if (currentShield <= 0) {
              running = false;
              setGameOver(true);
              setGameActive(false);
              setHighScore((prev) => {
                const best = Math.max(prev, currentScore);
                localStorage.setItem("xubo_void_highscore", best.toString());
                return best;
              });
            }
          }
          entities.splice(i, 1);
          continue;
        }

        if (ent.y > canvas.height + 40) {
          entities.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    loop();

    return () => {
      running = false;
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", syncSize);
    };
  }, [gameActive]);

  const startGame = () => {
    setScore(0);
    setShield(100);
    setCombo(1);
    setGameOver(false);
    setGameActive(true);
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      {/* CARD 1: PRO 3D TELEMETRY DATA GLOBE */}
      <div className="obsidian-glass rounded-3xl p-5 sm:p-10 space-y-6 border border-cyan-400/25 shadow-[0_25px_90px_rgba(0,0,0,0.85)]">
        {/* Top Telemetry Header & Stat Pills */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
              <Globe2 className="w-4 h-4 shrink-0" />
              <span>07 / 3D TELEMETRY GLOBE</span>
            </div>
            <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {lang === "en"
                ? "Global Client & Node Network"
                : "গ্লোবাল ক্লায়েন্ট ও ডেটা নেটওয়ার্ক"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {lang === "en"
                ? "Drag 360° or select a global hub below to inspect live data packets routing from Dhaka HQ across 6 edge regions."
                : "৩৬০° ঘুরিয়ে দেখুন অথবা নিচের যেকোনো হাব সিলেক্ট করে ঢাকা HQ থেকে বিশ্বের ৬টি রিজিয়নে লাইভ ডেটা রাউটিং দেখুন।"}
            </p>
          </div>

          {/* Sharp Monospace Telemetry Stat Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            <div className="min-w-[95px] sm:min-w-[112px] px-3.5 sm:px-4 py-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                <Activity className="w-3.5 h-3.5 shrink-0" />
                <span>UPTIME</span>
              </div>
              <p className="font-mono font-bold text-lg sm:text-2xl text-cyan-400 mt-1 tabular-nums tracking-tight">
                99.9%
              </p>
            </div>

            <div className="min-w-[95px] sm:min-w-[112px] px-3.5 sm:px-4 py-3 rounded-2xl bg-purple-500/10 border border-purple-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-purple-300">
                <Server className="w-3.5 h-3.5 shrink-0" />
                <span>NODES</span>
              </div>
              <p className="font-mono font-bold text-lg sm:text-2xl text-purple-400 mt-1 tabular-nums tracking-tight">
                6 Hubs
              </p>
            </div>

            <div className="min-w-[95px] sm:min-w-[112px] px-3.5 sm:px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                <Wifi className="w-3.5 h-3.5 shrink-0" />
                <span>PING</span>
              </div>
              <p className="font-mono font-bold text-lg sm:text-2xl text-emerald-400 mt-1 tabular-nums tracking-tight">
                {selectedHub.latency}
              </p>
            </div>
          </div>
        </div>

        {/* Extra-Large Interactive 3D Globe Viewport */}
        <div className="relative rounded-2xl overflow-hidden border border-cyan-400/25 bg-[radial-gradient(circle_at_center,#0a1638_0%,#030510_82%)] h-[440px] sm:h-[580px] lg:h-[640px] shadow-[inset_0_0_60px_rgba(0,243,255,0.08)] touch-none">
          <div
            ref={globeRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          />

          {/* Top Floating Selected Hub Telemetry Pill */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="obsidian-glass px-3.5 py-1.5 rounded-full border border-cyan-400/35 flex items-center gap-2 text-[10px] sm:text-xs font-mono">
              <span
                className="w-2 h-2 rounded-full animate-ping"
                style={{ backgroundColor: selectedHub.colorHex }}
              />
              <span className="text-white font-bold">{selectedHub.name}</span>
              <span className="text-slate-400 hidden sm:inline">
                ({selectedHub.country})
              </span>
              <span className="text-white/25">|</span>
              <span className="text-emerald-400">{selectedHub.status}</span>
            </div>

            <span className="obsidian-glass px-3 py-1.5 rounded-full text-[10px] font-mono text-slate-300 border border-white/10 hidden sm:inline">
              LIVE PACKET STREAM • 60 FPS
            </span>
          </div>

          {/* Bottom Interactive Hub Selector Pills */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-center sm:justify-between gap-2 pointer-events-auto">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {GLOBAL_HUBS.map((hub) => {
                const active = selectedHub.id === hub.id;
                return (
                  <button
                    key={hub.id}
                    onClick={() => handleFocusHub(hub)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition cursor-pointer border ${
                      active
                        ? "bg-cyan-400/20 text-white border-cyan-400 shadow-[0_0_18px_rgba(0,243,255,0.3)]"
                        : "obsidian-glass text-slate-300 border-white/10 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <MapPin
                      className="w-3 h-3 shrink-0"
                      style={{ color: hub.colorHex }}
                    />
                    <span>{hub.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2: VOID DRIFT PRO ARCADE ARENA */}
      <div className="obsidian-glass rounded-3xl p-5 sm:p-10 space-y-6 border border-purple-400/25 shadow-[0_25px_90px_rgba(0,0,0,0.85)]">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-400">
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>09 / XUBO CYBER ARCADE ENGINE</span>
            </div>
            <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              VOID DRIFT: Cyber Interceptor
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {lang === "en"
                ? "Move mouse or slide finger to steer • Tap/Click or Spacebar to fire lasers • Collect purple orbs & green shields!"
                : "মাউস বা টাচ দিয়ে স্পেসশিপ চালান • ক্লিক বা স্পেসবার চেপে লেজার শুট করুন • বেগুনি অর্ব ও সবুজ শিল্ড সংগ্রহ করুন!"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="min-w-[96px] px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>SHIELD</span>
              </div>
              <p className="font-mono font-bold text-xl sm:text-2xl text-emerald-400 mt-1 tabular-nums tracking-tight">
                {shield}%
              </p>
            </div>

            <div className="min-w-[92px] px-4 py-3 rounded-2xl bg-purple-500/10 border border-purple-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-purple-300">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>COMBO</span>
              </div>
              <p className="font-mono font-bold text-xl sm:text-2xl text-purple-400 mt-1 tabular-nums tracking-tight">
                x{combo}
              </p>
            </div>

            <div className="min-w-[104px] px-4 py-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                <Crosshair className="w-3.5 h-3.5 shrink-0" />
                <span>SCORE</span>
              </div>
              <p className="font-mono font-bold text-xl sm:text-2xl text-cyan-400 mt-1 tabular-nums tracking-tight">
                {score}
              </p>
            </div>

            <div className="min-w-[104px] px-4 py-3 rounded-2xl bg-amber-500/10 border border-amber-400/30">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-300">
                <Trophy className="w-3.5 h-3.5 shrink-0" />
                <span>BEST</span>
              </div>
              <p className="font-mono font-bold text-xl sm:text-2xl text-amber-400 mt-1 tabular-nums tracking-tight">
                {highScore}
              </p>
            </div>

            <button
              onClick={toggleFullscreen}
              className="px-4 py-3.5 rounded-2xl bg-white/5 hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300 flex flex-col items-center justify-center gap-1 transition cursor-pointer"
              title="Toggle Fullscreen Mode"
            >
              <Maximize2 className="w-5 h-5 text-cyan-400" />
              <span className="text-[10px] font-mono uppercase tracking-wider">
                {lang === "en" ? "FULL" : "বড় স্ক্রিন"}
              </span>
            </button>
          </div>
        </div>

        <div
          ref={gameContainerRef}
          className={`relative overflow-hidden bg-[#030510] flex items-center justify-center touch-none transition-all ${
            isFullscreen
              ? "fixed inset-0 z-[100] w-screen h-screen rounded-none border-0"
              : "rounded-2xl border border-cyan-400/25 h-[440px] sm:h-[580px] lg:h-[640px] shadow-[inset_0_0_60px_rgba(0,243,255,0.08)]"
          }`}
        >
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
            {isFullscreen ? (
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 obsidian-glass px-4 py-2 rounded-2xl border border-white/15 pointer-events-auto">
                <span className="font-mono text-xs sm:text-sm font-bold text-emerald-400">
                  SHIELD: {shield}%
                </span>
                <span className="text-white/20">|</span>
                <span className="font-mono text-xs sm:text-sm font-bold text-purple-400">
                  COMBO: x{combo}
                </span>
                <span className="text-white/20">|</span>
                <span className="font-mono text-xs sm:text-sm font-bold text-cyan-400">
                  SCORE: {score}
                </span>
                <span className="text-white/20 hidden sm:inline">|</span>
                <span className="font-mono text-xs sm:text-sm font-bold text-amber-400 hidden sm:inline">
                  BEST: {highScore}
                </span>
              </div>
            ) : (
              <div />
            )}

            <button
              onClick={toggleFullscreen}
              className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-xl obsidian-glass border border-cyan-400/35 text-xs font-mono font-bold text-cyan-300 hover:bg-cyan-400/20 transition cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4" />
                  <span>{lang === "en" ? "Exit Fullscreen" : "ছোট স্ক্রিন"}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4" />
                  <span>{lang === "en" ? "Fullscreen" : "ফুল স্ক্রিন"}</span>
                </>
              )}
            </button>
          </div>

          <canvas
            ref={gameCanvasRef}
            className="w-full h-full block cursor-crosshair"
          />

          {!gameActive && (
            <div className="absolute inset-0 z-10 bg-[#030510]/85 backdrop-blur-md flex flex-col items-center justify-center gap-4 sm:gap-5 p-5 sm:p-8 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-[10px] sm:text-xs font-mono text-cyan-300">
                <span>60 FPS WEB ARCADE • FULLSCREEN & MOBILE READY</span>
              </div>

              {gameOver ? (
                <div className="space-y-2">
                  <p className="font-display text-2xl sm:text-4xl font-extrabold text-rose-400">
                    {lang === "en" ? "MISSION TERMINATED" : "মিশন সমাপ্ত!"}
                  </p>
                  <p className="font-mono text-slate-300 text-sm sm:text-base">
                    {lang === "en"
                      ? `Final Score: ${score}  •  All-Time Best: ${highScore}`
                      : `আপনার স্কোর: ${score}  •  সর্বোচ্চ স্কোর: ${highScore}`}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-w-lg">
                  <h4 className="font-display text-2xl sm:text-4xl font-bold text-white">
                    {lang === "en"
                      ? "Ready for Orbital Launch?"
                      : "স্পেস মিশনের জন্য প্রস্তুত?"}
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {lang === "en"
                      ? "Destroy red plasma mines with your dual cyan blasters, collect purple energy cores for x5 combo, and grab green shields."
                      : "লেজার দিয়ে লাল মাইন ধ্বংস করুন, কম্বো বাড়াতে বেগুনি এনার্জি অর্ব নিন এবং লাইফ বাড়াতে সবুজ শিল্ড সংগ্রহ করুন।"}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={startGame}
                  className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:scale-105 transition cursor-pointer shadow-[0_0_35px_rgba(0,243,255,0.45)]"
                >
                  {gameOver ? (
                    <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                  <span>
                    {gameOver
                      ? lang === "en"
                        ? "Relaunch Interceptor"
                        : "আবার খেলুন"
                      : lang === "en"
                      ? "Launch Mission"
                      : "মিশন শুরু করুন"}
                  </span>
                </button>

                {!isFullscreen && (
                  <button
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-2 px-5 py-3.5 sm:py-4 rounded-2xl obsidian-glass border border-white/15 hover:border-cyan-400/50 text-xs sm:text-sm font-bold text-white transition cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4 text-cyan-400" />
                    <span>
                      {lang === "en" ? "Play Fullscreen" : "ফুল স্ক্রিনে খেলুন"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}