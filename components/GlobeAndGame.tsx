"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Activity,
  Compass,
  Crosshair,
  Flame,
  Gamepad2,
  Globe2,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wifi,
  Zap,
} from "lucide-react";

interface GlobeAndGameProps {
  lang: "en" | "bn";
}

interface CountryTarget {
  id: string;
  name: string;
  nameBn: string;
  capital: string;
  region: string;
  lat: number;
  lon: number;
  latency: string;
  nodes: string;
  accent: string;
}

const FEATURED_COUNTRIES: CountryTarget[] = [
  {
    id: "bangladesh",
    name: "Bangladesh",
    nameBn: "বাংলাদেশ",
    capital: "Dhaka",
    region: "South Asia • Primary Core",
    lat: 23.685,
    lon: 90.3563,
    latency: "4 ms",
    nodes: "12 Edge Clusters",
    accent: "#00f3ff",
  },
  {
    id: "japan",
    name: "Japan",
    nameBn: "জাপান",
    capital: "Tokyo",
    region: "East Asia • GPU Fabric",
    lat: 36.2048,
    lon: 138.2529,
    latency: "68 ms",
    nodes: "18 Edge Clusters",
    accent: "#f59e0b",
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    nameBn: "সংযুক্ত আরব আমিরাত",
    capital: "Dubai / Abu Dhabi",
    region: "Middle East • MENA Hub",
    lat: 23.4241,
    lon: 53.8478,
    latency: "36 ms",
    nodes: "9 Edge Clusters",
    accent: "#10b981",
  },
  {
    id: "usa",
    name: "United States",
    nameBn: "যুক্তরাষ্ট্র",
    capital: "Washington, D.C.",
    region: "North America • Core Mesh",
    lat: 37.0902,
    lon: -95.7129,
    latency: "158 ms",
    nodes: "34 Edge Clusters",
    accent: "#38bdf8",
  },
  {
    id: "uk",
    name: "United Kingdom",
    nameBn: "যুক্তরাজ্য",
    capital: "London",
    region: "Western Europe • Neural Node",
    lat: 55.3781,
    lon: -3.436,
    latency: "114 ms",
    nodes: "16 Edge Clusters",
    accent: "#a855f7",
  },
  {
    id: "saudi",
    name: "Saudi Arabia",
    nameBn: "সৌদি আরব",
    capital: "Riyadh",
    region: "Middle East • Desert Cloud",
    lat: 23.8859,
    lon: 45.0792,
    latency: "42 ms",
    nodes: "11 Edge Clusters",
    accent: "#34d399",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    nameBn: "সুইজারল্যান্ড",
    capital: "Bern / Zurich",
    region: "Central Europe • Alpine Vault",
    lat: 46.8182,
    lon: 8.2275,
    latency: "109 ms",
    nodes: "8 Edge Clusters",
    accent: "#f43f5e",
  },
  {
    id: "australia",
    name: "Australia",
    nameBn: "অস্ট্রেলিয়া",
    capital: "Canberra / Sydney",
    region: "Oceania • Pacific Relay",
    lat: -25.2744,
    lon: 133.7751,
    latency: "92 ms",
    nodes: "10 Edge Clusters",
    accent: "#ec4899",
  },
  {
    id: "brazil",
    name: "Brazil",
    nameBn: "ব্রাজিল",
    capital: "Brasília / São Paulo",
    region: "South America • LATAM Core",
    lat: -14.235,
    lon: -51.9253,
    latency: "184 ms",
    nodes: "14 Edge Clusters",
    accent: "#22c55e",
  },
  {
    id: "india",
    name: "India",
    nameBn: "ভারত",
    capital: "New Delhi / Mumbai",
    region: "South Asia • High-Speed Mesh",
    lat: 20.5937,
    lon: 78.9629,
    latency: "19 ms",
    nodes: "22 Edge Clusters",
    accent: "#fb923c",
  },
  {
    id: "turkey",
    name: "Turkey",
    nameBn: "তুরস্ক",
    capital: "Ankara / Istanbul",
    region: "Eurasia • Bridge Gateway",
    lat: 38.9637,
    lon: 35.2433,
    latency: "76 ms",
    nodes: "9 Edge Clusters",
    accent: "#e879f9",
  },
  {
    id: "canada",
    name: "Canada",
    nameBn: "কানাডা",
    capital: "Ottawa / Toronto",
    region: "North America • Arctic Link",
    lat: 56.1304,
    lon: -106.3468,
    latency: "162 ms",
    nodes: "15 Edge Clusters",
    accent: "#60a5fa",
  },
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function GlobeAndGame({ lang }: GlobeAndGameProps) {
  const globeSectionRef = useRef<HTMLDivElement>(null);
  const globeMountRef = useRef<HTMLDivElement>(null);

  const [selectedCountry, setSelectedCountry] = useState<CountryTarget>(
    FEATURED_COUNTRIES[0]
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CountryTarget[]>([]);
  const [isDivedIn, setIsDivedIn] = useState(false);
  const [showSurfaceMap, setShowSurfaceMap] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [flightStatus, setFlightStatus] = useState<string>("");
  const [globeFullscreen, setGlobeFullscreen] = useState(false);

  const targetRotRef = useRef<{ x: number; y: number } | null>(null);
  const targetZoomRef = useRef<number>(6.8);
  const activeMarkerRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef(false);
  const diveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Fullscreen toggle for 3D Earth Explorer
  const toggleGlobeFullscreen = async () => {
    const el = globeSectionRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && !globeFullscreen) {
        if (el.requestFullscreen) await el.requestFullscreen();
        setGlobeFullscreen(true);
      } else {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setGlobeFullscreen(false);
      }
    } catch {
      setGlobeFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setGlobeFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Cinematic Fly-To & Dive Inside Country (Smooth 3D rotation -> Zoom Dive -> Ultra-HD Terrain Surface Reveal)
  const flyToCountry = (country: CountryTarget, diveInside = true) => {
    if (diveTimerRef.current) clearTimeout(diveTimerRef.current);

    setSelectedCountry(country);
    setSuggestions([]);
    setShowSurfaceMap(false);
    setIsDivedIn(diveInside);
    setFlightStatus(
      lang === "en"
        ? `FLYING TO: ${country.name.toUpperCase()}...`
        : `উড়ে যাওয়া হচ্ছে: ${country.nameBn}...`
    );

    const targetY = -((country.lon + 90) * (Math.PI / 180));
    const targetX = country.lat * (Math.PI / 180);
    targetRotRef.current = { x: targetX, y: targetY };
    targetZoomRef.current = diveInside ? 2.75 : 6.8;

    if (activeMarkerRef.current) {
      const pos = latLonToVector3(country.lat, country.lon, 2.22);
      activeMarkerRef.current.position.copy(pos);
      activeMarkerRef.current.lookAt(pos.clone().multiplyScalar(2));
    }

    if (diveInside) {
      diveTimerRef.current = setTimeout(() => {
        setShowSurfaceMap(true);
        setFlightStatus(
          lang === "en"
            ? `SURFACE LOCK: ${country.name.toUpperCase()}`
            : `সারফেস লক: ${country.nameBn}`
        );
      }, 1350);
    }
  };

  const handleResetOrbit = () => {
    if (diveTimerRef.current) clearTimeout(diveTimerRef.current);
    setShowSurfaceMap(false);
    setIsDivedIn(false);
    targetZoomRef.current = 6.8;
    setFlightStatus(
      lang === "en" ? "ORBITAL SPACE VIEW" : "অরবিটাল স্পেস ভিউ"
    );
  };

  const handleSearchInput = (val: string) => {
    setSearchQuery(val);
    if (!val.trim()) {
      setSuggestions([]);
      return;
    }
    const q = val.toLowerCase();
    const matched = FEATURED_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameBn.includes(val) ||
        c.capital.toLowerCase().includes(q)
    );
    setSuggestions(matched.slice(0, 5));
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    const localMatch = FEATURED_COUNTRIES.find(
      (c) =>
        c.name.toLowerCase() === query.toLowerCase() ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.nameBn.includes(query)
    );

    if (localMatch) {
      flyToCountry(localMatch, true);
      setSearchQuery(localMatch.name);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=1&language=en&format=json`
      );
      const data = await res.json();
      if (data?.results?.[0]) {
        const place = data.results[0];
        const dynamicCountry: CountryTarget = {
          id: String(place.id || query),
          name: place.country || place.name,
          nameBn: place.country || place.name,
          capital: place.name,
          region: `${place.admin1 || "Global"} • Satellite Lock`,
          lat: place.latitude,
          lon: place.longitude,
          latency: `${Math.floor(22 + Math.random() * 110)} ms`,
          nodes: "Active Orbital Link",
          accent: "#00f3ff",
        };
        flyToCountry(dynamicCountry, true);
        setSearchQuery(dynamicCountry.name);
      } else {
        setFlightStatus(
          lang === "en" ? "COUNTRY NOT FOUND" : "দেশটি খুঁজে পাওয়া যায়নি"
        );
      }
    } catch {
      setFlightStatus(lang === "en" ? "SEARCH OFFLINE" : "সার্চ অফলাইন");
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const container = globeMountRef.current;
    if (!container) return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 580;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, width < 640 ? 8.4 : 6.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Deep Space Multi-Color Starfield
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1100;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 50;
      starPos[i + 1] = (Math.random() - 0.5) * 40;
      starPos[i + 2] = -8 - Math.random() * 24;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.055,
      transparent: true,
      opacity: 0.75,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    const earthGroup = new THREE.Group();
    earthGroup.rotation.y = -((FEATURED_COUNTRIES[0].lon + 90) * (Math.PI / 180));
    earthGroup.rotation.x = FEATURED_COUNTRIES[0].lat * (Math.PI / 180);
    scene.add(earthGroup);

    const EARTH_RADIUS = 2.2;
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");

    const earthMap = textureLoader.load(
      "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
    );
    const bumpMap = textureLoader.load(
      "https://unpkg.com/three-globe/example/img/earth-topology.png"
    );
    const specularMap = textureLoader.load(
      "https://unpkg.com/three-globe/example/img/earth-water.png"
    );
    const nightMap = textureLoader.load(
      "https://unpkg.com/three-globe/example/img/earth-night.jpg"
    );

    const earthGeo = new THREE.SphereGeometry(EARTH_RADIUS, 112, 112);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthMap,
      bumpMap: bumpMap,
      bumpScale: 0.075,
      specularMap: specularMap,
      specular: new THREE.Color(0x38bdf8),
      shininess: 22,
      emissiveMap: nightMap,
      emissive: new THREE.Color(0xffb703),
      emissiveIntensity: 0.35,
    });
    earthGroup.add(new THREE.Mesh(earthGeo, earthMat));

    // Futuristic Orbital Ring Around Earth
    const orbitRingGeo = new THREE.RingGeometry(
      EARTH_RADIUS * 1.24,
      EARTH_RADIUS * 1.252,
      128
    );
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.44;
    orbitRing.rotation.y = -0.18;
    scene.add(orbitRing);

    // Drifting Translucent Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(EARTH_RADIUS + 0.024, 64, 64);
    const cloudMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Outer Cyan-Blue Atmospheric Fresnel Rim Glow
    const atmosGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.13, 64, 64);
    const atmosMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        glowColor: { value: new THREE.Color(0x00f3ff) },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        void main() {
          float intensity = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
          gl_FragColor = vec4(glowColor, intensity * 0.88);
        }
      `,
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Target Country Laser Lock Marker Group
    const markerGroup = new THREE.Group();
    const initialPos = latLonToVector3(
      FEATURED_COUNTRIES[0].lat,
      FEATURED_COUNTRIES[0].lon,
      EARTH_RADIUS + 0.02
    );
    markerGroup.position.copy(initialPos);
    markerGroup.lookAt(initialPos.clone().multiplyScalar(2));
    activeMarkerRef.current = markerGroup;
    earthGroup.add(markerGroup);

    const coreDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x00f3ff })
    );
    markerGroup.add(coreDot);

    const beamGeo = new THREE.CylinderGeometry(0.005, 0.022, 0.5, 12);
    beamGeo.rotateX(Math.PI / 2);
    beamGeo.translate(0, 0, 0.25);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      transparent: true,
      opacity: 0.8,
    });
    markerGroup.add(new THREE.Mesh(beamGeo, beamMat));

    const sonarRing1 = new THREE.Mesh(
      new THREE.RingGeometry(0.06, 0.088, 32),
      new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      })
    );
    markerGroup.add(sonarRing1);

    const sonarRing2 = new THREE.Mesh(
      new THREE.RingGeometry(0.11, 0.128, 32),
      new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
      })
    );
    markerGroup.add(sonarRing2);

    // Fiber-Optic Satellite Arcs
    const dhakaPos = latLonToVector3(
      FEATURED_COUNTRIES[0].lat,
      FEATURED_COUNTRIES[0].lon,
      EARTH_RADIUS + 0.015
    );
    FEATURED_COUNTRIES.slice(1, 6).forEach((hub) => {
      const dest = latLonToVector3(hub.lat, hub.lon, EARTH_RADIUS + 0.015);
      const mid = dhakaPos
        .clone()
        .add(dest)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(EARTH_RADIUS * 1.24);
      const curve = new THREE.QuadraticBezierCurve3(dhakaPos, mid, dest);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(48)
      );
      const arcMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(hub.accent),
        transparent: true,
        opacity: 0.38,
      });
      earthGroup.add(new THREE.Line(arcGeo, arcMat));
    });

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.9);
    sunLight.position.set(6, 4, 7);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      targetRotRef.current = null;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      earthGroup.rotation.y += dx * 0.0055;
      earthGroup.rotation.x = Math.max(
        -1.1,
        Math.min(1.1, earthGroup.rotation.x + dy * 0.005)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (targetRotRef.current) {
        earthGroup.rotation.y +=
          (targetRotRef.current.y - earthGroup.rotation.y) * 0.065;
        earthGroup.rotation.x +=
          (targetRotRef.current.x - earthGroup.rotation.x) * 0.065;
      } else if (!isDraggingRef.current && targetZoomRef.current > 5.2) {
        earthGroup.rotation.y += 0.0015;
      }

      camera.position.z += (targetZoomRef.current - camera.position.z) * 0.055;
      cloudMesh.rotation.y = elapsed * 0.015;
      orbitRing.rotation.z = elapsed * 0.08;

      const pulse = (elapsed * 1.35) % 1;
      const scale = 1 + pulse * 2.3;
      sonarRing1.scale.set(scale, scale, 1);
      (sonarRing1.material as THREE.MeshBasicMaterial).opacity =
        (1 - pulse) * 0.9;
      sonarRing2.rotation.z = elapsed * 1.6;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domElem.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  // OpenStreetMap / Satellite Bounding Box for Ultra-Sharp Surface Dive View
  const deltaLon = 4.2;
  const deltaLat = 2.6;
  const bbox = `${selectedCountry.lon - deltaLon},${
    selectedCountry.lat - deltaLat
  },${selectedCountry.lon + deltaLon},${selectedCountry.lat + deltaLat}`;

  return (
    <section
      id="telemetry"
      className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-16 sm:space-y-24"
    >
      {/* REAL 3D EARTH EXPLORER WITH CINEMATIC COUNTRY FLY-IN & SURFACE DIVE */}
      <div
        ref={globeSectionRef}
        className={`space-y-5 transition-all ${
          globeFullscreen
            ? "fixed inset-0 z-[100] bg-[#030614] p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
            : ""
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] mb-2">
              <Globe2 className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "3D EARTH SATELLITE & SURFACE DIVE ENGINE"
                  : "৩ডি আর্থ স্যাটেলাইট ও সারফেস ডাইভ ইঞ্জিন"}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {lang === "en"
                ? "Interactive 3D World Map & Country Fly-In"
                : "ইন্টারেক্টিভ ৩ডি পৃথিবীর মানচিত্র ও কান্ট্রি ফ্লাই-ইন"}
            </h2>
          </div>

          <button
            onClick={toggleGlobeFullscreen}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/40 text-cyan-300 font-mono font-bold text-xs transition cursor-pointer shadow-[0_0_20px_rgba(0,243,255,0.2)]"
          >
            {globeFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                <span>{lang === "en" ? "EXIT FULLSCREEN" : "ছোট করুন"}</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span>{lang === "en" ? "FULLSCREEN GLOBE" : "ফুল স্ক্রিন ম্যাপ"}</span>
              </>
            )}
          </button>
        </div>

        {/* MAIN SPLIT LAYOUT */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-3xl bg-gradient-to-b from-[#060c22] via-[#040818] to-[#060c22] border border-cyan-400/25 p-4 sm:p-6 shadow-[0_25px_85px_rgba(0,0,0,0.9)] ${
            globeFullscreen ? "flex-1" : ""
          }`}
        >
          {/* LEFT / CENTER: 3D SATELLITE EARTH + SURFACE TERRAIN DIVE VIEWPORT */}
          <div className="lg:col-span-8 relative rounded-2xl bg-[#020512] border border-white/10 overflow-hidden flex flex-col justify-between min-h-[450px] sm:min-h-[560px]">
            {/* Top HUD Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-4 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#060c22]/90 backdrop-blur-xl border border-cyan-400/35 font-mono text-[11px] text-cyan-300 shadow-lg">
                <Crosshair
                  className="w-3.5 h-3.5 text-cyan-400 animate-spin"
                  style={{ animationDuration: "8s" }}
                />
                <span>
                  {flightStatus ||
                    (lang === "en"
                      ? `ACTIVE TARGET: ${selectedCountry.name.toUpperCase()}`
                      : `টার্গেট: ${selectedCountry.nameBn}`)}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                {isDivedIn && (
                  <>
                    <button
                      onClick={() => setShowSurfaceMap((s) => !s)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#081232]/90 hover:bg-white/10 border border-purple-400/40 text-purple-300 font-mono text-[11px] transition cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>
                        {showSurfaceMap
                          ? lang === "en"
                            ? "3D GLOBE LAYER"
                            : "৩ডি গ্লোব"
                          : lang === "en"
                          ? "SURFACE MAP"
                          : "সারফেস ম্যাপ"}
                      </span>
                    </button>

                    <button
                      onClick={handleResetOrbit}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-400 text-slate-950 font-mono font-bold text-[11px] hover:brightness-110 transition cursor-pointer shadow-[0_0_20px_rgba(0,243,255,0.45)]"
                    >
                      <Globe2 className="w-3.5 h-3.5" />
                      <span>
                        {lang === "en" ? "BACK TO SPACE" : "মহাকাশে ফিরুন"}
                      </span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 3D WebGL Real Earth Canvas */}
            <div
              ref={globeMountRef}
              className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
            />

            {/* Ultra-HD Country Surface Map Dive Layer (Reveals smoothly when camera dives inside) */}
            <div
              className={`absolute inset-0 z-10 transition-all duration-700 ${
                showSurfaceMap
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-110 pointer-events-none"
              }`}
            >
              <iframe
                key={`${selectedCountry.id}-${selectedCountry.lat}`}
                title={selectedCountry.name}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${selectedCountry.lat},${selectedCountry.lon}`}
                className="w-full h-full border-0 invert hue-rotate-180 contrast-110 brightness-90 saturate-150"
              />
              {/* Cyber HUD Framing Vignette over Surface Map */}
              <div className="absolute inset-0 pointer-events-none border-[3px] border-cyan-400/30 shadow-[inset_0_0_90px_rgba(3,6,20,0.85)]" />
            </div>

            {/* Bottom GPS & Telemetry Bar */}
            <div className="relative z-20 p-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#060c22]/90 backdrop-blur-xl border border-white/15 font-mono text-[11px] text-slate-300 shadow-lg">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Activity className="w-3.5 h-3.5" />
                  <span>
                    {showSurfaceMap ? "TERRAIN VIEW" : "ORBITAL TELEMETRY"}
                  </span>
                </span>
                <span className="text-white/20">|</span>
                <span>
                  LAT:{" "}
                  <strong className="text-white">
                    {selectedCountry.lat.toFixed(2)}°
                  </strong>
                </span>
                <span>
                  LON:{" "}
                  <strong className="text-white">
                    {selectedCountry.lon.toFixed(2)}°
                  </strong>
                </span>
              </div>

              <span className="px-3 py-1.5 rounded-xl bg-[#060c22]/85 border border-white/10 font-mono text-[10px] text-slate-400">
                {lang === "en"
                  ? "DRAG GLOBE • SEARCH ANY COUNTRY TO DIVE IN"
                  : "গ্লোব ঘোরান • ভেতরে ঢুকতে দেশের নাম সার্চ করুন"}
              </span>
            </div>
          </div>

          {/* RIGHT SIDEBAR: COUNTRY SEARCH BOX & TELEMETRY */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5 rounded-2xl bg-[#070d24]/95 border border-white/10 p-4 sm:p-5">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[11px] text-cyan-400 flex items-center gap-1.5 mb-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>
                    {lang === "en"
                      ? "GLOBAL COUNTRY NAVIGATOR"
                      : "গ্লোবাল কান্ট্রি নেভিগেটর"}
                  </span>
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {lang === "en"
                    ? "Fly Inside Any Country"
                    : "যেকোনো দেশের ভেতরে প্রবেশ করুন"}
                </h3>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      placeholder={
                        lang === "en"
                          ? "Search country (Bangladesh, Japan)..."
                          : "দেশের নাম লিখুন (Bangladesh, Japan)..."
                      }
                      className="w-full bg-white/[0.06] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none border border-white/15 focus:border-cyan-400 transition"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-bold text-xs hover:brightness-110 transition cursor-pointer shrink-0 shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                  >
                    {isSearching ? "..." : lang === "en" ? "DIVE IN" : "প্রবেশ"}
                  </button>
                </div>

                {suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-[#0a1230] border border-cyan-400/35 shadow-2xl z-30 overflow-hidden">
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchQuery(item.name);
                          flyToCountry(item, true);
                        }}
                        className="w-full px-3.5 py-2.5 text-left text-xs text-slate-200 hover:bg-cyan-400/15 hover:text-cyan-300 flex items-center justify-between border-b border-white/5 last:border-none cursor-pointer"
                      >
                        <span className="font-semibold">
                          {item.name} ({item.nameBn})
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {item.capital}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </form>

              <div className="rounded-2xl bg-gradient-to-br from-cyan-500/10 via-white/[0.03] to-purple-500/10 border border-cyan-400/25 p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                      {selectedCountry.region}
                    </span>
                    <h4 className="font-display text-xl font-bold text-white mt-0.5">
                      {selectedCountry.name}{" "}
                      <span className="text-sm font-normal text-slate-300">
                        ({selectedCountry.nameBn})
                      </span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {lang === "en" ? "Capital Hub:" : "রাজধানী:"}{" "}
                      <strong className="text-slate-200">
                        {selectedCountry.capital}
                      </strong>
                    </p>
                  </div>
                  <span
                    className="w-3 h-3 rounded-full animate-ping mt-1"
                    style={{ backgroundColor: selectedCountry.accent }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[11px]">
                  <div className="p-2 rounded-xl bg-black/30">
                    <p className="text-slate-400 text-[10px] flex items-center gap-1">
                      <Wifi className="w-3 h-3 text-cyan-400" />
                      <span>LATENCY</span>
                    </p>
                    <p className="text-white font-bold mt-0.5">
                      {selectedCountry.latency}
                    </p>
                  </div>
                  <div className="p-2 rounded-xl bg-black/30">
                    <p className="text-slate-400 text-[10px] flex items-center gap-1">
                      <Zap className="w-3 h-3 text-purple-400" />
                      <span>INFRASTRUCTURE</span>
                    </p>
                    <p className="text-white font-bold mt-0.5">
                      {selectedCountry.nodes}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => flyToCountry(selectedCountry, true)}
                    className="flex-1 py-2 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-cyan-300 font-mono font-bold text-[11px] transition cursor-pointer"
                  >
                    {lang === "en"
                      ? "DIVE INSIDE MAP"
                      : "মানচিত্রের ভেতরে ঢুকুন"}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetOrbit}
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-mono text-[11px] transition cursor-pointer"
                  >
                    {lang === "en" ? "SPACE" : "মহাকাশ"}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {lang === "en"
                    ? "INSTANT SATELLITE JUMP"
                    : "দ্রুত স্যাটেলাইট জাম্প"}
                </span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FEATURED_COUNTRIES.slice(0, 8).map((c) => {
                  const active = selectedCountry.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSearchQuery(c.name);
                        flyToCountry(c, true);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition cursor-pointer ${
                        active
                          ? "bg-cyan-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,243,255,0.35)]"
                          : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-white"
                      }`}
                    >
                      {lang === "en" ? c.name : c.nameBn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRUE 3D WEBGL SPACE SHOOTER: VOID DRIFT 3D (WITH FULLSCREEN) */}
      <VoidDrift3DGame lang={lang} />
    </section>
  );
}

/* ============================================================================
   TRUE 3D THREE.JS SPACE INTERCEPTOR GAME: VOID DRIFT 3D (FULLSCREEN READY)
   ============================================================================ */
function VoidDrift3DGame({ lang }: { lang: "en" | "bn" }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [shields, setShields] = useState(3);
  const [multiplier, setMultiplier] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const pausedRef = useRef(false);
  pausedRef.current = paused;

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && !isFullscreen) {
        if (el.requestFullscreen) await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030614, 0.018);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200);
    camera.position.set(0, 3.2, 8.8);
    camera.lookAt(0, 0.8, -12);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 3D Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const keyLight = new THREE.DirectionalLight(0x00f3ff, 2.2);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 1.8);
    rimLight.position.set(-8, 4, -10);
    scene.add(rimLight);

    // 3D Cyber Warp Floor Grid
    const gridHelper = new THREE.GridHelper(90, 45, 0x00f3ff, 0x1e1b4b);
    gridHelper.position.y = -2.2;
    scene.add(gridHelper);

    // 3D Deep Space Warp Starfield
    const starCount = 700;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 65;
      starPositions[i + 1] = (Math.random() - 0.3) * 35;
      starPositions[i + 2] = -Math.random() * 120;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // 3D Player Starfighter Mesh Group
    const shipGroup = new THREE.Group();
    shipGroup.position.set(0, 0, 2.5);
    scene.add(shipGroup);

    // Main Sleek Fuselage
    const bodyGeo = new THREE.ConeGeometry(0.42, 2.2, 6);
    bodyGeo.rotateX(-Math.PI / 2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.85,
      roughness: 0.2,
    });
    shipGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    // Glowing Cockpit Canopy
    const canopyGeo = new THREE.SphereGeometry(0.22, 16, 16);
    canopyGeo.scale(0.85, 0.55, 1.8);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x00f3ff,
      emissive: 0x00f3ff,
      emissiveIntensity: 0.9,
      roughness: 0.1,
    });
    const canopy = new THREE.Mesh(canopyGeo, canopyMat);
    canopy.position.set(0, 0.18, -0.15);
    shipGroup.add(canopy);

    // Swept Delta Wings
    const wingGeo = new THREE.BoxGeometry(2.5, 0.06, 0.75);
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      metalness: 0.7,
      roughness: 0.25,
    });
    const wings = new THREE.Mesh(wingGeo, wingMat);
    wings.position.set(0, 0, 0.25);
    shipGroup.add(wings);

    // Wingtip Laser Pods
    const podGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.1, 8);
    podGeo.rotateX(Math.PI / 2);
    const podMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const leftPod = new THREE.Mesh(podGeo, podMat);
    leftPod.position.set(-1.22, 0, 0.1);
    const rightPod = new THREE.Mesh(podGeo, podMat);
    rightPod.position.set(1.22, 0, 0.1);
    shipGroup.add(leftPod, rightPod);

    // Twin Engine Plasma Thruster Glows
    const thrusterGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const thrusterMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const thrusterL = new THREE.Mesh(thrusterGeo, thrusterMat);
    thrusterL.position.set(-0.28, 0, 1.1);
    const thrusterR = new THREE.Mesh(thrusterGeo, thrusterMat);
    thrusterR.position.set(0.28, 0, 1.1);
    shipGroup.add(thrusterL, thrusterR);

    // Energy Shield Bubble
    const shieldSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
    );
    shipGroup.add(shieldSphere);

    // Game State Entities
    interface EnemyObj {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      rotSpeed: THREE.Vector3;
      hp: number;
      isDrone: boolean;
    }

    interface LaserObj {
      mesh: THREE.Mesh;
    }

    interface ExplosionParticle {
      mesh: THREE.Mesh;
      vel: THREE.Vector3;
      life: number;
    }

    interface PowerUpObj {
      mesh: THREE.Mesh;
      kind: "shield" | "multiplier";
    }

    const enemies: EnemyObj[] = [];
    const lasers: LaserObj[] = [];
    const explosions: ExplosionParticle[] = [];
    const powerUps: PowerUpObj[] = [];

    let targetX = 0;
    let currentScore = 0;
    let currentShields = 3;
    let currentMult = 1;
    let multTimer = 0;
    let fireCooldown = 0;
    let invuln = 0;
    let shake = 0;
    const keys: Record<string, boolean> = {};

    const spawnExplosion3D = (pos: THREE.Vector3, colorHex: number, count = 16) => {
      const geo = new THREE.OctahedronGeometry(0.16, 0);
      const mat = new THREE.MeshBasicMaterial({ color: colorHex });
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(geo, mat);
        m.position.copy(pos);
        scene.add(m);
        explosions.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 0.45,
            (Math.random() - 0.5) * 0.45,
            (Math.random() - 0.5) * 0.45
          ),
          life: 28,
        });
      }
    };

    const shootLasers = () => {
      if (!playing || pausedRef.current || fireCooldown > 0) return;
      const beamGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.8, 8);
      beamGeo.rotateX(Math.PI / 2);
      const beamMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });

      const b1 = new THREE.Mesh(beamGeo, beamMat);
      b1.position.set(shipGroup.position.x - 1.2, 0, shipGroup.position.z - 0.6);

      const b2 = new THREE.Mesh(beamGeo, beamMat);
      b2.position.set(shipGroup.position.x + 1.2, 0, shipGroup.position.z - 0.6);

      scene.add(b1, b2);
      lasers.push({ mesh: b1 }, { mesh: b2 });
      fireCooldown = 10;
    };

    const updatePointer = (clientX: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const norm = ((clientX - rect.left) / rect.width) * 2 - 1;
      targetX = Math.max(-6.8, Math.min(6.8, norm * 7.2));
    };

    const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX);
    const onMouseDown = () => shootLasers();
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX);
    };
    const onTouchStart = () => shootLasers();
    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;
      if (e.code === "Space" && playing) {
        e.preventDefault();
        shootLasers();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("mousemove", onMouseMove);
    domEl.addEventListener("mousedown", onMouseDown);
    domEl.addEventListener("touchmove", onTouchMove, { passive: true });
    domEl.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Scroll 3D warp floor & starfield
      gridHelper.position.z = (t * 18) % 2;
      const posArr = starGeo.attributes.position.array as Float32Array;
      for (let i = 2; i < posArr.length; i += 3) {
        posArr[i] += playing && !pausedRef.current ? 0.55 : 0.15;
        if (posArr[i] > 10) posArr[i] = -115;
      }
      starGeo.attributes.position.needsUpdate = true;

      // Thruster pulse
      const pulseScale = 0.85 + Math.sin(t * 28) * 0.25;
      thrusterL.scale.setScalar(pulseScale);
      thrusterR.scale.setScalar(pulseScale);

      if (!playing) {
        // Cinematic Idle Hover when not playing
        shipGroup.position.x = Math.sin(t * 1.2) * 1.6;
        shipGroup.position.y = Math.sin(t * 2.4) * 0.22;
        shipGroup.rotation.z = -Math.cos(t * 1.2) * 0.25;
        renderer.render(scene, camera);
        return;
      }

      if (pausedRef.current) {
        renderer.render(scene, camera);
        return;
      }

      if (fireCooldown > 0) fireCooldown--;
      if (invuln > 0) invuln--;
      if (shake > 0) shake *= 0.86;
      if (multTimer > 0) {
        multTimer--;
        if (multTimer === 0) {
          currentMult = 1;
          setMultiplier(1);
        }
      }

      if (keys["arrowleft"] || keys["a"]) targetX -= 0.24;
      if (keys["arrowright"] || keys["d"]) targetX += 0.24;
      targetX = Math.max(-6.8, Math.min(6.8, targetX));

      const diffX = targetX - shipGroup.position.x;
      shipGroup.position.x += diffX * 0.16;
      shipGroup.position.y = Math.sin(t * 4) * 0.12;
      shipGroup.rotation.z = Math.max(-0.55, Math.min(0.55, -diffX * 0.35));
      shipGroup.visible = invuln === 0 || Math.floor(invuln / 4) % 2 === 0;

      // Camera subtle chase follow & shake
      camera.position.x =
        shipGroup.position.x * 0.35 + (Math.random() - 0.5) * shake;
      camera.position.y = 3.2 + (Math.random() - 0.5) * shake;

      // Spawn 3D Asteroids & Cyber Drones
      if (Math.random() < Math.min(0.075, 0.036 + currentScore * 0.000025)) {
        const isDrone = Math.random() < 0.28;
        const r = isDrone ? 0.72 : 0.65 + Math.random() * 0.55;
        const geo = isDrone
          ? new THREE.OctahedronGeometry(r, 0)
          : new THREE.DodecahedronGeometry(r, 1);
        const mat = new THREE.MeshStandardMaterial({
          color: isDrone ? 0xf43f5e : 0x6d28d9,
          emissive: isDrone ? 0xbe123c : 0x3b0764,
          emissiveIntensity: 0.55,
          roughness: 0.35,
          metalness: 0.6,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set((Math.random() - 0.5) * 13.5, 0, -68);
        scene.add(mesh);

        enemies.push({
          mesh,
          radius: r,
          speed: 0.42 + Math.random() * 0.25 + currentScore * 0.00018,
          rotSpeed: new THREE.Vector3(
            Math.random() * 0.05,
            Math.random() * 0.05,
            Math.random() * 0.05
          ),
          hp: isDrone ? 2 : 1,
          isDrone,
        });
      }

      // Spawn 3D Power-Up Orbs
      if (Math.random() < 0.003) {
        const kind = Math.random() < 0.5 ? "shield" : "multiplier";
        const orbMesh = new THREE.Mesh(
          new THREE.TorusGeometry(0.45, 0.12, 12, 24),
          new THREE.MeshBasicMaterial({
            color: kind === "shield" ? 0x10b981 : 0xf59e0b,
          })
        );
        orbMesh.position.set((Math.random() - 0.5) * 12, 0, -65);
        scene.add(orbMesh);
        powerUps.push({ mesh: orbMesh, kind });
      }

      // Update Lasers
      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i];
        l.mesh.position.z -= 1.35;
        if (l.mesh.position.z < -75) {
          scene.remove(l.mesh);
          lasers.splice(i, 1);
        }
      }

      // Update PowerUps
      for (let i = powerUps.length - 1; i >= 0; i--) {
        const p = powerUps[i];
        p.mesh.position.z += 0.36;
        p.mesh.rotation.y += 0.06;
        if (p.mesh.position.distanceTo(shipGroup.position) < 1.35) {
          spawnExplosion3D(
            p.mesh.position,
            p.kind === "shield" ? 0x10b981 : 0xf59e0b,
            14
          );
          if (p.kind === "shield") {
            currentShields = Math.min(3, currentShields + 1);
            setShields(currentShields);
          } else {
            currentMult = 2;
            multTimer = 420;
            setMultiplier(2);
          }
          scene.remove(p.mesh);
          powerUps.splice(i, 1);
          continue;
        }
        if (p.mesh.position.z > 10) {
          scene.remove(p.mesh);
          powerUps.splice(i, 1);
        }
      }

      // Update Enemies & Collisions
      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        en.mesh.position.z += en.speed;
        en.mesh.rotation.x += en.rotSpeed.x;
        en.mesh.rotation.y += en.rotSpeed.y;

        // Laser hit check
        let killed = false;
        for (let j = lasers.length - 1; j >= 0; j--) {
          const l = lasers[j];
          if (en.mesh.position.distanceTo(l.mesh.position) < en.radius + 0.55) {
            scene.remove(l.mesh);
            lasers.splice(j, 1);
            en.hp--;
            if (en.hp <= 0) {
              spawnExplosion3D(
                en.mesh.position,
                en.isDrone ? 0xf43f5e : 0xa855f7,
                18
              );
              currentScore += (en.isDrone ? 30 : 15) * currentMult;
              scene.remove(en.mesh);
              enemies.splice(i, 1);
              killed = true;
            }
            break;
          }
        }
        if (killed) continue;

        // Ship impact check
        if (
          en.mesh.position.distanceTo(shipGroup.position) < en.radius + 0.85 &&
          invuln === 0
        ) {
          spawnExplosion3D(en.mesh.position, 0xf43f5e, 22);
          scene.remove(en.mesh);
          enemies.splice(i, 1);
          shake = 0.55;
          invuln = 55;
          currentShields--;
          setShields(currentShields);

          if (currentShields <= 0) {
            setPlaying(false);
            setGameOver(true);
            setBestScore((prev) => Math.max(prev, Math.floor(currentScore)));
            // Clear remaining enemies
            enemies.forEach((rem) => scene.remove(rem.mesh));
            enemies.length = 0;
            break;
          }
          continue;
        }

        if (en.mesh.position.z > 10) {
          scene.remove(en.mesh);
          enemies.splice(i, 1);
        }
      }

      // Update 3D Explosion Shards
      for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        ex.mesh.position.add(ex.vel);
        ex.life--;
        ex.mesh.scale.setScalar(Math.max(0.01, ex.life / 28));
        if (ex.life <= 0) {
          scene.remove(ex.mesh);
          explosions.splice(i, 1);
        }
      }

      currentScore += 0.22 * currentMult;
      setScore(Math.floor(currentScore));
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener("mousemove", onMouseMove);
      domEl.removeEventListener("mousedown", onMouseDown);
      domEl.removeEventListener("touchmove", onTouchMove);
      domEl.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [playing]);

  const startGame = () => {
    setScore(0);
    setShields(3);
    setMultiplier(1);
    setPaused(false);
    setGameOver(false);
    setPlaying(true);
  };

  return (
    <div
      ref={wrapperRef}
      className={`transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-[100] bg-[#030614] p-4 sm:p-6 flex flex-col justify-between"
          : "rounded-3xl bg-gradient-to-b from-[#070e28] to-[#040818] border border-purple-500/30 p-5 sm:p-8 shadow-[0_25px_85px_rgba(0,0,0,0.85)]"
      }`}
    >
      {/* AAA 3D GAME HUD HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(0,243,255,0.25)]">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span>VOID DRIFT 3D // STARFIGHTER</span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/35">
                TRUE 3D WEBGL
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "en"
                ? "Mouse / Arrows to bank 3D fighter • Click or Spacebar to fire twin plasma lasers"
                : "মাউস বা অ্যারো কী দিয়ে ৩ডি ফাইটার চালান • ক্লিক বা Spacebar চেপে লেজার শুট করুন"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-1.5 text-emerald-400">
            <Shield className="w-3.5 h-3.5" />
            <span>SHIELD:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((lvl) => (
                <span
                  key={lvl}
                  className={`w-2.5 h-2.5 rounded-sm transition ${
                    lvl <= shields
                      ? "bg-emerald-400 shadow-[0_0_8px_#10b981]"
                      : "bg-white/15"
                  }`}
                />
              ))}
            </div>
          </div>

          {multiplier > 1 && (
            <div className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 font-bold flex items-center gap-1 animate-pulse">
              <Flame className="w-3.5 h-3.5" />
              <span>2X BOOST</span>
            </div>
          )}

          <div className="px-3 py-1.5 rounded-xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">
            SCORE: <strong className="text-white">{score}</strong>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" />
            <span>BEST:</span>
            <strong className="text-white">{bestScore}</strong>
          </div>

          {playing && (
            <button
              onClick={() => setPaused((p) => !p)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 transition cursor-pointer"
              title={paused ? "Resume" : "Pause"}
            >
              {paused ? (
                <Play className="w-4 h-4 text-emerald-400" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
          )}

          <button
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400/20 to-purple-500/20 hover:from-cyan-400/30 hover:to-purple-500/30 border border-cyan-400/40 text-cyan-200 font-bold transition cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.2)]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{lang === "en" ? "EXIT FULL" : "ছোট করুন"}</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{lang === "en" ? "FULLSCREEN" : "ফুল স্ক্রিন"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3D WEBGL VIEWPORT */}
      <div
        className={`relative rounded-2xl overflow-hidden border border-cyan-400/25 bg-[#02040d] shadow-inner ${
          isFullscreen ? "flex-1" : "h-[360px] sm:h-[440px]"
        }`}
      >
        <div
          ref={mountRef}
          className="w-full h-full cursor-crosshair"
        />

        {playing && paused && (
          <div className="absolute inset-0 bg-[#030614]/75 backdrop-blur-md flex flex-col items-center justify-center gap-4">
            <p className="font-display text-2xl font-bold text-white tracking-wider">
              {lang === "en" ? "3D FLIGHT PAUSED" : "ফ্লাইট বিরতি"}
            </p>
            <button
              onClick={() => setPaused(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs hover:brightness-110 transition cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{lang === "en" ? "RESUME MISSION" : "আবার শুরু করুন"}</span>
            </button>
          </div>
        )}

        {!playing && (
          <div className="absolute inset-0 bg-gradient-to-b from-[#030614]/65 via-[#050a22]/75 to-[#030614]/85 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(0,243,255,0.3)]">
              <Sparkles className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                {gameOver
                  ? lang === "en"
                    ? `Shield Depleted • Final Score: ${score}`
                    : `শিল্ড শেষ • মোট স্কোর: ${score}`
                  : lang === "en"
                  ? "VOID DRIFT 3D // QUANTUM INTERCEPTOR"
                  : "ভয়েড ড্রিফট ৩ডি // কোয়ান্টাম ইন্টারসেপ্টর"}
              </h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                {lang === "en"
                  ? "Pilot a real-time 3D starfighter through deep space, blast 3D asteroids & drones, and launch Fullscreen mode."
                  : "রিয়েল-টাইম ৩ডি স্টারফাইটার চালান, ৩ডি গ্রহাণু ও ড্রোন ধ্বংস করুন এবং ফুল-স্ক্রিন মোডে প্রো অভিজ্ঞতা নিন।"}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                onClick={startGame}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-slate-950 font-bold text-xs hover:brightness-110 transition cursor-pointer shadow-[0_0_30px_rgba(0,243,255,0.4)]"
              >
                {gameOver ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>{lang === "en" ? "RELAUNCH 3D MISSION" : "আবার খেলুন"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{lang === "en" ? "LAUNCH 3D MISSION" : "মিশন শুরু করুন"}</span>
                  </>
                )}
              </button>

              {!isFullscreen && (
                <button
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-mono font-bold text-xs transition cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-cyan-400" />
                  <span>{lang === "en" ? "FULLSCREEN MODE" : "ফুল স্ক্রিন মোড"}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}