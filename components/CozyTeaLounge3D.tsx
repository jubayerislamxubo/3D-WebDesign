"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Coffee,
  Eye,
  Flame,
  Orbit,
  RotateCcw,
  Sparkles,
  Sun,
} from "lucide-react";

interface CozyTeaLounge3DProps {
  lang: "en" | "bn";
}

type MoodKey = "emerald" | "sunset" | "midnight";
type CameraView = "isometric" | "closeup" | "side";

const MOODS: Record<
  MoodKey,
  {
    nameEn: string;
    nameBn: string;
    wall: number;
    floor: number;
    sofa: number;
    cushion: number;
    neon: number;
    lamp: number;
    bg: number;
    ambient: number;
  }
> = {
  emerald: {
    nameEn: "Emerald Lounge",
    nameBn: "এমেরাল্ড লাউঞ্জ",
    wall: 0x093524,
    floor: 0x7c532c,
    sofa: 0xdff5ec,
    cushion: 0x7ae2c2,
    neon: 0x7fffe0,
    lamp: 0x99f6e4,
    bg: 0x041a13,
    ambient: 0x86efac,
  },
  sunset: {
    nameEn: "Golden Evening Tea",
    nameBn: "বিকেলের সোনালি চা",
    wall: 0x2c1824,
    floor: 0x854d27,
    sofa: 0xfef3c7,
    cushion: 0xfb923c,
    neon: 0xfdba74,
    lamp: 0xfde047,
    bg: 0x160b14,
    ambient: 0xfed7aa,
  },
  midnight: {
    nameEn: "Cyber Midnight",
    nameBn: "মিডনাইট সাইবার",
    wall: 0x0b132b,
    floor: 0x334155,
    sofa: 0xe2e8f0,
    cushion: 0x38bdf8,
    neon: 0x00f3ff,
    lamp: 0xc084fc,
    bg: 0x040714,
    ambient: 0x7dd3fc,
  },
};

export default function CozyTeaLounge3D({ lang }: CozyTeaLounge3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<MoodKey>("emerald");
  const [cameraView, setCameraView] = useState<CameraView>("isometric");
  const [autoRotate, setAutoRotate] = useState(true);

  const moodRef = useRef<MoodKey>(mood);
  const viewRef = useRef<CameraView>(cameraView);
  const autoRotateRef = useRef<boolean>(autoRotate);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    viewRef.current = cameraView;
  }, [cameraView]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const getSize = () => ({
      w: container.clientWidth || 800,
      h: container.clientHeight || 520,
    });
    const { w: initW, h: initH } = getSize();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(MOODS.emerald.bg);
    scene.fog = new THREE.FogExp2(MOODS.emerald.bg, 0.032);

    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
    camera.position.set(7.6, 6.2, 7.6);
    camera.lookAt(0, 1.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 2, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Master Diorama Group
    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // Materials (Dynamic for Mood Switching)
    const floorMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.floor,
      roughness: 0.65,
      metalness: 0.08,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.wall,
      roughness: 0.75,
      metalness: 0.05,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x05080f,
      roughness: 0.35,
      metalness: 0.6,
    });
    const sofaMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.sofa,
      roughness: 0.55,
      metalness: 0.05,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.cushion,
      roughness: 0.5,
    });
    const neonStripMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.neon,
      emissive: MOODS.emerald.neon,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const lampShadeMat = new THREE.MeshStandardMaterial({
      color: MOODS.emerald.lamp,
      emissive: MOODS.emerald.lamp,
      emissiveIntensity: 1.1,
      roughness: 0.3,
    });

    // 1. Isometric Diorama Base & Floor
    const basePlinth = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.22, 6.4),
      trimMat
    );
    basePlinth.position.set(0, -0.11, 0);
    basePlinth.receiveShadow = true;
    roomGroup.add(basePlinth);

    const floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 0.24, 6.1),
      floorMat
    );
    floorMesh.position.set(0, 0.1, 0);
    floorMesh.receiveShadow = true;
    roomGroup.add(floorMesh);

    // 2. Corner Architectural Walls + Dark Top Trim
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 3.3, 0.22),
      wallMat
    );
    backWall.position.set(0, 1.85, -2.94);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    roomGroup.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 3.3, 6.1),
      wallMat
    );
    leftWall.position.set(-2.94, 1.85, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    roomGroup.add(leftWall);

    const backTrim = new THREE.Mesh(
      new THREE.BoxGeometry(6.24, 0.14, 0.32),
      trimMat
    );
    backTrim.position.set(0, 3.55, -2.94);
    roomGroup.add(backTrim);

    const leftTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.14, 6.24),
      trimMat
    );
    leftTrim.position.set(-2.94, 3.55, 0);
    roomGroup.add(leftTrim);

    // Wall LED Strip & Glowing Art Frame
    const ledBar = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.08, 0.08),
      neonStripMat
    );
    ledBar.position.set(0.3, 3.12, -2.79);
    roomGroup.add(ledBar);

    const tvFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.15, 0.08),
      trimMat
    );
    tvFrame.position.set(0.65, 2.15, -2.8);
    roomGroup.add(tvFrame);

    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.52, 0.92, 0.09),
      neonStripMat
    );
    tvScreen.position.set(0.65, 2.15, -2.79);
    roomGroup.add(tvScreen);

    // Floating Shelf on Left Wall + Mini Books
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.08, 1.45),
      trimMat
    );
    shelf.position.set(-2.66, 2.05, -0.75);
    shelf.castShadow = true;
    roomGroup.add(shelf);

    // 3. Standing Floor Lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-2.25, 0.22, -2.2);
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.06, 24),
      trimMat
    );
    const lampPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 2.25, 16),
      trimMat
    );
    lampPole.position.y = 1.12;
    lampPole.castShadow = true;
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.36, 0.44, 24),
      lampShadeMat
    );
    lampShade.position.y = 2.25;
    lampGroup.add(lampBase, lampPole, lampShade);
    roomGroup.add(lampGroup);

    // 4. Potted Indoor Plant
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-2.05, 0.22, 1.65);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.24, 0.46, 20),
      trimMat
    );
    pot.position.y = 0.23;
    pot.castShadow = true;
    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.65,
    });
    const foliage1 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.48, 2),
      foliageMat
    );
    foliage1.position.y = 0.82;
    foliage1.castShadow = true;
    const foliage2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 2),
      foliageMat
    );
    foliage2.position.set(0.22, 1.12, -0.1);
    plantGroup.add(pot, foliage1, foliage2);
    roomGroup.add(plantGroup);

    // 5. Circular Rug & L-Shaped Modern Sofa
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.75, 0.03, 48),
      new THREE.MeshStandardMaterial({
        color: 0x2f6f4e,
        roughness: 0.9,
      })
    );
    rug.position.set(0.35, 0.23, 0.55);
    rug.receiveShadow = true;
    roomGroup.add(rug);

    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(0.45, 0.22, -1.05);

    // Main Sofa Seat & Backrest
    const mainSeat = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.42, 1.05),
      sofaMat
    );
    mainSeat.position.set(0, 0.21, 0);
    mainSeat.castShadow = true;
    mainSeat.receiveShadow = true;

    const mainBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.68, 0.26),
      sofaMat
    );
    mainBack.position.set(0, 0.72, -0.39);
    mainBack.castShadow = true;

    // Chaise Extension (L-shape left side)
    const chaiseSeat = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.42, 1.85),
      sofaMat
    );
    chaiseSeat.position.set(-0.91, 0.21, 0.42);
    chaiseSeat.castShadow = true;
    chaiseSeat.receiveShadow = true;

    // Pillows
    const pillow1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.36, 0.14),
      cushionMat
    );
    pillow1.position.set(-0.85, 0.62, -0.18);
    pillow1.rotation.z = 0.08;

    const pillow2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.36, 0.14),
      cushionMat
    );
    pillow2.position.set(0.95, 0.62, -0.18);
    pillow2.rotation.z = -0.08;

    sofaGroup.add(mainSeat, mainBack, chaiseSeat, pillow1, pillow2);
    roomGroup.add(sofaGroup);

    // 6. Round Coffee Table + Tea Pot & Snacks Plate
    const tableGroup = new THREE.Group();
    tableGroup.position.set(0.45, 0.22, 0.68);

    const tablePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.32, 0.38, 24),
      cushionMat
    );
    tablePedestal.position.y = 0.19;

    const tableRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.84, 0.06, 36),
      neonStripMat
    );
    tableRim.position.y = 0.39;

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.81, 0.81, 0.07, 36),
      trimMat
    );
    tableTop.position.y = 0.4;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;

    // Ceramic Teapot on Table
    const teapotMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.2,
      metalness: 0.15,
    });
    const teapotBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 20, 16),
      teapotMat
    );
    teapotBody.scale.set(1, 0.82, 1);
    teapotBody.position.set(0, 0.53, -0.08);
    teapotBody.castShadow = true;

    const teapotLid = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 12, 12),
      cushionMat
    );
    teapotLid.position.set(0, 0.65, -0.08);

    // Plate with Biscuits
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.15, 0.025, 24),
      teapotMat
    );
    plate.position.set(0.08, 0.45, 0.24);

    const biscuitMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.7,
    });
    const biscuit1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14),
      biscuitMat
    );
    biscuit1.position.set(0.04, 0.47, 0.22);
    const biscuit2 = biscuit1.clone();
    biscuit2.position.set(0.13, 0.47, 0.26);

    tableGroup.add(
      tablePedestal,
      tableRim,
      tableTop,
      teapotBody,
      teapotLid,
      plate,
      biscuit1,
      biscuit2
    );
    roomGroup.add(tableGroup);

    // 7. Helper to Build Stylized 3D Seated Character Drinking Tea
    const createSeatedPerson = (options: {
      shirtColor: number;
      pantsColor: number;
      skinColor: number;
      hairColor: number;
      cupColor: number;
      xPos: number;
      rotY: number;
    }) => {
      const person = new THREE.Group();
      person.position.set(options.xPos, 0.64, -0.95);
      person.rotation.y = options.rotY;

      const skinMat = new THREE.MeshStandardMaterial({
        color: options.skinColor,
        roughness: 0.55,
      });
      const shirtMat = new THREE.MeshStandardMaterial({
        color: options.shirtColor,
        roughness: 0.6,
      });
      const pantsMat = new THREE.MeshStandardMaterial({
        color: options.pantsColor,
        roughness: 0.75,
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: options.hairColor,
        roughness: 0.8,
      });

      // Hips & Seated Thighs
      const hips = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.18, 0.34),
        pantsMat
      );
      hips.position.set(0, 0.09, 0);
      hips.castShadow = true;

      const leftThigh = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.15, 0.44),
        pantsMat
      );
      leftThigh.position.set(-0.12, 0.08, 0.26);
      const rightThigh = leftThigh.clone();
      rightThigh.position.x = 0.12;

      // Lower Legs
      const leftShin = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.42, 0.14),
        pantsMat
      );
      leftShin.position.set(-0.12, -0.16, 0.43);
      const rightShin = leftShin.clone();
      rightShin.position.x = 0.12;

      // Torso (Upper Body Pivot for Breathing & Leaning)
      const torsoGroup = new THREE.Group();
      torsoGroup.position.set(0, 0.18, 0);

      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.19, 0.21, 0.52, 16),
        shirtMat
      );
      torso.position.y = 0.26;
      torso.castShadow = true;
      torsoGroup.add(torso);

      // Head Group (Pivot for Nodding & Sipping Tilt)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.58, 0.02);

      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 24, 20),
        skinMat
      );
      head.position.y = 0.14;
      head.castShadow = true;

      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(
          0.178,
          24,
          16,
          0,
          Math.PI * 2,
          0,
          Math.PI * 0.58
        ),
        hairMat
      );
      hair.position.set(0, 0.15, -0.01);
      hair.rotation.x = -0.18;

      // Eyes
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
      const eyeL = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 10, 10),
        eyeMat
      );
      eyeL.position.set(-0.055, 0.14, 0.155);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.055;

      headGroup.add(head, hair, eyeL, eyeR);
      torsoGroup.add(headGroup);

      // Right Arm Holding Tea Mug (Animated Sipping Pivot)
      const teaArmPivot = new THREE.Group();
      teaArmPivot.position.set(0.23, 0.44, 0.04);

      const upperArmR = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.05, 0.28, 12),
        shirtMat
      );
      upperArmR.position.set(0.02, -0.11, 0.08);
      upperArmR.rotation.x = -0.65;

      const forearmR = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.045, 0.26, 12),
        skinMat
      );
      forearmR.position.set(-0.04, -0.18, 0.26);
      forearmR.rotation.x = -1.25;
      forearmR.rotation.z = 0.25;

      // Ceramic Tea Cup + Hot Tea Inside
      const mugGroup = new THREE.Group();
      mugGroup.position.set(-0.08, -0.14, 0.39);

      const mugBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.046, 0.11, 18),
        new THREE.MeshStandardMaterial({
          color: options.cupColor,
          roughness: 0.25,
        })
      );
      const teaLiquid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, 0.01, 16),
        new THREE.MeshStandardMaterial({
          color: 0x92400e,
          roughness: 0.15,
        })
      );
      teaLiquid.position.y = 0.045;

      mugGroup.add(mugBody, teaLiquid);
      teaArmPivot.add(upperArmR, forearmR, mugGroup);
      torsoGroup.add(teaArmPivot);

      // Left Gesture Arm (Animated Talking Motion)
      const gestureArmPivot = new THREE.Group();
      gestureArmPivot.position.set(-0.23, 0.44, 0.02);

      const upperArmL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.05, 0.28, 12),
        shirtMat
      );
      upperArmL.position.set(-0.03, -0.12, 0.05);
      upperArmL.rotation.x = -0.4;
      upperArmL.rotation.z = -0.18;

      const forearmL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.045, 0.25, 12),
        skinMat
      );
      forearmL.position.set(-0.02, -0.22, 0.19);
      forearmL.rotation.x = -1.1;

      gestureArmPivot.add(upperArmL, forearmL);
      torsoGroup.add(gestureArmPivot);

      person.add(
        hips,
        leftThigh,
        rightThigh,
        leftShin,
        rightShin,
        torsoGroup
      );
      roomGroup.add(person);

      return { person, torsoGroup, headGroup, teaArmPivot, gestureArmPivot, mugGroup };
    };

    // Person 1 (Left on Sofa — Cyan Hoodie)
    const guestLeft = createSeatedPerson({
      shirtColor: 0x0ea5e9,
      pantsColor: 0x1e293b,
      skinColor: 0xf1c27d,
      hairColor: 0x1e1b18,
      cupColor: 0xffffff,
      xPos: -0.12,
      rotY: 0.26,
    });

    // Person 2 (Right on Sofa — Purple Sweater)
    const guestRight = createSeatedPerson({
      shirtColor: 0x9333ea,
      pantsColor: 0x0f172a,
      skinColor: 0xe0ac69,
      hairColor: 0x2c1e16,
      cupColor: 0x38bdf8,
      xPos: 1.05,
      rotY: -0.32,
    });

    // 8. Rising 3D Tea Steam Particles
    const steamCount = 36;
    const steamParticles: {
      mesh: THREE.Mesh;
      offset: number;
      speed: number;
      source: "teapot" | "left" | "right";
    }[] = [];

    const steamGeo = new THREE.SphereGeometry(0.032, 8, 8);
    for (let i = 0; i < steamCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
      });
      const puff = new THREE.Mesh(steamGeo, mat);
      roomGroup.add(puff);
      steamParticles.push({
        mesh: puff,
        offset: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.25,
        source: i % 3 === 0 ? "teapot" : i % 3 === 1 ? "left" : "right",
      });
    }

    // 9. Studio & Cozy Room Lighting
    const ambientLight = new THREE.AmbientLight(MOODS.emerald.ambient, 0.72);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(6, 10, 6);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 25;
    scene.add(dirLight);

    const lampPointLight = new THREE.PointLight(MOODS.emerald.lamp, 5.5, 9);
    lampPointLight.position.set(-2.0, 2.35, -1.9);
    roomGroup.add(lampPointLight);

    const neonPointLight = new THREE.PointLight(MOODS.emerald.neon, 3.2, 8);
    neonPointLight.position.set(0.5, 2.8, -2.2);
    roomGroup.add(neonPointLight);

    // Interactive Drag Orbit Controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let userYaw = 0;
    let userPitch = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      userYaw += dx * 0.008;
      userPitch = Math.max(-0.35, Math.min(0.45, userPitch + dy * 0.006));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Animation Loop
    let animId: number;
    let lastTime = performance.now();
    let elapsed = 0;
    const worldPos = new THREE.Vector3();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Sync Mood Colors Smoothly
      const activeMood = MOODS[moodRef.current];
      (scene.background as THREE.Color).lerp(
        new THREE.Color(activeMood.bg),
        0.08
      );
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(new THREE.Color(activeMood.bg), 0.08);
      }
      wallMat.color.lerp(new THREE.Color(activeMood.wall), 0.08);
      floorMat.color.lerp(new THREE.Color(activeMood.floor), 0.08);
      sofaMat.color.lerp(new THREE.Color(activeMood.sofa), 0.08);
      cushionMat.color.lerp(new THREE.Color(activeMood.cushion), 0.08);
      neonStripMat.color.lerp(new THREE.Color(activeMood.neon), 0.08);
      neonStripMat.emissive.lerp(new THREE.Color(activeMood.neon), 0.08);
      lampShadeMat.color.lerp(new THREE.Color(activeMood.lamp), 0.08);
      lampShadeMat.emissive.lerp(new THREE.Color(activeMood.lamp), 0.08);
      lampPointLight.color.lerp(new THREE.Color(activeMood.lamp), 0.08);
      neonPointLight.color.lerp(new THREE.Color(activeMood.neon), 0.08);
      ambientLight.color.lerp(new THREE.Color(activeMood.ambient), 0.08);

      // Camera View Transitions
      const targetCamPos =
        viewRef.current === "closeup"
          ? new THREE.Vector3(2.4, 2.55, 3.35)
          : viewRef.current === "side"
          ? new THREE.Vector3(-5.8, 4.4, 6.2)
          : new THREE.Vector3(7.4, 6.0, 7.4);

      const targetLookAt =
        viewRef.current === "closeup"
          ? new THREE.Vector3(0.45, 1.25, -0.55)
          : new THREE.Vector3(0, 1.15, 0);

      camera.position.lerp(targetCamPos, 0.06);
      camera.lookAt(targetLookAt);

      // Gentle Room Rotation (Auto-Orbit + Drag)
      if (autoRotateRef.current && !isDragging) {
        roomGroup.rotation.y =
          Math.sin(elapsed * 0.35) * 0.28 + userYaw;
      } else {
        roomGroup.rotation.y += (userYaw - roomGroup.rotation.y) * 0.1;
      }
      roomGroup.rotation.x += (userPitch - roomGroup.rotation.x) * 0.1;

      // CHARACTER 1 (LEFT) — Sipping Tea Cycle & Friendly Nodding
      const sipCycleLeft = Math.max(0, Math.sin(elapsed * 0.95));
      const sipLiftLeft = Math.pow(sipCycleLeft, 3); // Smooth periodic sip
      guestLeft.teaArmPivot.rotation.x = -sipLiftLeft * 0.62;
      guestLeft.teaArmPivot.rotation.y = -sipLiftLeft * 0.18;
      guestLeft.headGroup.rotation.x =
        sipLiftLeft * 0.16 + Math.sin(elapsed * 2.4) * 0.05;
      guestLeft.headGroup.rotation.y =
        -0.22 + Math.cos(elapsed * 1.1) * 0.08;
      guestLeft.torsoGroup.scale.y = 1 + Math.sin(elapsed * 2.1) * 0.015;
      guestLeft.gestureArmPivot.rotation.x = Math.sin(elapsed * 2.2) * 0.12;

      // CHARACTER 2 (RIGHT) — Animated Storytelling & Alternating Tea Sip
      const sipCycleRight = Math.max(0, Math.sin(elapsed * 0.95 + Math.PI));
      const sipLiftRight = Math.pow(sipCycleRight, 3);
      guestRight.teaArmPivot.rotation.x = -sipLiftRight * 0.62;
      guestRight.teaArmPivot.rotation.y = sipLiftRight * 0.18;
      guestRight.headGroup.rotation.x =
        sipLiftRight * 0.15 + Math.cos(elapsed * 2.6) * 0.06;
      guestRight.headGroup.rotation.y =
        0.28 + Math.sin(elapsed * 1.3) * 0.1;
      guestRight.torsoGroup.scale.y = 1 + Math.cos(elapsed * 2.0) * 0.015;
      guestRight.gestureArmPivot.rotation.x =
        -0.18 + Math.sin(elapsed * 3.4) * 0.22;
      guestRight.gestureArmPivot.rotation.z =
        -0.15 + Math.cos(elapsed * 2.8) * 0.12;

      // Update Rising Steam Puffs from Teapot & Both Tea Mugs
      steamParticles.forEach((p, idx) => {
        const life = ((elapsed * p.speed + p.offset) % 1);
        if (p.source === "teapot") {
          p.mesh.position.set(
            0.45 + Math.sin(elapsed * 2 + idx) * 0.04,
            0.88 + life * 0.55,
            0.6 + Math.cos(elapsed * 2 + idx) * 0.04
          );
        } else if (p.source === "left") {
          guestLeft.mugGroup.getWorldPosition(worldPos);
          roomGroup.worldToLocal(worldPos);
          p.mesh.position.set(
            worldPos.x + Math.sin(elapsed * 2.4 + idx) * 0.03,
            worldPos.y + 0.06 + life * 0.42,
            worldPos.z + Math.cos(elapsed * 2.4 + idx) * 0.03
          );
        } else {
          guestRight.mugGroup.getWorldPosition(worldPos);
          roomGroup.worldToLocal(worldPos);
          p.mesh.position.set(
            worldPos.x + Math.sin(elapsed * 2.4 + idx) * 0.03,
            worldPos.y + 0.06 + life * 0.42,
            worldPos.z + Math.cos(elapsed * 2.4 + idx) * 0.03
          );
        }

        const scale = (1 - life * 0.65) * (0.6 + life * 0.8);
        p.mesh.scale.setScalar(scale);
        (p.mesh.material as THREE.MeshBasicMaterial).opacity =
          (1 - life) * 0.42;
      });

      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    const syncSize = () => {
      if (!container) return;
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const ro = new ResizeObserver(() => syncSize());
    ro.observe(container);
    window.addEventListener("resize", syncSize);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", syncSize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="tea-lounge"
      className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full obsidian-glass border border-emerald-400/30 text-[11px] font-mono text-emerald-300 tracking-wider">
            <Coffee className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {lang === "en"
                ? "INTERACTIVE 3D CHARACTER DIORAMA • LIVE STEAM & LIGHTING"
                : "ইন্টার‍্যাক্টিভ ৩ডি ক্যারেক্টার ডায়োরামা • লাইভ চায়ের আড্ডা"}
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            {lang === "en" ? (
              <>
                Cozy{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-teal-200 bg-clip-text text-transparent">
                  3D Tea Lounge
                </span>{" "}
                &amp; Conversation
              </>
            ) : (
              <>
                সোফায় বসে{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-teal-200 bg-clip-text text-transparent">
                  চায়ের আড্ডা
                </span>{" "}
                — ৩ডি অ্যানিমেশন
              </>
            )}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {lang === "en"
              ? "Drag to orbit 360° around an isometric 3D living room where two friends relax on the sofa sipping hot steaming tea, complete with real-time mood lighting and camera presets."
              : "মাউস বা আঙুল দিয়ে ৩৬০° ঘুরিয়ে দেখুন—আধুনিক ৩ডি লিভিং রুমের সোফায় বসে দুই বন্ধু গরম চায়ের কাপে চুমুক দিচ্ছে ও গল্প করছে। নিচের বাটন থেকে আলো ও ক্যামেরা অ্যাঙ্গেল বদলান।"}
          </p>
        </div>

        {/* Camera & Orbit Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setCameraView("isometric")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border transition cursor-pointer ${
              cameraView === "isometric"
                ? "bg-emerald-400/20 border-emerald-400 text-emerald-200"
                : "obsidian-glass border-white/10 text-slate-300 hover:border-white/30"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "Isometric" : "আইসোমেট্রিক"}</span>
          </button>

          <button
            onClick={() => setCameraView("closeup")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border transition cursor-pointer ${
              cameraView === "closeup"
                ? "bg-cyan-400/20 border-cyan-400 text-cyan-200"
                : "obsidian-glass border-white/10 text-slate-300 hover:border-white/30"
            }`}
          >
            <Coffee className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "Tea Close-Up" : "চায়ের ক্লোজ-আপ"}</span>
          </button>

          <button
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border transition cursor-pointer ${
              autoRotate
                ? "bg-purple-500/20 border-purple-400 text-purple-200"
                : "obsidian-glass border-white/10 text-slate-300 hover:border-white/30"
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>{autoRotate ? "Orbit: ON" : "Orbit: OFF"}</span>
          </button>
        </div>
      </div>

      {/* Main 3D Viewport Card */}
      <div className="relative rounded-3xl overflow-hidden border border-emerald-400/25 bg-[#041a13]/90 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        {/* Top Floating Telemetry HUD */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/10 text-[11px] font-mono text-emerald-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>
              {lang === "en"
                ? "LIVE 3D SCENE • DRAG TO ROTATE"
                : "লাইভ ৩ডি সিন • ড্র্যাগ করে ঘোরান"}
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {lang === "en" ? "HOT TEA STEAM ACTIVE" : "গরম চায়ের ধোঁয়া সক্রিয়"}
            </span>
          </div>
        </div>

        {/* Three.js 3D Canvas Container */}
        <div
          ref={mountRef}
          className="w-full h-[430px] sm:h-[540px] lg:h-[600px] cursor-grab active:cursor-grabbing"
        />

        {/* Bottom Mood Lighting Switcher Bar */}
        <div className="p-4 sm:px-6 bg-[#030b14]/90 backdrop-blur-xl border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {lang === "en"
                ? "ROOM AMBIENCE & LIGHTING:"
                : "রুমের আলো ও আবহ পরিবর্তন:"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(MOODS) as MoodKey[]).map((key) => {
              const active = mood === key;
              return (
                <button
                  key={key}
                  onClick={() => setMood(key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
                      : "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>
                    {lang === "en" ? MOODS[key].nameEn : MOODS[key].nameBn}
                  </span>
                </button>
              );
            })}

            <button
              onClick={() => {
                setCameraView("isometric");
                setAutoRotate(true);
              }}
              title="Reset View"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}