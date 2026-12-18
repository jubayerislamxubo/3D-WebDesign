"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  ArrowDownToLine,
  Building2,
  Compass,
  Eye,
  Grid,
  Home,
  Layers,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from "lucide-react";

interface Architecture3DProps {
  lang: "en" | "bn";
}

interface RoomPin {
  id: string;
  nameEn: string;
  nameBn: string;
  area: string;
  descEn: string;
  descBn: string;
  camAngle: number;
  camPitch: number;
  camZoom: number;
  targetOffset: [number, number, number];
}

interface FloorPlanModel {
  id: string;
  code: string;
  badge: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  totalArea: string;
  beds: number;
  baths: number;
  balcony: string;
  rooms: RoomPin[];
}

const FLOOR_PLANS: FloorPlanModel[] = [
  {
    id: "family-terrace-residence",
    code: "PLAN-01",
    badge: "3 BED + STUDY + TERRACE",
    titleEn: "Modern Family Terrace Residence",
    titleBn: "মডার্ন ফ্যামিলি টেরেস রেসিডেন্স",
    subtitleEn: "Central Corridor • Home Office, Blue Spa Bath & Balcony Dining",
    subtitleBn: "সেন্ট্রাল করিডোর • হোম অফিস, ব্লু স্পা বাথ ও ব্যালকনি ডাইনিং",
    totalArea: "2,650 sq.ft",
    beds: 3,
    baths: 2,
    balcony: "Terrace Deck",
    rooms: [
      {
        id: "overview",
        nameEn: "360° Isometric View",
        nameBn: "৩৬০° আইসোমেট্রিক ভিউ",
        area: "2,650 sq.ft",
        descEn: "Complete architectural cutaway with oak flooring, study office & outdoor terrace.",
        descBn: "ওক কাঠের ফ্লোর, স্টাডি অফিস ও আউটডোর ব্যালকনিসহ সম্পূর্ণ ফ্লোর প্ল্যান।",
        camAngle: 0.45,
        camPitch: 0.72,
        camZoom: 18.0,
        targetOffset: [0, 0, 0],
      },
      {
        id: "topdown",
        nameEn: "Top-Down Blueprint",
        nameBn: "টপ-ডাউন ফ্লোর প্ল্যান",
        area: "2,650 sq.ft",
        descEn: "Direct overhead architectural floor plan perspective.",
        descBn: "সরাসরি ওপর থেকে আর্কিটেকচারাল ফ্লোর প্ল্যান ভিউ।",
        camAngle: 0.0,
        camPitch: 0.14,
        camZoom: 18.5,
        targetOffset: [0, 0, 0],
      },
      {
        id: "kitchen-dining",
        nameEn: "Kitchen & 6-Seat Dining",
        nameBn: "কিচেন ও ৬-সিট ডাইনিং",
        area: "640 sq.ft",
        descEn: "4-burner range stove, double sink counter & wooden family dining set.",
        descBn: "৪-বার্নার চুলা, ডাবল সিঙ্ক কাউন্টার ও কাঠের ফ্যামিলি ডাইনিং সেট।",
        camAngle: 0.75,
        camPitch: 0.62,
        camZoom: 10.5,
        targetOffset: [3.4, 0, 1.8],
      },
      {
        id: "master-spa",
        nameEn: "Master Suite & Blue Spa",
        nameBn: "মাস্টার স্যুট ও ব্লু স্পা বাথ",
        area: "580 sq.ft",
        descEn: "King bedroom paired with geometric blue-tiled bathroom & glass shower.",
        descBn: "কিং বেডরুম এবং নীল টাইলসের জাকুজি ও গ্লাস শাওয়ার বাথরুম।",
        camAngle: -0.75,
        camPitch: 0.62,
        camZoom: 10.5,
        targetOffset: [-3.6, 0, 1.5],
      },
      {
        id: "study-terrace",
        nameEn: "Study Office & Balcony",
        nameBn: "স্টাডি অফিস ও ব্যালকনি",
        area: "520 sq.ft",
        descEn: "Executive workstation studio opening onto a landscaped dining terrace.",
        descBn: "এক্সিকিউটিভ কম্পিউটার ডেস্ক ও সবুজ গাছঘেরা আউটডোর ব্যালকনি।",
        camAngle: 0.65,
        camPitch: 0.62,
        camZoom: 10.8,
        targetOffset: [2.6, 0, -2.4],
      },
    ],
  },
  {
    id: "marble-oak-penthouse",
    code: "PLAN-02",
    badge: "MARBLE + OAK LOUNGE",
    titleEn: "Executive Marble & Oak Penthouse",
    titleBn: "এক্সিকিউটিভ মার্বেল ও ওক পেন্টহাউস",
    subtitleEn: "Botanical Marble Sun-Gallery • Twin Master Suites & Bar",
    subtitleBn: "মার্বেল সান-গ্যালারি • ডাবল মাস্টার বেডরুম ও ইনডোর গার্ডেন",
    totalArea: "2,920 sq.ft",
    beds: 2,
    baths: 2,
    balcony: "Green Loggia",
    rooms: [
      {
        id: "overview",
        nameEn: "360° Penthouse View",
        nameBn: "৩৬০° পেন্টহাউস ভিউ",
        area: "2,920 sq.ft",
        descEn: "Dual-zone flooring blending white Italian marble with warm natural oak.",
        descBn: "সাদা ইতালিয়ান মার্বেল ও উষ্ণ কাঠের ফ্লোরের লাক্সারি পেন্টহাউস।",
        camAngle: -0.42,
        camPitch: 0.72,
        camZoom: 18.2,
        targetOffset: [0, 0, 0],
      },
      {
        id: "marble-salon",
        nameEn: "Marble Botanical Gallery",
        nameBn: "মার্বেল বোটানিক্যাল গ্যালারি",
        area: "980 sq.ft",
        descEn: "Sunlit marble reception hall framed by lush indoor tropical planters.",
        descBn: "সবুজ ইনডোর গাছ ও মার্বেল ফ্লোরসহ আলোকিত রিসেপশন গ্যালারি।",
        camAngle: -0.85,
        camPitch: 0.6,
        camZoom: 10.8,
        targetOffset: [-3.8, 0, 0.2],
      },
      {
        id: "oak-living",
        nameEn: "Central Oak Lounge & Dining",
        nameBn: "সেন্ট্রাল ওক লাউঞ্জ ও ডাইনিং",
        area: "1,020 sq.ft",
        descEn: "Warm timber living hall with designer rug, dining table & media wall.",
        descBn: "ডিজাইনার কার্পেট, ডাইনিং টেবিল ও মিডিয়া ওয়ালসহ কাঠের লিভিং হল।",
        camAngle: 0.0,
        camPitch: 0.6,
        camZoom: 10.5,
        targetOffset: [0.0, 0, 0.2],
      },
      {
        id: "twin-suites",
        nameEn: "East Twin Master Suites",
        nameBn: "ইস্ট টুইন মাস্টার স্যুট",
        area: "920 sq.ft",
        descEn: "Two serene king suites with walnut cabinetry and panoramic windows.",
        descBn: "ওয়ালনাট ওয়ারড্রোব ও বড় জানালাসহ দুটি লাক্সারি বেডরুম।",
        camAngle: 0.85,
        camPitch: 0.6,
        camZoom: 10.8,
        targetOffset: [3.8, 0, 0.2],
      },
    ],
  },
  {
    id: "urban-three-bed-flat",
    code: "PLAN-03",
    badge: "3 BED URBAN LUXURY",
    titleEn: "Urban 3-Bedroom Luxury Apartment",
    titleBn: "আর্বান ৩-বেডরুম লাক্সারি অ্যাপার্টমেন্ট",
    subtitleEn: "Symmetrical North Suites • Round Dining & Full Veranda",
    subtitleBn: "৩টি প্রশস্ত বেডরুম • রাউন্ড ডাইনিং ও ফুল ফ্রন্ট বারান্দা",
    totalArea: "2,480 sq.ft",
    beds: 3,
    baths: 2,
    balcony: "Front Veranda",
    rooms: [
      {
        id: "overview",
        nameEn: "360° Apartment View",
        nameBn: "৩৬০° অ্যাপার্টমেন্ট ভিউ",
        area: "2,480 sq.ft",
        descEn: "Balanced 3-bedroom city residence with dual bathrooms and front veranda.",
        descBn: "৩টি বেডরুম, ২টি বাথরুম ও সামনের বারান্দাসহ সুষম আধুনিক ফ্ল্যাট।",
        camAngle: 0.38,
        camPitch: 0.74,
        camZoom: 18.5,
        targetOffset: [0, 0, 0],
      },
      {
        id: "living-round",
        nameEn: "Living & Round Dining",
        nameBn: "লিভিং ও রাউন্ড ডাইনিং",
        area: "760 sq.ft",
        descEn: "Plush white sofa lounge paired with a 4-chair circular dining set.",
        descBn: "সাদা লাক্সারি সোফা ও ৪-চেয়ারের গোলাকার ডাইনিং সেট।",
        camAngle: -0.65,
        camPitch: 0.62,
        camZoom: 10.5,
        targetOffset: [-2.2, 0, 1.4],
      },
      {
        id: "chef-kitchen",
        nameEn: "Modern L-Kitchen",
        nameBn: "মডার্ন L-কিচেন",
        area: "410 sq.ft",
        descEn: "Equipped with refrigerator, double sink, induction stove & upper cabinets.",
        descBn: "ফ্রিজ, ডাবল সিঙ্ক ও ৪-বার্নার চুলাসহ আধুনিক কিচেন।",
        camAngle: 0.75,
        camPitch: 0.62,
        camZoom: 10.2,
        targetOffset: [2.4, 0, 2.8],
      },
    ],
  },
  {
    id: "signature-l-lounge",
    code: "PLAN-04",
    badge: "WALK-IN CLOSET + L-SOFA",
    titleEn: "Signature L-Lounge & Walk-In Suite",
    titleBn: "সিগনেচার L-লাউঞ্জ ও ওয়াক-ইন স্যুট",
    subtitleEn: "Walk-In Wardrobe • U-Kitchen, Round Rug & L-Sectional",
    subtitleBn: "ওয়াক-ইন ওয়ারড্রোব • U-কিচেন, গোল কার্পেট ও L-সেকশনাল সোফা",
    totalArea: "2,740 sq.ft",
    beds: 3,
    baths: 2,
    balcony: "Sun Gallery",
    rooms: [
      {
        id: "overview",
        nameEn: "360° Signature View",
        nameBn: "৩৬০° সিগনেচার ভিউ",
        area: "2,740 sq.ft",
        descEn: "3 azure-themed bedrooms, central walk-in wardrobe & L-sectional lounge.",
        descBn: "৩টি নীল-থিম বেডরুম, সেন্ট্রাল ওয়াক-ইন ক্লোজেট ও L-শেপ সোফা লাউঞ্জ।",
        camAngle: -0.35,
        camPitch: 0.74,
        camZoom: 18.5,
        targetOffset: [0, 0, 0],
      },
      {
        id: "l-lounge",
        nameEn: "L-Sectional & Round Rug",
        nameBn: "L-সেকশনাল ও গোল কার্পেট",
        area: "790 sq.ft",
        descEn: "Corner L-sofa on a circular cream rug with black bistro dining table.",
        descBn: "গোল ক্রিম কার্পেটের ওপর L-শেপ সোফা ও কালো বিস্ট্রো ডাইনিং টেবিল।",
        camAngle: 0.35,
        camPitch: 0.62,
        camZoom: 10.6,
        targetOffset: [0.6, 0, 2.8],
      },
      {
        id: "u-kitchen",
        nameEn: "U-Shaped Gourmet Kitchen",
        nameBn: "U-শেপ গুরমে কিচেন",
        area: "440 sq.ft",
        descEn: "Wrap-around walnut cabinetry with stove, fridge & twin bath suites.",
        descBn: "চারপাশে ওয়ালনাট ক্যাবিনেট, চুলা ও ফ্রিজসহ U-শেপ কিচেন।",
        camAngle: -0.75,
        camPitch: 0.62,
        camZoom: 10.4,
        targetOffset: [-2.4, 0, 0.8],
      },
    ],
  },
];

// High-Resolution Procedural Textures (Oak Planks, Italian Marble, Blue Bath Tile)
function createProTextures() {
  // 1. Realistic Warm Oak Wood Planks
  const woodC = document.createElement("canvas");
  woodC.width = 512;
  woodC.height = 512;
  const wCtx = woodC.getContext("2d")!;
  wCtx.fillStyle = "#c99b63";
  wCtx.fillRect(0, 0, 512, 512);
  const h = 28;
  for (let y = 0; y < 512; y += h) {
    const delta = ((y * 13) % 24) - 12;
    wCtx.fillStyle = `rgb(${201 + delta}, ${155 + delta}, ${99 + delta})`;
    wCtx.fillRect(0, y, 512, h - 1.5);
    wCtx.fillStyle = "rgba(75, 46, 20, 0.38)";
    wCtx.fillRect(0, y + h - 1.5, 512, 1.5);
    const seam = ((y * 19) % 360) + 70;
    wCtx.fillRect(seam, y, 2, h);
  }
  const woodTex = new THREE.CanvasTexture(woodC);
  woodTex.wrapS = THREE.RepeatWrapping;
  woodTex.wrapT = THREE.RepeatWrapping;
  woodTex.repeat.set(3, 3);

  // 2. Polished White-Grey Marble Slab
  const marbleC = document.createElement("canvas");
  marbleC.width = 512;
  marbleC.height = 512;
  const mCtx = marbleC.getContext("2d")!;
  mCtx.fillStyle = "#edf2f7";
  mCtx.fillRect(0, 0, 512, 512);
  mCtx.strokeStyle = "rgba(148, 163, 184, 0.45)";
  mCtx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    mCtx.beginPath();
    mCtx.moveTo(i, 0);
    mCtx.lineTo(i, 512);
    mCtx.stroke();
    mCtx.beginPath();
    mCtx.moveTo(0, i);
    mCtx.lineTo(512, i);
    mCtx.stroke();
  }
  // Subtle marble veins
  mCtx.strokeStyle = "rgba(100, 116, 139, 0.16)";
  mCtx.lineWidth = 3;
  mCtx.beginPath();
  mCtx.moveTo(0, 120);
  mCtx.bezierCurveTo(180, 90, 320, 240, 512, 190);
  mCtx.stroke();
  const marbleTex = new THREE.CanvasTexture(marbleC);
  marbleTex.wrapS = THREE.RepeatWrapping;
  marbleTex.wrapT = THREE.RepeatWrapping;
  marbleTex.repeat.set(2, 2);

  // 3. Geometric Blue Spa Bathroom Tiles
  const bathC = document.createElement("canvas");
  bathC.width = 256;
  bathC.height = 256;
  const bCtx = bathC.getContext("2d")!;
  bCtx.fillStyle = "#0ea5e9";
  bCtx.fillRect(0, 0, 256, 256);
  bCtx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  bCtx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 32) {
    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i, 256);
    bCtx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, i);
    bCtx.lineTo(256, i);
    bCtx.stroke();
  }
  const bathTileTex = new THREE.CanvasTexture(bathC);
  bathTileTex.wrapS = THREE.RepeatWrapping;
  bathTileTex.wrapT = THREE.RepeatWrapping;
  bathTileTex.repeat.set(2, 2);

  return { woodTex, marbleTex, bathTileTex };
}

// Photorealistic Architectural Cutaway Builder
function buildPhotorealisticApartment(
  planId: string,
  wireframeMode: boolean
): THREE.Group {
  const root = new THREE.Group();
  const { woodTex, marbleTex, bathTileTex } = createProTextures();

  // Signature Architectural Cutaway Materials (White Walls + Dark Charcoal Top Cap)
  const whiteWallMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.4,
    metalness: 0.02,
    wireframe: wireframeMode,
  });

  const wallCapMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.35,
    metalness: 0.25,
    wireframe: wireframeMode,
  });

  const woodFloorMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.46,
    metalness: 0.05,
    wireframe: wireframeMode,
  });

  const marbleFloorMat = new THREE.MeshStandardMaterial({
    map: marbleTex,
    roughness: 0.24,
    metalness: 0.12,
    wireframe: wireframeMode,
  });

  const bathFloorMat = new THREE.MeshStandardMaterial({
    map: bathTileTex,
    roughness: 0.28,
    metalness: 0.1,
    wireframe: wireframeMode,
  });

  const sofaCreamMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.78,
    wireframe: wireframeMode,
  });

  const bedBlueMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.72,
    wireframe: wireframeMode,
  });

  const bedOliveMat = new THREE.MeshStandardMaterial({
    color: 0x65a30d,
    roughness: 0.72,
    wireframe: wireframeMode,
  });

  const bedSlateMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.72,
    wireframe: wireframeMode,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    color: 0x5c3a21,
    roughness: 0.45,
    wireframe: wireframeMode,
  });

  const darkCharcoalMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.32,
    metalness: 0.35,
    wireframe: wireframeMode,
  });

  const stainlessMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.2,
    metalness: 0.85,
    wireframe: wireframeMode,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.35,
    roughness: 0.08,
    wireframe: wireframeMode,
  });

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.12,
    wireframe: wireframeMode,
  });

  const plantGreenMat = new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.75,
    wireframe: wireframeMode,
  });

  const addBox = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
    return m;
  };

  // Architectural Wall with Dark Top-Cap (Matches the Reference Renders!)
  const H = 1.42;
  const Y = H / 2 + 0.1;

  const addCapWall = (
    w: number,
    d: number,
    x: number,
    z: number,
    height = H
  ) => {
    const bodyY = height / 2 + 0.1;
    addBox(w, height, d, x, bodyY, z, whiteWallMat);
    // Crisp dark top architectural rim cap
    addBox(w + 0.01, 0.06, d + 0.01, x, height + 0.12, z, wallCapMat);
  };

  // Wall with realistic window frame + glass pane
  const addWindowSegment = (
    w: number,
    d: number,
    x: number,
    z: number,
    alongX: boolean
  ) => {
    // Sill
    addBox(w, H * 0.3, d, x, H * 0.15 + 0.1, z, whiteWallMat);
    // Header + Dark Cap
    addBox(w, H * 0.22, d, x, H * 0.89 + 0.1, z, whiteWallMat);
    addBox(w + 0.01, 0.06, d + 0.01, x, H + 0.12, z, wallCapMat);
    // Glass
    addBox(
      alongX ? w * 0.78 : d * 0.35,
      H * 0.48,
      alongX ? d * 0.35 : w * 0.78,
      x,
      H * 0.54 + 0.1,
      z,
      glassMat
    );
    // Jambs
    if (alongX) {
      addBox(w * 0.11, H * 0.48, d, x - w * 0.445, H * 0.54 + 0.1, z, whiteWallMat);
      addBox(w * 0.11, H * 0.48, d, x + w * 0.445, H * 0.54 + 0.1, z, whiteWallMat);
    } else {
      addBox(w, H * 0.48, d * 0.11, x, H * 0.54 + 0.1, z - d * 0.445, whiteWallMat);
      addBox(w, H * 0.48, d * 0.11, x, H * 0.54 + 0.1, z + d * 0.445, whiteWallMat);
    }
  };

  // Open 45-degree Interior Door Leaf
  const addOpenDoor = (x: number, z: number, angle: number) => {
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, H * 0.88, 0.06),
      whiteWallMat
    );
    door.position.set(x, (H * 0.88) / 2 + 0.1, z);
    door.rotation.y = angle;
    door.castShadow = true;
    root.add(door);
  };

  // Detailed Bed with Headboard, Pillows, Duvet & Nightstands
  const addBedSuite = (
    x: number,
    z: number,
    rotY: number,
    duvetMat: THREE.Material
  ) => {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.28, 1.55),
      walnutMat
    );
    frame.position.y = 0.22;
    frame.castShadow = true;

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.82, 1.6),
      darkCharcoalMat
    );
    head.position.set(-0.88, 0.48, 0);

    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(1.78, 0.2, 1.44),
      sofaCreamMat
    );
    mattress.position.y = 0.42;

    const duvet = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.22, 1.46),
      duvetMat
    );
    duvet.position.set(0.28, 0.43, 0);

    const p1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.12, 0.52),
      sofaCreamMat
    );
    p1.position.set(-0.56, 0.56, -0.35);
    const p2 = p1.clone();
    p2.position.z = 0.35;

    // Nightstand + Warm Lamp
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.38, 0.38),
      walnutMat
    );
    stand.position.set(-0.7, 0.26, 1.05);
    const lamp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.13, 0.22, 14),
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.45,
      })
    );
    lamp.position.set(-0.7, 0.56, 1.05);

    g.add(frame, head, mattress, duvet, p1, p2, stand, lamp);
    g.position.set(x, 0.1, z);
    g.rotation.y = rotY;
    root.add(g);
  };

  // Detailed Kitchen Counter with 4-Burner Stove, Double Sink & Fridge
  const addKitchenUnit = (x: number, z: number, rotY: number) => {
    const k = new THREE.Group();
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.68, 0.62),
      sofaCreamMat
    );
    counter.position.y = 0.42;
    counter.castShadow = true;

    const topSlab = new THREE.Mesh(
      new THREE.BoxGeometry(2.72, 0.05, 0.64),
      marbleFloorMat
    );
    topSlab.position.y = 0.77;

    // 4-Burner Gas Stove
    const stove = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.04, 0.52),
      darkCharcoalMat
    );
    stove.position.set(-0.55, 0.8, 0);
    [
      [-0.7, -0.13],
      [-0.4, -0.13],
      [-0.7, 0.13],
      [-0.4, 0.13],
    ].forEach(([bx, bz]) => {
      const burner = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 0.02, 12),
        stainlessMat
      );
      burner.position.set(bx, 0.83, bz);
      k.add(burner);
    });

    // Stainless Double Sink
    const sink = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.04, 0.46),
      stainlessMat
    );
    sink.position.set(0.25, 0.8, 0);

    // Tall Refrigerator
    const fridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 1.25, 0.64),
      stainlessMat
    );
    fridge.position.set(1.05, 0.7, 0);
    fridge.castShadow = true;

    k.add(counter, topSlab, stove, sink, fridge);
    k.position.set(x, 0.1, z);
    k.rotation.y = rotY;
    root.add(k);
  };

  // Bathroom Suite (Bathtub, Toilet, Vanity Sink)
  const addBathroomSuite = (x: number, z: number, rotY: number) => {
    const b = new THREE.Group();
    const tubOuter = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.46, 0.72),
      sofaCreamMat
    );
    tubOuter.position.set(0, 0.3, -0.45);
    const tubWater = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.42, 0.56),
      waterMat
    );
    tubWater.position.set(0, 0.33, -0.45);

    const toilet = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.36, 0.52),
      sofaCreamMat
    );
    toilet.position.set(-0.45, 0.25, 0.35);

    const vanity = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.56, 0.44),
      walnutMat
    );
    vanity.position.set(0.35, 0.34, 0.38);
    const basin = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.06, 0.34),
      sofaCreamMat
    );
    basin.position.set(0.35, 0.64, 0.38);

    b.add(tubOuter, tubWater, toilet, vanity, basin);
    b.position.set(x, 0.1, z);
    b.rotation.y = rotY;
    root.add(b);
  };

  // Dining Table with 4 or 6 Chairs
  const addDiningSet = (
    x: number,
    z: number,
    rotY: number,
    isRound = false
  ) => {
    const d = new THREE.Group();
    const tableTop = isRound
      ? new THREE.Mesh(
          new THREE.CylinderGeometry(0.68, 0.68, 0.06, 24),
          darkCharcoalMat
        )
      : new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.06, 0.85), walnutMat);
    tableTop.position.y = 0.58;
    tableTop.castShadow = true;

    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 0.48, 16),
      darkCharcoalMat
    );
    ped.position.y = 0.32;

    const chairCoords = isRound
      ? [
          [0, 0.78, Math.PI],
          [0, -0.78, 0],
          [0.78, 0, -Math.PI / 2],
          [-0.78, 0, Math.PI / 2],
        ]
      : [
          [-0.4, 0.58, Math.PI],
          [0.4, 0.58, Math.PI],
          [-0.4, -0.58, 0],
          [0.4, -0.58, 0],
          [-0.9, 0, Math.PI / 2],
          [0.9, 0, -Math.PI / 2],
        ];

    chairCoords.forEach(([cx, cz, cr]) => {
      const c = new THREE.Group();
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.06, 0.36),
        sofaCreamMat
      );
      seat.position.y = 0.34;
      const back = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.34, 0.06),
        sofaCreamMat
      );
      back.position.set(0, 0.52, -0.15);
      c.add(seat, back);
      c.position.set(cx, 0.08, cz);
      c.rotation.y = cr;
      d.add(c);
    });

    d.add(tableTop, ped);
    d.position.set(x, 0.1, z);
    d.rotation.y = rotY;
    root.add(d);
  };

  // Living Sofa + Rug + Coffee Table
  const addLivingLounge = (
    x: number,
    z: number,
    rotY: number,
    isLShape = false,
    roundRug = false
  ) => {
    const l = new THREE.Group();
    const rug = roundRug
      ? new THREE.Mesh(
          new THREE.CylinderGeometry(1.25, 1.25, 0.02, 32),
          sofaCreamMat
        )
      : new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.02, 1.7), bedSlateMat);
    rug.position.set(0, 0.09, 0.45);

    const sofaMain = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.36, 0.76),
      sofaCreamMat
    );
    sofaMain.position.set(0, 0.26, 0);
    sofaMain.castShadow = true;

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.4, 0.16),
      sofaCreamMat
    );
    sofaBack.position.set(0, 0.54, -0.3);

    if (isLShape) {
      const chaise = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.36, 1.55),
        sofaCreamMat
      );
      chaise.position.set(0.67, 0.26, 0.45);
      l.add(chaise);
    }

    const coffee = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.22, 0.52),
      walnutMat
    );
    coffee.position.set(-0.15, 0.2, 0.78);

    l.add(rug, sofaMain, sofaBack, coffee);
    l.position.set(x, 0.1, z);
    l.rotation.y = rotY;
    root.add(l);
  };

  // Study Office Desk & Swivel Chair
  const addStudyDesk = (x: number, z: number, rotY: number) => {
    const s = new THREE.Group();
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.06, 0.65),
      walnutMat
    );
    desk.position.y = 0.56;
    const leg1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.48, 0.6),
      darkCharcoalMat
    );
    leg1.position.set(-0.6, 0.3, 0);
    const leg2 = leg1.clone();
    leg2.position.x = 0.6;
    const monitor = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.34, 0.04),
      darkCharcoalMat
    );
    monitor.position.set(0, 0.78, -0.12);
    const chair = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.46, 0.44),
      darkCharcoalMat
    );
    chair.position.set(0, 0.32, 0.48);

    s.add(desk, leg1, leg2, monitor, chair);
    s.position.set(x, 0.1, z);
    s.rotation.y = rotY;
    root.add(s);
  };

  const addPlant = (x: number, z: number, scale = 1) => {
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16 * scale, 0.12 * scale, 0.26 * scale, 14),
      darkCharcoalMat
    );
    pot.position.set(x, 0.13 * scale + 0.1, z);
    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.26 * scale, 1),
      plantGreenMat
    );
    crown.position.set(x, 0.4 * scale + 0.1, z);
    crown.castShadow = true;
    root.add(pot, crown);
  };

  // =========================================================================
  // PLAN 01: MODERN FAMILY TERRACE RESIDENCE (Reference Image 1 Style)
  // =========================================================================
  if (planId === "family-terrace-residence") {
    // Slabs
    addBox(9.6, 0.2, 8.2, -0.8, 0, 0, woodFloorMat);
    addBox(2.4, 0.2, 1.9, -2.5, 0.01, -0.3, bathFloorMat); // Blue Spa Bath
    addBox(3.4, 0.2, 3.6, 3.8, 0, -2.2, marbleFloorMat); // Outdoor Terrace Deck

    // Exterior Thick Dark-Capped Walls
    addWindowSegment(9.6, 0.24, -0.8, -4.1, true);
    addWindowSegment(0.24, 8.2, -5.6, 0, false);
    addWindowSegment(9.6, 0.24, -0.8, 4.1, true);
    addWindowSegment(0.24, 4.6, 4.0, 1.8, false);
    addCapWall(0.24, 3.6, 2.1, -2.3);
    addCapWall(3.4, 0.14, 3.8, -4.0, H * 0.72);
    addCapWall(0.14, 3.6, 5.5, -2.2, H * 0.72);

    // Interior Partitions with Door Gaps
    addCapWall(4.2, 0.18, -3.5, -1.4);
    addCapWall(4.2, 0.18, -3.5, 0.8);
    addCapWall(0.18, 2.7, -1.3, -2.75);
    addCapWall(0.18, 2.4, -1.3, 2.9);
    addCapWall(3.4, 0.18, 0.4, -1.1);
    addCapWall(0.18, 3.0, 2.1, -2.6);
    addCapWall(0.18, 3.6, 1.6, 2.3);

    addOpenDoor(-1.6, -1.4, 0.6);
    addOpenDoor(-1.6, 0.8, -0.6);
    addOpenDoor(1.6, 0.2, 0.7);

    // Rooms Furniture
    addBedSuite(-4.1, -2.7, 0, bedSlateMat); // Kids/Guest Bed
    addBathroomSuite(-2.6, -0.3, 0); // Blue Tile Spa Bath
    addBedSuite(-4.1, 2.5, 0, bedBlueMat); // Master Bed
    addStudyDesk(0.4, -2.7, 0); // Home Office Study
    addLivingLounge(0.1, 1.9, Math.PI / 2, false, false); // Central Lounge
    addKitchenUnit(3.5, 2.1, -Math.PI / 2); // Kitchen
    addDiningSet(2.6, 1.6, Math.PI / 2, false); // 6-Seat Dining
    addDiningSet(3.9, -2.0, 0, false); // Balcony Dining
    addPlant(4.9, -3.4, 1.0);
    addPlant(4.4, -3.4, 0.9);
    addPlant(1.5, -3.3, 0.9);
  }

  // =========================================================================
  // PLAN 02: EXECUTIVE MARBLE & OAK PENTHOUSE (Reference Image 2 Style)
  // =========================================================================
  else if (planId === "marble-oak-penthouse") {
    // Left Marble Gallery + Right Oak Residence
    addBox(4.4, 0.2, 7.6, -3.6, 0, 0, marbleFloorMat);
    addBox(7.2, 0.2, 7.6, 2.2, 0, 0, woodFloorMat);

    // Outer Walls
    addWindowSegment(11.6, 0.24, -0.7, -3.8, true);
    addWindowSegment(0.24, 7.6, -5.8, 0, false);
    addWindowSegment(0.24, 7.6, 5.8, 0, false);
    addWindowSegment(7.2, 0.24, 2.2, 3.8, true);
    addCapWall(3.8, 0.14, -3.9, 3.8, H * 0.72); // Front Loggia Balustrade

    // Interior Dividers
    addCapWall(0.18, 5.6, -1.4, -1.0);
    addCapWall(0.18, 6.2, 2.2, -0.7);
    addCapWall(3.6, 0.18, 4.0, 0.0);

    addOpenDoor(-1.4, 2.3, 0.6);
    addOpenDoor(2.2, 2.8, -0.6);

    // Marble Sun-Gallery Lounge + Lush Plants
    addLivingLounge(-3.7, 1.5, Math.PI / 2, false, false);
    addDiningSet(-3.7, -1.8, 0, true);
    addPlant(-5.1, -3.1, 1.2);
    addPlant(-5.1, 0.2, 1.1);
    addPlant(-5.1, 3.0, 1.2);
    addPlant(-2.1, -3.1, 1.1);
    addPlant(-2.1, 3.0, 1.1);

    // Central Oak Dining & Living Hall
    addDiningSet(0.4, -2.0, 0, false);
    addLivingLounge(0.4, 2.1, Math.PI, false, false);
    addKitchenUnit(-0.9, -0.2, Math.PI / 2);

    // East Twin Master Suites
    addBedSuite(4.2, -2.0, Math.PI, bedOliveMat);
    addBedSuite(4.2, 2.0, Math.PI, bedBlueMat);
  }

  // =========================================================================
  // PLAN 03: URBAN 3-BEDROOM LUXURY APARTMENT (Reference Image 3 Style)
  // =========================================================================
  else if (planId === "urban-three-bed-flat") {
    addBox(9.2, 0.2, 8.6, 0, 0, -0.2, woodFloorMat);
    addBox(2.4, 0.2, 1.5, -3.2, 0.01, -0.9, bathFloorMat);
    addBox(2.4, 0.2, 1.5, 3.2, 0.01, -0.9, bathFloorMat);
    addBox(5.2, 0.2, 1.8, -2.0, 0, 4.9, marbleFloorMat); // Front Veranda

    // Outer Walls
    addWindowSegment(9.2, 0.24, 0, -4.5, true);
    addWindowSegment(0.24, 8.6, -4.6, -0.2, false);
    addWindowSegment(0.24, 8.6, 4.6, -0.2, false);
    addWindowSegment(5.2, 0.24, -2.0, 4.1, true);
    addWindowSegment(4.0, 0.24, 2.6, 4.1, true);
    addCapWall(5.2, 0.16, -2.0, 5.8, H * 0.72);
    addCapWall(0.16, 1.8, -4.6, 4.9, H * 0.72);
    addCapWall(0.16, 1.8, 0.6, 4.9, H * 0.72);

    // Interior Partitions
    addCapWall(0.18, 2.8, 0, -3.1);
    addCapWall(3.2, 0.18, -3.0, -1.7);
    addCapWall(3.2, 0.18, 3.0, -1.7);
    addCapWall(3.2, 0.18, -3.0, -0.1);
    addCapWall(3.8, 0.18, 2.7, -0.1);
    addCapWall(0.18, 4.2, 0.8, 2.0);
    addCapWall(3.8, 0.18, 2.7, 2.2);

    // Furniture
    addBedSuite(-2.8, -3.1, 0, bedSlateMat);
    addBedSuite(2.8, -3.1, Math.PI, bedOliveMat);
    addBathroomSuite(-3.2, -0.9, 0);
    addBathroomSuite(3.2, -0.9, Math.PI);
    addLivingLounge(-2.8, 1.3, Math.PI / 2, false, false);
    addDiningSet(-2.4, 3.0, 0, true);
    addBedSuite(2.8, 1.1, -Math.PI / 2, bedOliveMat);
    addKitchenUnit(2.7, 3.3, Math.PI);
    addPlant(-3.8, 3.4, 0.95);
    addPlant(-0.2, 2.5, 0.95);
  }

  // =========================================================================
  // PLAN 04: SIGNATURE L-LOUNGE & WALK-IN SUITE (Reference Image 4 Style)
  // =========================================================================
  else {
    addBox(9.2, 0.2, 8.8, 0, 0, 0, woodFloorMat);
    addBox(3.8, 0.2, 1.7, -2.5, 0.01, -0.6, bathFloorMat);
    addBox(2.2, 0.2, 2.2, -2.8, 0.01, 1.4, marbleFloorMat);

    // Outer Walls
    addWindowSegment(9.2, 0.24, 0, -4.4, true);
    addWindowSegment(0.24, 6.8, -4.6, -1.0, false);
    addCapWall(1.4, 0.24, -3.9, 2.4);
    addWindowSegment(0.24, 2.0, -3.2, 3.4, false);
    addWindowSegment(7.8, 0.24, 0.7, 4.4, true);
    addWindowSegment(0.24, 8.8, 4.6, 0, false);

    // Interior Partitions & Walk-In Closet
    addCapWall(0.18, 2.8, -0.8, -3.0);
    addCapWall(0.18, 2.8, 0.8, -3.0);
    addCapWall(3.8, 0.18, -2.7, -1.6);
    addCapWall(3.8, 0.18, 2.7, -1.6);
    addCapWall(3.8, 0.18, -2.7, 0.3);
    addCapWall(3.8, 0.18, 2.7, 1.1);
    addCapWall(0.18, 2.2, -1.4, 1.4);

    // Walk-In Closet Racks
    addBox(0.35, 1.1, 2.2, -0.45, 0.65, -3.0, darkCharcoalMat);
    addBox(0.35, 1.1, 2.2, 0.45, 0.65, -3.0, darkCharcoalMat);

    // 3 Azure Bedrooms + Study Desk
    addBedSuite(-2.9, -2.8, 0, bedBlueMat);
    addStudyDesk(-1.8, -3.6, 0);
    addBedSuite(2.9, -3.0, Math.PI, bedBlueMat);
    addBedSuite(2.9, -0.2, Math.PI, bedBlueMat);

    // Twin Baths & U-Kitchen
    addBathroomSuite(-2.6, -0.6, 0);
    addKitchenUnit(-2.7, 1.5, Math.PI / 2);

    // Round Bistro Dining & L-Sectional Sofa on Circular Rug
    addDiningSet(-1.4, 3.1, 0, true);
    addLivingLounge(2.2, 2.9, Math.PI, true, true);
    addPlant(3.9, 1.6, 0.9);
  }

  return root;
}

export default function Architecture3D({ lang }: Architecture3DProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedPlan, setSelectedPlan] = useState<FloorPlanModel>(
    FLOOR_PLANS[0]
  );
  const [activeRoom, setActiveRoom] = useState<RoomPin>(
    FLOOR_PLANS[0].rooms[0]
  );
  const [autoTour, setAutoTour] = useState(true);
  const [nightMode, setNightMode] = useState(false);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const camSphericalRef = useRef({
    theta: 0.45,
    phi: 0.72,
    radius: 18.0,
  });
  const targetSphericalRef = useRef({
    theta: 0.45,
    phi: 0.72,
    radius: 18.0,
  });
  const lookAtRef = useRef(new THREE.Vector3(0, 0, 0));
  const targetLookAtRef = useRef(new THREE.Vector3(0, 0, 0));
  const isDraggingRef = useRef(false);
  const autoTourRef = useRef(autoTour);
  autoTourRef.current = autoTour;

  const toggleFullscreen = async () => {
    const el = sectionRef.current;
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
    const onFs = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const handleSelectPlan = (plan: FloorPlanModel) => {
    setSelectedPlan(plan);
    const defaultRoom = plan.rooms[0];
    setActiveRoom(defaultRoom);
    targetSphericalRef.current = {
      theta: defaultRoom.camAngle,
      phi: defaultRoom.camPitch,
      radius: defaultRoom.camZoom,
    };
    targetLookAtRef.current.set(...defaultRoom.targetOffset);
  };

  const handleSelectRoom = (room: RoomPin) => {
    setActiveRoom(room);
    setAutoTour(false);
    targetSphericalRef.current = {
      theta: room.camAngle,
      phi: room.camPitch,
      radius: room.camZoom,
    };
    targetLookAtRef.current.set(...room.targetOffset);
  };

  const handleTopDownView = () => {
    setAutoTour(false);
    targetSphericalRef.current = {
      theta: 0,
      phi: 0.12,
      radius: 18.2,
    };
    targetLookAtRef.current.set(0, 0, 0);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 200);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = nightMode ? 1.15 : 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Architectural Studio Shadow-Catching Floor
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.ShadowMaterial({ opacity: nightMode ? 0.5 : 0.22 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.11;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const grid = new THREE.GridHelper(
      26,
      26,
      nightMode ? 0x00f3ff : 0x94a3b8,
      nightMode ? 0x1e293b : 0xcbd5e1
    );
    grid.position.y = -0.12;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = nightMode ? 0.2 : 0.22;
    scene.add(grid);

    // Studio Sunlight + Soft Architectural Shadows
    const hemiLight = new THREE.HemisphereLight(
      nightMode ? 0x38bdf8 : 0xffffff,
      nightMode ? 0x0f172a : 0xe2e8f0,
      nightMode ? 0.6 : 1.25
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(
      nightMode ? 0x818cf8 : 0xfffdf7,
      nightMode ? 0.9 : 1.7
    );
    sunLight.position.set(9, 17, 11);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 42;
    const d = 10;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    if (nightMode) {
      const lamp1 = new THREE.PointLight(0xfbbf24, 3.6, 9);
      lamp1.position.set(0, 2.0, 0);
      const lamp2 = new THREE.PointLight(0x00f3ff, 3.2, 9);
      lamp2.position.set(3.5, 2.0, -1.5);
      const lamp3 = new THREE.PointLight(0xfbbf24, 3.2, 9);
      lamp3.position.set(-3.5, 2.0, 1.5);
      scene.add(lamp1, lamp2, lamp3);
    }

    const houseModel = buildPhotorealisticApartment(
      selectedPlan.id,
      wireframeMode
    );
    scene.add(houseModel);

    // 360° Interactive Orbit & Wheel Zoom
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      setAutoTour(false);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetSphericalRef.current.theta -= dx * 0.007;
      targetSphericalRef.current.phi = Math.max(
        0.1,
        Math.min(1.38, targetSphericalRef.current.phi - dy * 0.006)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetSphericalRef.current.radius = Math.max(
        8.0,
        Math.min(25, targetSphericalRef.current.radius + e.deltaY * 0.01)
      );
    };

    const domElem = renderer.domElement;
    domElem.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domElem.addEventListener("wheel", onWheel, { passive: false });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (autoTourRef.current && !isDraggingRef.current) {
        targetSphericalRef.current.theta += 0.004;
      }

      const cur = camSphericalRef.current;
      const tgt = targetSphericalRef.current;
      cur.theta += (tgt.theta - cur.theta) * 0.075;
      cur.phi += (tgt.phi - cur.phi) * 0.075;
      cur.radius += (tgt.radius - cur.radius) * 0.075;

      lookAtRef.current.lerp(targetLookAtRef.current, 0.075);

      const sinPhi = Math.sin(cur.phi);
      camera.position.x =
        lookAtRef.current.x + cur.radius * sinPhi * Math.sin(cur.theta);
      camera.position.y = lookAtRef.current.y + cur.radius * Math.cos(cur.phi);
      camera.position.z =
        lookAtRef.current.z + cur.radius * sinPhi * Math.cos(cur.theta);
      camera.lookAt(lookAtRef.current);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domElem.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domElem.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [selectedPlan.id, nightMode, wireframeMode]);

  return (
    <section
      id="architecture-3d"
      ref={sectionRef}
      className={`transition-all ${
        isFullscreen
          ? "fixed inset-0 z-[100] bg-[#030716] p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
          : "py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-8"
      }`}
    >
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[11px] mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "PHOTOREALISTIC 3D ARCHITECTURAL FLOOR PLANS"
                : "ফটোরিয়ালিস্টিক ৩ডি আর্কিটেকচারাল ফ্লোর প্ল্যান"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {lang === "en"
              ? "360° Cutaway Luxury Apartments"
              : "৩৬০° লাক্সারি অ্যাপার্টমেন্ট ও ফ্লোর প্ল্যান"}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          {lang === "en"
            ? "Explore 4 fully furnished architectural residences in 360° 3D or switch to direct Top-Down Floor Plan view."
            : "৪টি সম্পূর্ণ ফার্নিশড লাক্সারি ফ্ল্যাট ৩৬০° চারদিক থেকে ঘুরিয়ে দেখুন অথবা সরাসরি টপ-ডাউন ফ্লোর প্ল্যান ভিউ চালু করুন।"}
        </p>
      </div>

      {/* MAIN 3D ARCHITECTURAL STUDIO */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-3xl bg-gradient-to-b from-[#070f2b] via-[#04091b] to-[#070f2b] border border-cyan-400/25 p-4 sm:p-6 shadow-[0_25px_85px_rgba(0,0,0,0.9)] ${
          isFullscreen ? "flex-1 mt-4" : ""
        }`}
      >
        {/* LEFT 8 COLS: 3D INTERACTIVE FLOOR PLAN VIEWPORT */}
        <div
          className={`lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between min-h-[470px] sm:min-h-[570px] transition-colors duration-500 ${
            nightMode
              ? "bg-gradient-to-b from-[#030718] via-[#07112e] to-[#020512]"
              : "bg-gradient-to-b from-[#e2e8f0] via-[#f1f5f9] to-[#cbd5e1]"
          }`}
        >
          {/* TOP CONTROLS BAR */}
          <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setAutoTour((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-[11px] transition cursor-pointer shadow-lg ${
                  autoTour
                    ? "bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                    : "bg-[#060c22]/90 text-white border border-white/15 hover:border-cyan-400/50"
                }`}
              >
                {autoTour ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>
                      {lang === "en" ? "VIDEO TOUR: ON" : "ভিডিও ট্যুর: চালু"}
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>
                      {lang === "en" ? "AUTO VIDEO TOUR" : "অটো ভিডিও ট্যুর"}
                    </span>
                  </>
                )}
              </button>

              <button
                onClick={handleTopDownView}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#060c22]/90 hover:bg-[#060c22] border border-white/15 hover:border-cyan-400/50 text-cyan-300 font-mono font-bold text-[11px] transition cursor-pointer shadow-lg"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
                <span>{lang === "en" ? "TOP-DOWN PLAN" : "টপ-ডাউন ভিউ"}</span>
              </button>

              <button
                onClick={() => setNightMode((n) => !n)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#060c22]/90 border border-white/15 hover:border-cyan-400/50 text-slate-200 font-mono text-[11px] transition cursor-pointer shadow-lg"
              >
                {nightMode ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === "en" ? "STUDIO DAY" : "স্টুডিও ডে"}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-cyan-300" />
                    <span>{lang === "en" ? "NIGHT LAMPS" : "নাইট ল্যাম্প"}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setWireframeMode((w) => !w)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] transition cursor-pointer border shadow-lg ${
                  wireframeMode
                    ? "bg-purple-500/90 border-purple-300 text-white"
                    : "bg-[#060c22]/90 border-white/15 text-slate-200 hover:border-purple-400/50"
                }`}
              >
                <Grid className="w-3.5 h-3.5 text-purple-300" />
                <span>{lang === "en" ? "CAD WIRE" : "ক্যাড ওয়্যার"}</span>
              </button>
            </div>

            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#060c22]/90 hover:bg-[#060c22] border border-cyan-400/40 text-cyan-300 font-mono font-bold text-[11px] transition cursor-pointer shadow-lg"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "EXIT FULL" : "ছোট করুন"}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "FULLSCREEN" : "ফুল স্ক্রিন"}</span>
                </>
              )}
            </button>
          </div>

          {/* 3D WEBGL ARCHITECTURAL CANVAS */}
          <div
            ref={mountRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          />

          {/* BOTTOM CLICKABLE ROOM HOTSPOTS */}
          <div className="relative z-10 p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {selectedPlan.rooms.map((room) => {
                const isSelected = activeRoom.id === room.id;
                return (
                  <button
                    key={room.id}
                    onClick={() => handleSelectRoom(room)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-[11px] transition cursor-pointer backdrop-blur-xl shadow-md ${
                      isSelected
                        ? "bg-cyan-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(0,243,255,0.45)]"
                        : "bg-[#060c22]/90 text-slate-200 border border-white/15 hover:border-cyan-400/50"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{lang === "en" ? room.nameEn : room.nameBn}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#060c22]/92 backdrop-blur-xl border border-white/15 text-xs shadow-lg">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <strong className="text-white">
                  {lang === "en" ? activeRoom.nameEn : activeRoom.nameBn}
                </strong>
                <span className="text-slate-300 hidden sm:inline">
                  — {lang === "en" ? activeRoom.descEn : activeRoom.descBn}
                </span>
              </div>
              <span className="font-mono text-[11px] text-cyan-300">
                {activeRoom.area}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLS: 4 LUXURY FLOOR PLANS & SPECS */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-2xl bg-[#070d24]/95 border border-white/10 p-4 sm:p-5">
          <div className="space-y-3.5">
            <div>
              <p className="font-mono text-[11px] text-cyan-400 flex items-center gap-1.5 mb-1">
                <Compass className="w-3.5 h-3.5" />
                <span>
                  {lang === "en"
                    ? "ARCHITECTURAL FLOOR PLAN CATALOG"
                    : "আর্কিটেকচারাল ফ্লোর প্ল্যান ক্যাটালগ"}
                </span>
              </p>
              <h3 className="font-display text-lg font-bold text-white">
                {lang === "en"
                  ? "Select Designer Apartment"
                  : "পছন্দের লাক্সারি ফ্ল্যাট বেছে নিন"}
              </h3>
            </div>

            {/* 4 Apartment Cards */}
            <div className="space-y-2 max-h-[325px] overflow-y-auto pr-1">
              {FLOOR_PLANS.map((plan) => {
                const active = selectedPlan.id === plan.id;
                return (
                  <button
                    key={plan.id}
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full p-3 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.18)]"
                        : "bg-white/[0.03] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-400/15 text-cyan-300 font-bold">
                          {plan.code}
                        </span>
                        <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 text-purple-300">
                          {plan.badge}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-300">
                        {plan.totalArea}
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm text-white">
                      {lang === "en" ? plan.titleEn : plan.titleBn}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === "en" ? plan.subtitleEn : plan.subtitleBn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Architectural Specs Summary */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="p-2 rounded-xl bg-black/30">
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <Home className="w-3 h-3 text-cyan-400" />
                  <span>BEDS</span>
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  {selectedPlan.beds}
                </p>
              </div>
              <div className="p-2 rounded-xl bg-black/30">
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <Layers className="w-3 h-3 text-purple-400" />
                  <span>BATHS</span>
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  {selectedPlan.baths}
                </p>
              </div>
              <div className="p-2 rounded-xl bg-black/30">
                <p className="text-[10px] text-slate-400">OUTDOOR</p>
                <p className="text-xs font-bold text-emerald-300 mt-1">
                  {selectedPlan.balcony}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleSelectRoom(selectedPlan.rooms[0])}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-cyan-300 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>
                {lang === "en"
                  ? "RESET 360° ISOMETRIC VIEW"
                  : "৩৬০° অ্যাঙ্গেল রিসেট করুন"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}