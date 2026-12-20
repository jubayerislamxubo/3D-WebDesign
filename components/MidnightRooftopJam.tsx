"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Camera,
  Clock,
  Eye,
  Guitar,
  Moon,
  Music,
  Plane,
  Sunrise,
  Volume2,
  VolumeX,
} from "lucide-react";

interface MidnightRooftopJamProps {
  lang: "en" | "bn";
}

// =========================================================================
// PROCEDURAL TEXTURES (3:00 AM SLEEPING CITY WINDOWS & CONCRETE)
// =========================================================================
function createNightBuildingTexture(seed: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const baseShade = 11 + (seed % 9);
  ctx.fillStyle = `rgb(${baseShade}, ${baseShade + 3}, ${baseShade + 11})`;
  ctx.fillRect(0, 0, 256, 512);

  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  for (let y = 0; y < 512; y += 32) {
    ctx.fillRect(0, y, 256, 3);
  }

  const cols = 6;
  const rows = 15;
  const padX = 12;
  const padY = 10;
  const winW = (256 - padX * (cols + 1)) / cols;
  const winH = (512 - padY * (rows + 1)) / rows;

  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let r = 0; r < rows; r++) {
    // At 3:00 AM, most entire floors are completely dark/asleep
    const floorAwakeChance = rand() > 0.62 ? 0.22 : 0.02;
    for (let c = 0; c < cols; c++) {
      const wx = padX + c * (winW + padX);
      const wy = padY + r * (winH + padY);
      const roll = rand();

      if (roll < floorAwakeChance) {
        const isWarm = rand() > 0.35;
        ctx.fillStyle = isWarm
          ? "rgba(253, 224, 71, 0.9)"
          : "rgba(125, 211, 252, 0.75)";
      } else {
        ctx.fillStyle = "rgba(4, 7, 15, 0.96)";
      }
      ctx.fillRect(wx, wy, winW, winH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 2800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(15, 23, 42, 0.38)" : "rgba(71, 85, 105, 0.24)";
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

// =========================================================================
// SMOOTH ANATOMICAL HUMAN CHARACTER BUILDER
// =========================================================================
interface RealisticFriendRig {
  root: THREE.Group;
  pelvis: THREE.Group;
  spine: THREE.Group;
  chest: THREE.Group;
  headGroup: THREE.Group;
  leftShoulder: THREE.Group;
  leftElbow: THREE.Group;
  rightShoulder: THREE.Group;
  rightElbow: THREE.Group;
  rightWrist: THREE.Group;
  leftHip: THREE.Group;
  leftKnee: THREE.Group;
  rightHip: THREE.Group;
  rightKnee: THREE.Group;
}

function createRealisticYoungMan(options: {
  skinColor: string;
  shirtColor: string;
  pantsColor: string;
  shoeColor: string;
  hairColor: string;
  hasBeard?: boolean;
  hasHoodieStrings?: boolean;
}): RealisticFriendRig {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: options.skinColor,
    roughness: 0.54,
    metalness: 0.03,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: options.shirtColor,
    roughness: 0.8,
    metalness: 0.04,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: options.pantsColor,
    roughness: 0.88,
    metalness: 0.05,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: options.shoeColor,
    roughness: 0.65,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: options.hairColor,
    roughness: 0.85,
  });
  const darkEyeMat = new THREE.MeshStandardMaterial({
    color: "#090d16",
    roughness: 0.2,
  });
  const scleraMat = new THREE.MeshStandardMaterial({
    color: "#f8fafc",
    roughness: 0.3,
  });

  // Pelvis
  const pelvis = new THREE.Group();
  root.add(pelvis);

  const hipMesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.145, 0.1, 10, 18),
    pantsMat
  );
  hipMesh.rotation.z = Math.PI / 2;
  hipMesh.scale.set(0.85, 1, 0.82);
  hipMesh.castShadow = true;
  pelvis.add(hipMesh);

  // Lower Spine
  const spine = new THREE.Group();
  spine.position.y = 0.07;
  pelvis.add(spine);

  const abdomen = new THREE.Mesh(
    new THREE.CylinderGeometry(0.155, 0.145, 0.22, 20),
    shirtMat
  );
  abdomen.scale.set(1.08, 1, 0.76);
  abdomen.position.y = 0.11;
  abdomen.castShadow = true;
  spine.add(abdomen);

  // Smooth Rounded Chest & Shoulders (Capsule for organic shoulder slope)
  const chest = new THREE.Group();
  chest.position.y = 0.22;
  spine.add(chest);

  const ribcage = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.175, 0.18, 12, 22),
    shirtMat
  );
  ribcage.scale.set(1.16, 1, 0.76);
  ribcage.position.y = 0.15;
  ribcage.castShadow = true;
  chest.add(ribcage);

  if (options.hasHoodieStrings) {
    [-0.032, 0.032].forEach((sx) => {
      const str = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0038, 0.0038, 0.14, 6),
        new THREE.MeshStandardMaterial({ color: "#e2e8f0" })
      );
      str.position.set(sx, 0.21, 0.132);
      str.rotation.x = -0.08;
      chest.add(str);
    });
  }

  // Neck & Detailed Face
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.3, 0.01);
  chest.add(headGroup);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.066, 0.11, 16),
    skinMat
  );
  neck.position.y = 0.045;
  neck.castShadow = true;
  headGroup.add(neck);

  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(0.112, 24, 24),
    skinMat
  );
  cranium.scale.set(0.88, 1.08, 0.96);
  cranium.position.set(0, 0.185, 0.005);
  cranium.castShadow = true;
  headGroup.add(cranium);

  const jaw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.052, 0.085, 16),
    skinMat
  );
  jaw.scale.set(0.92, 1, 0.95);
  jaw.position.set(0, 0.12, 0.022);
  headGroup.add(jaw);

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.015, 0.045, 8),
    skinMat
  );
  nose.position.set(0, 0.175, 0.112);
  nose.rotation.x = -0.25;
  headGroup.add(nose);

  [-0.035, 0.035].forEach((ex) => {
    const eyeWhite = new THREE.Mesh(
      new THREE.SphereGeometry(0.013, 10, 10),
      scleraMat
    );
    eyeWhite.scale.set(1.2, 0.75, 0.6);
    eyeWhite.position.set(ex, 0.194, 0.099);

    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.0075, 8, 8),
      darkEyeMat
    );
    pupil.position.set(ex, 0.194, 0.106);

    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.0055, 0.008),
      hairMat
    );
    brow.position.set(ex, 0.21, 0.102);
    brow.rotation.z = ex < 0 ? 0.08 : -0.08;

    headGroup.add(eyeWhite, pupil, brow);
  });

  const lips = new THREE.Mesh(
    new THREE.BoxGeometry(0.034, 0.009, 0.011),
    new THREE.MeshStandardMaterial({ color: "#9f5848", roughness: 0.6 })
  );
  lips.position.set(0, 0.138, 0.101);
  headGroup.add(lips);

  [-0.095, 0.095].forEach((earX) => {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 10, 10),
      skinMat
    );
    ear.scale.set(0.45, 1.1, 0.7);
    ear.position.set(earX, 0.18, 0.0);
    headGroup.add(ear);
  });

  const mainHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.118, 22, 22, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  mainHair.scale.set(0.91, 1.08, 0.99);
  mainHair.position.set(0, 0.195, -0.006);
  mainHair.rotation.x = -0.22;
  headGroup.add(mainHair);

  const frontHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 14, 14),
    hairMat
  );
  frontHair.scale.set(1.4, 0.55, 0.8);
  frontHair.position.set(0.01, 0.28, 0.062);
  frontHair.rotation.x = 0.35;
  headGroup.add(frontHair);

  if (options.hasBeard) {
    const beard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.055, 0.072, 16, 1, false, -1.2, 2.4),
      hairMat
    );
    beard.position.set(0, 0.12, 0.024);
    headGroup.add(beard);
  }

  // Smooth Articulated Arms
  const buildArm = (isLeft: boolean) => {
    const side = isLeft ? -1 : 1;
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.21, 0.23, 0);
    chest.add(shoulder);

    const upperArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.046, 0.21, 10, 14),
      shirtMat
    );
    upperArm.position.y = -0.12;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.y = -0.24;
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.036, 0.19, 10, 14),
      skinMat
    );
    forearm.position.y = -0.11;
    forearm.castShadow = true;
    elbow.add(forearm);

    const wrist = new THREE.Group();
    wrist.position.y = -0.22;
    elbow.add(wrist);

    const palm = new THREE.Mesh(
      new THREE.BoxGeometry(0.026, 0.07, 0.058),
      skinMat
    );
    palm.position.y = -0.032;
    wrist.add(palm);

    for (let f = 0; f < 4; f++) {
      const finger = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0055, 0.0045, 0.042, 6),
        skinMat
      );
      finger.position.set(0.005, -0.076, -0.02 + f * 0.013);
      finger.rotation.z = 0.25;
      wrist.add(finger);
    }

    return { shoulder, elbow, wrist };
  };

  const leftArm = buildArm(true);
  const rightArm = buildArm(false);

  // Smooth Articulated Legs
  const buildLeg = (isLeft: boolean) => {
    const side = isLeft ? -1 : 1;
    const hip = new THREE.Group();
    hip.position.set(side * 0.09, -0.05, 0);
    pelvis.add(hip);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.074, 0.3, 10, 14),
      pantsMat
    );
    thigh.position.y = -0.19;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.38;
    hip.add(knee);

    const shin = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.056, 0.31, 10, 14),
      pantsMat
    );
    shin.position.y = -0.19;
    shin.castShadow = true;
    knee.add(shin);

    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -0.39, 0.03);
    knee.add(shoeGroup);

    const shoeBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.092, 0.062, 0.2),
      shoeMat
    );
    shoeBody.position.y = 0.02;
    shoeBody.castShadow = true;

    const whiteSole = new THREE.Mesh(
      new THREE.BoxGeometry(0.098, 0.018, 0.21),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.5 })
    );
    whiteSole.position.y = -0.014;

    shoeGroup.add(shoeBody, whiteSole);

    return { hip, knee };
  };

  const leftLeg = buildLeg(true);
  const rightLeg = buildLeg(false);

  return {
    root,
    pelvis,
    spine,
    chest,
    headGroup,
    leftShoulder: leftArm.shoulder,
    leftElbow: leftArm.elbow,
    rightShoulder: rightArm.shoulder,
    rightElbow: rightArm.elbow,
    rightWrist: rightArm.wrist,
    leftHip: leftLeg.hip,
    leftKnee: leftLeg.knee,
    rightHip: rightLeg.hip,
    rightKnee: rightLeg.knee,
  };
}

export default function MidnightRooftopJam({
  lang,
}: MidnightRooftopJamProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [timeMode, setTimeMode] = useState<"3am" | "predawn">("3am");
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<
    "drone-orbit" | "drone-top" | "guitar-closeup"
  >("drone-orbit");

  const timeModeRef = useRef<"3am" | "predawn">("3am");
  const cameraModeRef = useRef<"drone-orbit" | "drone-top" | "guitar-closeup">(
    "drone-orbit"
  );
  const userDraggingRef = useRef<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const guitarTimerRef = useRef<number | null>(null);

  useEffect(() => {
    timeModeRef.current = timeMode;
  }, [timeMode]);

  const handleCameraModeChange = (
    mode: "drone-orbit" | "drone-top" | "guitar-closeup"
  ) => {
    setCameraMode(mode);
    cameraModeRef.current = mode;
    userDraggingRef.current = false;
  };

  // =========================================================================
  // PROCEDURAL 3:00 AM ACOUSTIC GUITAR FINGERSTYLE + NIGHT WIND SYNTHESIZER
  // =========================================================================
  const toggleGuitarAudio = () => {
    if (audioPlaying) {
      if (guitarTimerRef.current) {
        window.clearInterval(guitarTimerRef.current);
        guitarTimerRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setAudioPlaying(false);
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.value = 260;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.025;

    whiteNoise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(ctx.destination);
    whiteNoise.start();

    const chords = [
      [164.81, 246.94, 329.63, 392.0, 493.88, 392.0],
      [130.81, 196.0, 261.63, 329.63, 392.0, 329.63],
      [196.0, 246.94, 293.66, 392.0, 493.88, 392.0],
      [146.83, 220.0, 293.66, 369.99, 440.0, 369.99],
    ];
    let chordIdx = 0;
    let noteIdx = 0;

    const pluckString = () => {
      if (!audioCtxRef.current) return;
      const now = ctx.currentTime;
      const freq = chords[chordIdx][noteIdx];
      noteIdx++;
      if (noteIdx >= chords[chordIdx].length) {
        noteIdx = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(380, now + 1.4);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.6);

      osc.connect(filter);
      harmonic.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.65);
      harmonic.stop(now + 1.65);
    };

    pluckString();
    guitarTimerRef.current = window.setInterval(pluckString, 420);
    setAudioPlaying(true);
  };

  useEffect(() => {
    return () => {
      if (guitarTimerRef.current) window.clearInterval(guitarTimerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // =========================================================================
  // THREE.JS CINEMATIC DRONE VIEW OF 3:00 AM ROOFTOP JAM & SLEEPING SKYLINE
  // =========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#030712");
    scene.fog = new THREE.FogExp2("#050b1a", 0.013);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    // Elevated Cinematic Drone Angle looking down at the 3 friends + surrounding city
    camera.position.set(3.8, 3.3, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.08;
    controls.minDistance = 2.0;
    controls.maxDistance = 25;
    controls.target.set(0.1, 0.85, 0.1);

    const onStartInteract = () => {
      userDraggingRef.current = true;
    };
    controls.addEventListener("start", onStartInteract);

    // -----------------------------------------------------------------------
    // CINEMATIC LIGHTING
    // -----------------------------------------------------------------------
    const hemiLight = new THREE.HemisphereLight("#7dd3fc", "#1e293b", 0.7);
    scene.add(hemiLight);

    const moonLight = new THREE.DirectionalLight("#bae6fd", 1.8);
    moonLight.position.set(-12, 20, -14);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.width = 2048;
    moonLight.shadow.mapSize.height = 2048;
    moonLight.shadow.bias = -0.0004;
    scene.add(moonLight);

    // Warm golden-amber lantern light illuminating all 3 faces & the guitar clearly
    const jamLanternLight = new THREE.PointLight("#fdba74", 4.5, 11);
    jamLanternLight.position.set(0.25, 1.45, 0.55);
    jamLanternLight.castShadow = true;
    scene.add(jamLanternLight);

    const frontFillLight = new THREE.DirectionalLight("#fef3c7", 0.85);
    frontFillLight.position.set(5, 8, 9);
    scene.add(frontFillLight);

    // Full Moon & Stars
    const moonOrb = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#e0f2fe" })
    );
    moonOrb.position.set(-34, 26, -42);
    scene.add(moonOrb);

    const starGeo = new THREE.BufferGeometry();
    const starVerts = new Float32Array(650 * 3);
    for (let i = 0; i < 650; i++) {
      starVerts[i * 3] = (Math.random() - 0.5) * 160;
      starVerts[i * 3 + 1] = 10 + Math.random() * 65;
      starVerts[i * 3 + 2] = (Math.random() - 0.5) * 160;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starVerts, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: "#f8fafc",
          size: 0.22,
          transparent: true,
          opacity: 0.85,
        })
      )
    );

    // -----------------------------------------------------------------------
    // ROOFTOP TERRACE
    // -----------------------------------------------------------------------
    const concreteTex = createConcreteTexture();
    const roofMat = new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.88,
      metalness: 0.08,
    });

    const mainBuilding = new THREE.Mesh(
      new THREE.BoxGeometry(8.4, 18, 8.4),
      new THREE.MeshStandardMaterial({
        map: createNightBuildingTexture(1),
        roughness: 0.85,
      })
    );
    mainBuilding.position.y = -9.0;
    mainBuilding.receiveShadow = true;
    scene.add(mainBuilding);

    const roofFloor = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 0.28, 8.6),
      roofMat
    );
    roofFloor.position.y = 0;
    roofFloor.receiveShadow = true;
    scene.add(roofFloor);

    const parapetMat = new THREE.MeshStandardMaterial({
      color: "#334155",
      roughness: 0.85,
    });
    const wallConfigs = [
      { pos: [0, 0.52, -4.15], size: [8.6, 0.85, 0.24] },
      { pos: [0, 0.52, 4.15], size: [8.6, 0.85, 0.24] },
      { pos: [-4.15, 0.52, 0], size: [0.24, 0.85, 8.1] },
      { pos: [4.15, 0.52, 0], size: [0.24, 0.85, 8.1] },
    ];
    wallConfigs.forEach((w) => {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(w.size[0], w.size[1], w.size[2]),
        parapetMat
      );
      wall.position.set(w.pos[0], w.pos[1], w.pos[2]);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
    });

    const stairRoom = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.2, 2.1),
      parapetMat
    );
    stairRoom.position.set(-2.7, 1.15, -2.7);
    stairRoom.castShadow = true;
    stairRoom.receiveShadow = true;
    scene.add(stairRoom);

    const waterTank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 1.25, 16),
      new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.5 })
    );
    waterTank.position.set(-2.7, 2.85, -2.7);
    waterTank.castShadow = true;
    scene.add(waterTank);

    // Warm Hanging Fairy Lights String
    const bulbMat = new THREE.MeshBasicMaterial({ color: "#fde047" });
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const bx = THREE.MathUtils.lerp(-2.2, 3.8, t);
      const bz = THREE.MathUtils.lerp(-2.2, 3.4, t);
      const sag = Math.sin(t * Math.PI) * 0.45;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 8, 8),
        bulbMat
      );
      bulb.position.set(bx, 2.65 - sag, bz);
      scene.add(bulb);
    }

    // Center Woven Rug & Glowing Lantern
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.85, 1.85, 0.025, 32),
      new THREE.MeshStandardMaterial({ color: "#7c2d12", roughness: 0.95 })
    );
    rug.position.set(0.1, 0.15, 0.15);
    rug.receiveShadow = true;
    scene.add(rug);

    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.11, 0.24, 14),
      new THREE.MeshStandardMaterial({
        color: "#fed7aa",
        emissive: "#f97316",
        emissiveIntensity: 2.2,
      })
    );
    lantern.position.set(0.18, 0.28, 0.62);
    scene.add(lantern);

    // -----------------------------------------------------------------------
    // OPEN SEMI-CIRCLE ARRANGEMENT OF THE 3 FRIENDS (UNOBSTRUCTED VIEW!)
    // -----------------------------------------------------------------------

    // 1. CENTER-FRONT: GUITARIST (Completely unobstructed, facing forward-right!)
    const guitarist = createRealisticYoungMan({
      skinColor: "#d99b72",
      shirtColor: "#0369a1", // Blue hoodie
      pantsColor: "#1e293b",
      shoeColor: "#111827",
      hairColor: "#0f172a",
      hasBeard: true,
      hasHoodieStrings: true,
    });
    guitarist.root.position.set(0.05, 0.56, -0.15);
    guitarist.root.rotation.y = 0.28;
    scene.add(guitarist.root);

    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.42, 0.46),
      new THREE.MeshStandardMaterial({ color: "#78350f", roughness: 0.85 })
    );
    crate.position.set(0.05, 0.36, -0.15);
    crate.rotation.y = 0.28;
    crate.castShadow = true;
    crate.receiveShadow = true;
    scene.add(crate);

    guitarist.leftHip.rotation.x = -1.48;
    guitarist.leftHip.rotation.z = -0.14;
    guitarist.leftKnee.rotation.x = 1.48;

    guitarist.rightHip.rotation.x = -1.48;
    guitarist.rightHip.rotation.z = 0.14;
    guitarist.rightKnee.rotation.x = 1.48;

    guitarist.leftShoulder.rotation.set(-0.62, 0.25, -0.35);
    guitarist.leftElbow.rotation.set(-1.15, 0.2, 0);

    guitarist.rightShoulder.rotation.set(-0.35, -0.2, 0.32);
    guitarist.rightElbow.rotation.set(-1.25, -0.25, 0);

    // Acoustic Guitar with 6 Metallic Strings
    const guitarGroup = new THREE.Group();
    guitarGroup.position.set(0.04, 0.12, 0.21);
    guitarGroup.rotation.set(0.06, 0.15, -0.24);
    guitarist.chest.add(guitarGroup);

    const spruceMat = new THREE.MeshStandardMaterial({
      color: "#c26d2d",
      roughness: 0.32,
      metalness: 0.08,
    });
    const mahoganyMat = new THREE.MeshStandardMaterial({
      color: "#5c2611",
      roughness: 0.45,
    });

    const lowerBout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.185, 0.185, 0.09, 24),
      spruceMat
    );
    lowerBout.rotation.x = Math.PI / 2;
    lowerBout.position.x = -0.11;
    lowerBout.castShadow = true;

    const upperBout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.09, 24),
      spruceMat
    );
    upperBout.rotation.x = Math.PI / 2;
    upperBout.position.x = 0.1;
    upperBout.castShadow = true;

    const soundHole = new THREE.Mesh(
      new THREE.CircleGeometry(0.055, 20),
      new THREE.MeshBasicMaterial({ color: "#140d08" })
    );
    soundHole.position.set(0.02, 0, 0.047);

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.11, 0.015),
      mahoganyMat
    );
    bridge.position.set(-0.15, 0, 0.048);

    const neck = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.045, 0.024),
      mahoganyMat
    );
    neck.position.set(0.38, 0, 0.02);

    const headstock = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.058, 0.02),
      mahoganyMat
    );
    headstock.position.set(0.66, 0.005, 0.012);
    headstock.rotation.y = 0.18;

    guitarGroup.add(lowerBout, upperBout, soundHole, bridge, neck, headstock);

    const stringMat = new THREE.MeshBasicMaterial({ color: "#f1f5f9" });
    for (let s = 0; s < 6; s++) {
      const str = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0014, 0.0014, 0.76, 4),
        stringMat
      );
      str.rotation.z = Math.PI / 2;
      str.position.set(0.23, -0.016 + s * 0.0064, 0.052);
      guitarGroup.add(str);
    }

    // 2. RIGHT SIDE: SEATED FRIEND SINGING (Positioned to the right so front is wide open)
    const singer = createRealisticYoungMan({
      skinColor: "#cfa07e",
      shirtColor: "#be123c", // Crimson sweatshirt
      pantsColor: "#0f172a",
      shoeColor: "#334155",
      hairColor: "#1c1917",
      hasBeard: false,
    });
    singer.root.position.set(1.18, 0.24, 0.25);
    singer.root.rotation.y = -1.05;
    scene.add(singer.root);

    singer.leftHip.rotation.set(-1.35, 0.55, -0.65);
    singer.leftKnee.rotation.set(2.15, 0, 0);
    singer.rightHip.rotation.set(-1.35, -0.55, 0.65);
    singer.rightKnee.rotation.set(2.15, 0, 0);

    singer.leftShoulder.rotation.set(-0.45, 0, -0.25);
    singer.leftElbow.rotation.set(-0.55, 0, 0);
    singer.rightShoulder.rotation.set(-0.45, 0, 0.25);
    singer.rightElbow.rotation.set(-0.55, 0, 0);

    // 3. LEFT SIDE: STANDING FRIEND (Moved to the left side so he NEVER blocks the guitarist!)
    const listener = createRealisticYoungMan({
      skinColor: "#d69e78",
      shirtColor: "#047857", // Emerald jacket
      pantsColor: "#1e293b",
      shoeColor: "#e2e8f0",
      hairColor: "#090d16",
      hasBeard: true,
    });
    listener.root.position.set(-1.15, 0.94, 0.22);
    listener.root.rotation.y = 1.15; // Facing inward toward guitarist & singer
    scene.add(listener.root);

    listener.leftHip.rotation.set(-0.06, 0, -0.05);
    listener.leftKnee.rotation.set(0.1, 0, 0);
    listener.rightHip.rotation.set(0.05, 0, 0.05);

    listener.leftShoulder.rotation.set(-0.22, 0.15, -0.18);
    listener.leftElbow.rotation.set(-0.75, 0.35, 0);
    listener.rightShoulder.rotation.set(-0.22, -0.15, 0.18);
    listener.rightElbow.rotation.set(-0.75, -0.35, 0);

    // -----------------------------------------------------------------------
    // MINI CAMERA DRONE HOVERING IN THE NIGHT SKY (VISUAL PROP)
    // -----------------------------------------------------------------------
    const droneProp = new THREE.Group();
    const droneBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.06, 0.16),
      new THREE.MeshStandardMaterial({ color: "#334155", metalness: 0.7 })
    );
    const droneLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#ef4444" })
    );
    droneLed.position.set(0, -0.03, 0.08);
    droneProp.add(droneBody, droneLed);
    scene.add(droneProp);

    // -----------------------------------------------------------------------
    // SURROUNDING CITY BUILDINGS (SOME LIT, MANY DARK AT 3:00 AM)
    // -----------------------------------------------------------------------
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);

    const buildingPositions = [
      [-13, -12, 5.5, 22, 5.5],
      [-5, -15, 6.2, 26, 5.8],
      [4, -14, 5.8, 19, 5.5],
      [13, -11, 6.0, 28, 6.0],
      [15, -2, 5.4, 21, 5.8],
      [14, 8, 6.2, 25, 5.5],
      [6, 15, 5.5, 17, 5.2],
      [-4, 15, 6.0, 23, 5.8],
      [-13, 11, 5.6, 20, 5.4],
      [-15, 0, 6.2, 27, 6.0],
      [-24, -20, 7.0, 34, 7.0],
      [-10, -26, 7.5, 38, 7.0],
      [8, -25, 7.2, 31, 6.8],
      [23, -19, 6.8, 36, 7.2],
      [25, 4, 7.4, 29, 7.0],
      [21, 20, 6.8, 33, 6.8],
      [-2, 26, 7.2, 27, 7.0],
      [-21, 21, 7.0, 35, 6.8],
      [-26, -4, 6.8, 30, 7.2],
    ];

    buildingPositions.forEach((b, idx) => {
      const [bx, bz, bw, bh, bd] = b;
      const tex = createNightBuildingTexture(idx + 5);
      const bMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color("#ffffff"),
        emissiveIntensity: 0.95,
        roughness: 0.82,
      });

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bMat);
      const topY = -6 + (bh - 18) * 0.72;
      mesh.position.set(bx, topY - bh / 2, bz);
      cityGroup.add(mesh);

      if (bh >= 30) {
        const beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 8, 8),
          new THREE.MeshBasicMaterial({ color: "#ef4444" })
        );
        beacon.position.set(bx, topY + 0.25, bz);
        cityGroup.add(beacon);
      }
    });

    // -----------------------------------------------------------------------
    // FLOATING ACOUSTIC GUITAR MELODY NOTES
    // -----------------------------------------------------------------------
    const notes: { group: THREE.Group; progress: number; offset: number }[] =
      [];
    const amberNoteMat = new THREE.MeshBasicMaterial({ color: "#fbbf24" });
    const cyanNoteMat = new THREE.MeshBasicMaterial({ color: "#38bdf8" });

    for (let i = 0; i < 12; i++) {
      const nGroup = new THREE.Group();
      const mat = i % 2 === 0 ? amberNoteMat : cyanNoteMat;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), mat);
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.21, 6),
        mat
      );
      stem.position.set(0.045, 0.1, 0);
      nGroup.add(head, stem);
      scene.add(nGroup);

      notes.push({
        group: nGroup,
        progress: i / 12,
        offset: (i % 4) * 0.6,
      });
    }

    // -----------------------------------------------------------------------
    // 60 FPS CINEMATIC DRONE FLIGHT & CHARACTER ANIMATION LOOP
    // -----------------------------------------------------------------------
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const is3AM = timeModeRef.current === "3am";
      const mode = cameraModeRef.current;

      const targetBg = new THREE.Color(is3AM ? "#030712" : "#172554");
      const targetFog = new THREE.Color(is3AM ? "#050b1a" : "#1e3a8a");
      scene.background = (scene.background as THREE.Color).lerp(targetBg, 0.05);
      (scene.fog as THREE.FogExp2).color.lerp(targetFog, 0.05);

      moonLight.intensity = THREE.MathUtils.lerp(
        moonLight.intensity,
        is3AM ? 1.8 : 2.35,
        0.05
      );
      jamLanternLight.intensity = 4.3 + Math.sin(elapsed * 5) * 0.22;

      // 1. Guitarist Natural Groove & Right-Hand Strumming
      guitarist.spine.rotation.z = Math.sin(elapsed * 1.9) * 0.045;
      guitarist.chest.rotation.x = 0.06 + Math.cos(elapsed * 1.5) * 0.03;
      guitarist.headGroup.rotation.x = 0.14 + Math.sin(elapsed * 2.2) * 0.05;
      guitarist.headGroup.rotation.y = 0.08 + Math.cos(elapsed * 1.3) * 0.06;
      guitarist.rightElbow.rotation.x = -1.25 + Math.sin(elapsed * 8.0) * 0.18;
      guitarist.rightWrist.rotation.z = Math.sin(elapsed * 8.0) * 0.28;

      // 2. Seated Singer Singing & Looking at Guitarist
      singer.spine.rotation.x = 0.14 + Math.sin(elapsed * 2.1 + 0.6) * 0.045;
      singer.headGroup.rotation.y = -0.15 + Math.sin(elapsed * 1.4) * 0.08;
      singer.headGroup.rotation.x = -0.05 + Math.cos(elapsed * 2.4) * 0.04;

      // 3. Standing Friend on the Left Enjoying the Music & City View
      listener.chest.rotation.z = Math.cos(elapsed * 1.6) * 0.035;
      listener.headGroup.rotation.y = -0.12 + Math.sin(elapsed * 0.9) * 0.18;
      listener.headGroup.rotation.x = 0.08 + Math.cos(elapsed * 1.8) * 0.035;

      // 4. Floating Acoustic Melody Notes
      const origin = new THREE.Vector3(0.12, 0.95, 0.05);
      notes.forEach((n) => {
        n.progress += 0.0024;
        if (n.progress > 1) n.progress = 0;
        const p = n.progress;
        n.group.position.set(
          origin.x + Math.sin(p * 6 + n.offset) * 1.2,
          origin.y + p * 2.8,
          origin.z + Math.cos(p * 5 + n.offset) * 1.2
        );
        n.group.rotation.y = elapsed * 2 + n.offset;
        const s = Math.sin(p * Math.PI);
        n.group.scale.setScalar(0.45 + s * 0.6);
      });

      // 5. Hovering Drone Prop in background sky
      droneProp.position.set(
        Math.cos(elapsed * 0.45) * 5.2,
        4.4 + Math.sin(elapsed * 1.6) * 0.25,
        Math.sin(elapsed * 0.45) * 5.2
      );
      droneProp.lookAt(0, 1.0, 0);

      // 6. Cinematic Drone Camera Flight Paths (unless user manually drags)
      if (!userDraggingRef.current) {
        if (mode === "drone-orbit") {
          // Smooth elevated drone sweep across the open front & sides so guitar is ALWAYS visible
          const angle = Math.sin(elapsed * 0.28) * 0.95 + 0.25;
          const radius = 4.6;
          const droneHeight = 2.85 + Math.sin(elapsed * 0.4) * 0.35;
          const targetCam = new THREE.Vector3(
            Math.sin(angle) * radius,
            droneHeight,
            Math.cos(angle) * radius
          );
          camera.position.lerp(targetCam, 0.04);
          controls.target.lerp(new THREE.Vector3(0.05, 0.88, 0.05), 0.05);
        } else if (mode === "drone-top") {
          // High Aerial Bird's-Eye Drone Shot showing rooftop jam + surrounding sleeping city
          const angle = elapsed * 0.16;
          const targetCam = new THREE.Vector3(
            Math.sin(angle) * 7.8,
            6.8,
            Math.cos(angle) * 7.8
          );
          camera.position.lerp(targetCam, 0.04);
          controls.target.lerp(new THREE.Vector3(0, 0.8, 0), 0.05);
        } else if (mode === "guitar-closeup") {
          // Intimate Close-Up on the Guitarist's hands, 6 strings & 3 friends' faces
          const targetCam = new THREE.Vector3(1.15, 1.55, 2.35);
          camera.position.lerp(targetCam, 0.05);
          controls.target.lerp(new THREE.Vector3(0.05, 0.92, -0.05), 0.05);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 1100;
      const newH = container.clientHeight || 580;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      controls.removeEventListener("start", onStartInteract);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="midnight-rooftop"
      style={{
        padding: "64px 20px",
        maxWidth: "1280px",
        margin: "0 auto",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 font-mono text-[11px] mb-3">
            <Guitar className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "3:00 AM URBAN NOCTURNE • CINEMATIC DRONE VIEW"
                : "রাত ৩:০০টা • ছাদের আড্ডা ও সিনেম্যাটিক ড্রোন ক্যামেরা ভিউ"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {lang === "en"
              ? "3:00 AM Chords Above a Sleeping City"
              : "ঘুমন্ত শহরের ছাদে রাত ৩:০০টার গিটার সুর"}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          {lang === "en"
            ? "Watch from a cinematic drone perspective as three friends jam on an acoustic guitar above a sleeping city at 3:00 AM—or drag 360° freely."
            : "ড্রোন ক্যামেরার চোখে দেখুন রাত ৩টায় ঘুমন্ত শহরের ছাদে ৩ বন্ধু মিলে গিটার বাজাচ্ছে—অথবা মাউস দিয়ে ৩৬০° ঘুরিয়ে দেখুন।"}
        </p>
      </div>

      {/* Main 3D Viewport Card */}
      <div
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          backgroundColor: "#030712",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.9)",
        }}
      >
        {/* Top Floating Status HUD */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            right: "16px",
            zIndex: 10,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            pointerEvents: "none",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-amber-400/30 font-mono text-[11px] text-amber-300">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {timeMode === "3am"
                ? lang === "en"
                  ? "03:00 AM • DRONE CAM ACTIVE"
                  : "রাত ০৩:০০টা • ড্রোন ক্যামেরা সক্রিয়"
                : lang === "en"
                ? "04:45 AM • FIRST PRE-DAWN HORIZON"
                : "ভোর ০৪:৪৫টা • ভোরের হালকা নীল আভা"}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-cyan-400/30 font-mono text-[11px] text-cyan-300">
            <Music className="w-3.5 h-3.5" />
            <span>
              {audioPlaying
                ? lang === "en"
                  ? "ACOUSTIC GUITAR ARPEGGIO PLAYING"
                  : "অ্যাকোস্টিক গিটার বাজছে..."
                : lang === "en"
                ? "DRAG 360° • SCROLL TO ZOOM"
                : "মাউস দিয়ে ৩৬০° ঘোরান"}
            </span>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div
          ref={mountRef}
          style={{
            width: "100%",
            height: "580px",
            minHeight: "580px",
            cursor: "grab",
            display: "block",
          }}
        />

        {/* Bottom Interactive Control Dock */}
        <div
          style={{
            backgroundColor: "rgba(3, 7, 18, 0.96)",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            padding: "16px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          {/* Audio Button */}
          <button
            onClick={toggleGuitarAudio}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs font-bold border transition cursor-pointer ${
              audioPlaying
                ? "bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.5)]"
                : "bg-amber-400/15 text-amber-300 border-amber-400/40 hover:bg-amber-400/25"
            }`}
          >
            {audioPlaying ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                <span>
                  {lang === "en" ? "MUTE GUITAR" : "গিটার বন্ধ করুন"}
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>
                  {lang === "en" ? "PLAY 3:00 AM GUITAR" : "গিটার শুনুন"}
                </span>
              </>
            )}
          </button>

          {/* Drone Camera Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCameraModeChange("drone-orbit")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                cameraMode === "drone-orbit"
                  ? "bg-emerald-400 text-slate-950 border-emerald-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Plane className="w-3.5 h-3.5" />
              <span>
                {lang === "en" ? "DRONE SWEEP" : "ড্রোন অরবিট ভিউ"}
              </span>
            </button>

            <button
              onClick={() => handleCameraModeChange("drone-top")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                cameraMode === "drone-top"
                  ? "bg-cyan-400 text-slate-950 border-cyan-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {lang === "en" ? "AERIAL SKYLINE DRONE" : "উপর থেকে ড্রোন ভিউ"}
              </span>
            </button>

            <button
              onClick={() => handleCameraModeChange("guitar-closeup")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                cameraMode === "guitar-closeup"
                  ? "bg-cyan-400 text-slate-950 border-cyan-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>
                {lang === "en" ? "GUITAR CLOSE-UP" : "কাছ থেকে গিটার"}
              </span>
            </button>
          </div>

          {/* Time of Night Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTimeMode("3am")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                timeMode === "3am"
                  ? "bg-indigo-400 text-slate-950 border-indigo-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "3:00 AM" : "রাত ৩:০০"}</span>
            </button>

            <button
              onClick={() => setTimeMode("predawn")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                timeMode === "predawn"
                  ? "bg-sky-400 text-slate-950 border-sky-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Sunrise className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "4:45 AM" : "ভোর ৪:৪৫"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}