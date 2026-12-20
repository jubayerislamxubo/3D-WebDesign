"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Feather,
  Moon,
  Music,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";

interface SereneFluteSanctuaryProps {
  lang: "en" | "bn";
}

// =========================================================================
// PROCEDURAL PBR TEXTURE GENERATORS (BARK, LEAF, GRASS, SKY)
// =========================================================================
function createBarkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#3b2618";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 1 + Math.random() * 4;
    const h = 25 + Math.random() * 90;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(24, 14, 8, 0.55)" : "rgba(88, 60, 40, 0.35)";
    ctx.fillRect(x, y, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  return tex;
}

function createLeafTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 128, 128);

  const grad = ctx.createLinearGradient(64, 8, 64, 120);
  grad.addColorStop(0, "#65a30d");
  grad.addColorStop(0.5, "#2f6f24");
  grad.addColorStop(1, "#183f18");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(64, 6);
  ctx.bezierCurveTo(106, 36, 108, 88, 64, 122);
  ctx.bezierCurveTo(20, 88, 22, 36, 64, 6);
  ctx.fill();

  ctx.strokeStyle = "rgba(190, 242, 100, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 12);
  ctx.lineTo(64, 118);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGroundTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#1a381d";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 1 + Math.random() * 4;
    ctx.fillStyle =
      i % 3 === 0
        ? "rgba(45, 92, 38, 0.35)"
        : i % 3 === 1
        ? "rgba(18, 42, 20, 0.45)"
        : "rgba(74, 58, 34, 0.22)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyTexture(isGolden: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);

  if (isGolden) {
    grad.addColorStop(0.0, "#1d3557");
    grad.addColorStop(0.32, "#457b9d");
    grad.addColorStop(0.52, "#f4a261");
    grad.addColorStop(0.65, "#fde68a");
    grad.addColorStop(1.0, "#1e3a29");
  } else {
    grad.addColorStop(0.0, "#020617");
    grad.addColorStop(0.45, "#0f172a");
    grad.addColorStop(0.65, "#1e293b");
    grad.addColorStop(1.0, "#061512");
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function SereneFluteSanctuary({
  lang,
}: SereneFluteSanctuaryProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [atmosphere, setAtmosphere] = useState<"golden" | "moonlight">("golden");
  const [windSpeed, setWindSpeed] = useState<number>(1.3);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const atmosphereRef = useRef<"golden" | "moonlight">("golden");
  const windSpeedRef = useRef<number>(1.3);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const fluteTimerRef = useRef<number | null>(null);

  useEffect(() => {
    atmosphereRef.current = atmosphere;
  }, [atmosphere]);

  useEffect(() => {
    windSpeedRef.current = windSpeed;
  }, [windSpeed]);

  // =========================================================================
  // REALISTIC BANSURI FLUTE + GENTLE BREEZE SYNTHESIZER
  // =========================================================================
  const toggleAmbientAudio = () => {
    if (audioPlaying) {
      if (fluteTimerRef.current) {
        window.clearInterval(fluteTimerRef.current);
        fluteTimerRef.current = null;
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
    windFilter.type = "bandpass";
    windFilter.frequency.value = 320;
    windFilter.Q.value = 1.6;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.032;

    whiteNoise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(ctx.destination);
    whiteNoise.start();

    const scaleNotes = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    let step = 0;
    const pattern = [0, 2, 3, 5, 4, 3, 2, 1, 2, 3, 5, 6, 5, 3, 2, 0];

    const playFluteNote = () => {
      if (!audioCtxRef.current) return;
      const now = ctx.currentTime;
      const freq = scaleNotes[pattern[step % pattern.length]];
      step++;

      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const overtoneGain = ctx.createGain();
      const vibrato = ctx.createOscillator();
      const vibratoGain = ctx.createGain();
      const noteGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.value = 0.08;

      vibrato.frequency.value = 5.0;
      vibratoGain.gain.value = 3.2;
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.075, now + 0.38);
      noteGain.gain.exponentialRampToValueAtTime(0.045, now + 1.15);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      vibrato.start(now);
      osc.stop(now + 1.75);
      overtone.stop(now + 1.75);
      vibrato.stop(now + 1.75);
    };

    playFluteNote();
    fluteTimerRef.current = window.setInterval(playFluteNote, 1700);
    setAudioPlaying(true);
  };

  useEffect(() => {
    return () => {
      if (fluteTimerRef.current) window.clearInterval(fluteTimerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // =========================================================================
  // PHOTOREALISTIC THREE.JS SCENE (FULL BANYAN TREE FRAMING)
  // =========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 580;

    const scene = new THREE.Scene();
    const goldenSkyTex = createSkyTexture(true);
    const moonSkyTex = createSkyTexture(false);
    scene.background = goldenSkyTex;
    scene.fog = new THREE.FogExp2("#d4a373", 0.014);

    // Wide cinematic framing so the entire giant banyan tree crown & meadow fit cleanly in view
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 180);
    camera.position.set(12.6, 5.4, 16.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 5;
    controls.maxDistance = 30;
    controls.target.set(0.2, 3.7, 0.0);

    // -----------------------------------------------------------------------
    // NATURAL CINEMATIC LIGHTING
    // -----------------------------------------------------------------------
    const hemiLight = new THREE.HemisphereLight("#fef3c7", "#1b4332", 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#ffedd5", 3.4);
    sunLight.position.set(14, 16, 9);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 48;
    const d = 14;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#fef08a" })
    );
    sunOrb.position.set(36, 26, -32);
    scene.add(sunOrb);

    const melodyLight = new THREE.PointLight("#fde047", 1.5, 7);
    melodyLight.position.set(1.1, 1.8, 1.3);
    scene.add(melodyLight);

    // -----------------------------------------------------------------------
    // REALISTIC UNDULATING EARTH & MOSSY MEADOW TERRAIN
    // -----------------------------------------------------------------------
    const groundTex = createGroundTexture();
    const groundGeo = new THREE.PlaneGeometry(90, 90, 96, 96);
    groundGeo.rotateX(-Math.PI / 2);

    const gPos = groundGeo.attributes.position;
    for (let i = 0; i < gPos.count; i++) {
      const gx = gPos.getX(i);
      const gz = gPos.getZ(i);
      const distFromTree = Math.hypot(gx + 0.8, gz + 0.6);
      const rootMound = Math.max(0, 1 - distFromTree / 5.5) * 0.42;
      const rolling =
        Math.sin(gx * 0.14) * Math.cos(gz * 0.14) * 0.35 +
        Math.sin(gx * 0.35 + gz * 0.25) * 0.08;
      gPos.setY(i, rootMound + rolling);
    }
    groundGeo.computeVertexNormals();

    const groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      bumpMap: groundTex,
      bumpScale: 0.08,
      roughness: 0.92,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    scene.add(ground);

    // -----------------------------------------------------------------------
    // ORGANIC GIANT BANYAN TREE WITH GNARLED LIMBS, AERIAL ROOTS & 3,200 LEAVES
    // -----------------------------------------------------------------------
    const treeGroup = new THREE.Group();
    treeGroup.position.set(-0.9, 0.25, -0.7);
    scene.add(treeGroup);

    const barkTex = createBarkTexture();
    const barkMat = new THREE.MeshStandardMaterial({
      map: barkTex,
      bumpMap: barkTex,
      bumpScale: 0.14,
      roughness: 0.92,
    });

    const createLimb = (
      points: THREE.Vector3[],
      radiusStart: number,
      radiusEnd: number
    ) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const segs = 20;
      const radSegs = 12;
      const geo = new THREE.TubeGeometry(
        curve,
        segs,
        radiusStart,
        radSegs,
        false
      );
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const center = curve.getPointAt(t);
        const scale = THREE.MathUtils.lerp(1, radiusEnd / radiusStart, t);
        for (let j = 0; j <= radSegs; j++) {
          const idx = i * (radSegs + 1) + j;
          v.fromBufferAttribute(pos, idx)
            .sub(center)
            .multiplyScalar(scale)
            .add(center);
          pos.setXYZ(idx, v.x, v.y, v.z);
        }
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, barkMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      treeGroup.add(mesh);
      return curve;
    };

    // Main Gnarled Banyan Trunk
    createLimb(
      [
        new THREE.Vector3(0, -0.3, 0),
        new THREE.Vector3(-0.15, 1.8, 0.1),
        new THREE.Vector3(0.1, 3.6, -0.05),
        new THREE.Vector3(0, 5.1, 0),
      ],
      1.15,
      0.62
    );

    // Buttress Roots
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      createLimb(
        [
          new THREE.Vector3(Math.cos(a) * 0.45, 2.2, Math.sin(a) * 0.45),
          new THREE.Vector3(Math.cos(a) * 1.15, 0.85, Math.sin(a) * 1.15),
          new THREE.Vector3(Math.cos(a) * 2.1, -0.2, Math.sin(a) * 2.1),
        ],
        0.36,
        0.1
      );
    }

    // Sweeping Canopy Limbs
    const canopyCenters: THREE.Vector3[] = [
      new THREE.Vector3(0, 6.8, 0),
      new THREE.Vector3(3.1, 5.9, 1.5),
      new THREE.Vector3(-3.0, 6.1, 1.2),
      new THREE.Vector3(0.8, 6.2, -2.9),
      new THREE.Vector3(0.9, 5.8, 2.8),
      new THREE.Vector3(-2.3, 6.5, -2.1),
      new THREE.Vector3(2.6, 6.4, -1.9),
      new THREE.Vector3(4.1, 5.2, 0.3),
      new THREE.Vector3(-3.8, 5.4, -0.4),
    ];

    const limbPaths = [
      [
        new THREE.Vector3(0, 4.3, 0),
        new THREE.Vector3(1.8, 5.2, 0.9),
        new THREE.Vector3(3.9, 5.3, 1.6),
      ],
      [
        new THREE.Vector3(0, 4.5, 0),
        new THREE.Vector3(-1.7, 5.4, 0.7),
        new THREE.Vector3(-3.6, 5.6, 1.1),
      ],
      [
        new THREE.Vector3(0, 4.6, 0),
        new THREE.Vector3(0.5, 5.5, -1.6),
        new THREE.Vector3(0.9, 6.0, -3.1),
      ],
      [
        new THREE.Vector3(0, 4.4, 0),
        new THREE.Vector3(0.5, 5.2, 1.5),
        new THREE.Vector3(1.0, 5.7, 3.0),
      ],
      [
        new THREE.Vector3(1.8, 5.2, 0.9),
        new THREE.Vector3(3.2, 5.9, -0.6),
        new THREE.Vector3(4.2, 5.3, -1.5),
      ],
      [
        new THREE.Vector3(-1.7, 5.4, 0.7),
        new THREE.Vector3(-2.9, 6.1, -1.2),
        new THREE.Vector3(-3.7, 5.6, -2.0),
      ],
    ];
    limbPaths.forEach((p) => createLimb(p, 0.36, 0.11));

    // Hanging Aerial Roots
    const aerialRoots: { mesh: THREE.Mesh; phase: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const rad = 1.6 + (i % 3) * 0.95;
      const len = 2.4 + (i % 4) * 0.65;
      const rootGeo = new THREE.CylinderGeometry(0.018, 0.028, len, 6);
      rootGeo.translate(0, -len / 2, 0);
      const rootMesh = new THREE.Mesh(rootGeo, barkMat);
      rootMesh.position.set(Math.cos(a) * rad, 5.5, Math.sin(a) * rad);
      rootMesh.castShadow = true;
      treeGroup.add(rootMesh);
      aerialRoots.push({ mesh: rootMesh, phase: i * 0.7 });
    }

    // 3,200 Individual Alpha-Cutout Leaves
    const leafCount = 3200;
    const leafTex = createLeafTexture();
    const leafGeo = new THREE.PlaneGeometry(0.42, 0.54);
    const leafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.62,
      metalness: 0.04,
    });
    const leavesMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
    leavesMesh.castShadow = true;
    leavesMesh.receiveShadow = true;
    treeGroup.add(leavesMesh);

    const leafData: {
      pos: THREE.Vector3;
      rot: THREE.Euler;
      scale: number;
      phase: number;
    }[] = [];

    const colorVar = new THREE.Color();
    for (let i = 0; i < leafCount; i++) {
      const center = canopyCenters[i % canopyCenters.length];
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const r = Math.pow(Math.random(), 0.45) * 2.25;

      const lx = center.x + r * Math.sin(v) * Math.cos(u) * 1.25;
      const ly = center.y + r * Math.cos(v) * 0.68;
      const lz = center.z + r * Math.sin(v) * Math.sin(u) * 1.25;

      leafData.push({
        pos: new THREE.Vector3(lx, ly, lz),
        rot: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: 0.75 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      });

      const shade = 0.75 + Math.random() * 0.45;
      colorVar.setRGB(0.65 * shade, 0.95 * shade, 0.55 * shade);
      leavesMesh.setColorAt(i, colorVar);
    }
    if (leavesMesh.instanceColor) leavesMesh.instanceColor.needsUpdate = true;

    // Volumetric Sunbeams
    const rayMat = new THREE.MeshBasicMaterial({
      color: "#fde68a",
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 5; i++) {
      const ray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 2.1, 11, 16, 1, true),
        rayMat
      );
      ray.position.set(1.2 + i * 0.9, 4.6, 0.9 - i * 0.5);
      ray.rotation.z = 0.44;
      ray.rotation.x = -0.2;
      scene.add(ray);
    }

    // -----------------------------------------------------------------------
    // FLUTIST SEATED IN THE COOL SHADE OF THE TREE
    // -----------------------------------------------------------------------
    const flutistGroup = new THREE.Group();
    flutistGroup.position.set(0.95, 0.34, 1.05);
    flutistGroup.rotation.y = 0.52;
    scene.add(flutistGroup);

    const clothMat = new THREE.MeshStandardMaterial({
      color: "#f1f5f9",
      roughness: 0.82,
    });
    const shawlMat = new THREE.MeshStandardMaterial({
      color: "#0369a1",
      roughness: 0.75,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: "#d99b72",
      roughness: 0.62,
    });

    const leftLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.46, 8, 12),
      clothMat
    );
    leftLeg.position.set(-0.18, 0.11, 0.16);
    leftLeg.rotation.set(0.2, 0.45, Math.PI / 2);
    leftLeg.castShadow = true;

    const rightLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.46, 8, 12),
      clothMat
    );
    rightLeg.position.set(0.18, 0.14, 0.18);
    rightLeg.rotation.set(-0.2, -0.45, Math.PI / 2);
    rightLeg.castShadow = true;
    flutistGroup.add(leftLeg, rightLeg);

    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 0.24;
    flutistGroup.add(torsoGroup);

    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.21, 0.44, 10, 16),
      clothMat
    );
    torso.position.y = 0.34;
    torso.castShadow = true;
    torsoGroup.add(torso);

    const shawl = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.055, 10, 24),
      shawlMat
    );
    shawl.position.set(0.02, 0.56, 0);
    shawl.rotation.set(Math.PI / 2.3, 0.25, 0);
    torsoGroup.add(shawl);

    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.08, 0.14, 12),
      skinMat
    );
    neck.position.set(0, 0.66, 0.02);
    torsoGroup.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 24, 24), skinMat);
    head.scale.set(0.92, 1.08, 0.98);
    head.position.set(0.02, 0.81, 0.04);
    head.rotation.z = -0.14;
    head.castShadow = true;
    torsoGroup.add(head);

    const hairMat = new THREE.MeshStandardMaterial({
      color: "#111827",
      roughness: 0.85,
    });
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    hairCap.position.set(0.02, 0.82, 0.02);
    hairCap.rotation.x = -0.25;
    torsoGroup.add(hairCap);

    const hairBun = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 14, 14),
      hairMat
    );
    hairBun.position.set(0.01, 0.97, -0.07);
    torsoGroup.add(hairBun);

    const fluteArms = new THREE.Group();
    fluteArms.position.set(0, 0.6, 0.12);
    torsoGroup.add(fluteArms);

    const leftArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.048, 0.38, 8, 12),
      skinMat
    );
    leftArm.position.set(-0.18, -0.02, 0.14);
    leftArm.rotation.set(1.15, 0, -0.45);
    fluteArms.add(leftArm);

    const rightArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.048, 0.42, 8, 12),
      skinMat
    );
    rightArm.position.set(0.24, 0.02, 0.16);
    rightArm.rotation.set(1.15, 0, 0.68);
    fluteArms.add(rightArm);

    const flute = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, 0.92, 16),
      new THREE.MeshStandardMaterial({
        color: "#d97706",
        metalness: 0.35,
        roughness: 0.32,
      })
    );
    flute.position.set(0.24, 0.13, 0.25);
    flute.rotation.z = Math.PI / 2 - 0.13;
    flute.rotation.y = 0.14;
    flute.castShadow = true;
    fluteArms.add(flute);

    // -----------------------------------------------------------------------
    // LUMINOUS MELODY WAVES & FLOATING NOTES
    // -----------------------------------------------------------------------
    interface MelodyParticle {
      group: THREE.Group;
      progress: number;
      offset: number;
    }
    const melodyNotes: MelodyParticle[] = [];
    const goldNoteMat = new THREE.MeshBasicMaterial({
      color: "#fef08a",
      transparent: true,
      opacity: 0.88,
    });
    const cyanNoteMat = new THREE.MeshBasicMaterial({
      color: "#7dd3fc",
      transparent: true,
      opacity: 0.88,
    });

    for (let i = 0; i < 14; i++) {
      const nGroup = new THREE.Group();
      const mat = i % 2 === 0 ? goldNoteMat : cyanNoteMat;
      const noteHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 10, 10),
        mat
      );
      noteHead.scale.set(1.2, 0.85, 0.85);
      const noteStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6),
        mat
      );
      noteStem.position.set(0.05, 0.12, 0);
      nGroup.add(noteHead, noteStem);
      scene.add(nGroup);

      melodyNotes.push({
        group: nGroup,
        progress: i / 14,
        offset: (i % 5) * 0.45,
      });
    }

    const wavePointsCount = 56;
    const waveGeo = new THREE.BufferGeometry();
    const wavePositions = new Float32Array(wavePointsCount * 3);
    waveGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(wavePositions, 3)
    );
    const waveLine = new THREE.Line(
      waveGeo,
      new THREE.LineBasicMaterial({
        color: "#fde68a",
        transparent: true,
        opacity: 0.52,
      })
    );
    scene.add(waveLine);

    // -----------------------------------------------------------------------
    // DELICATE FALLING BLOSSOM PETALS
    // -----------------------------------------------------------------------
    const petalCount = 180;
    const petalGeo = new THREE.CircleGeometry(0.075, 6);
    petalGeo.scale(1.3, 0.75, 1);
    const petalMat = new THREE.MeshStandardMaterial({
      color: "#ffe4e6",
      emissive: "#fbcfe8",
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
      roughness: 0.6,
    });
    const petalsMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    scene.add(petalsMesh);

    const petalData = Array.from({ length: petalCount }, () => ({
      x: (Math.random() - 0.5) * 12,
      y: 1.2 + Math.random() * 6.5,
      z: (Math.random() - 0.5) * 12,
      fallSpeed: 0.45 + Math.random() * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      rotSpeed: 1.4 + Math.random() * 1.8,
    }));

    // -----------------------------------------------------------------------
    // 7,500 TAPERED MEADOW GRASS BLADES
    // -----------------------------------------------------------------------
    const grassCount = 7500;
    const grassGeo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      -0.028, 0.0, 0,
       0.028, 0.0, 0,
      -0.020, 0.24, 0.015,
       0.020, 0.24, 0.015,
      -0.008, 0.48, 0.045,
       0.008, 0.48, 0.045,
       0.0,   0.68, 0.09,
    ]);
    const indices = [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6];
    grassGeo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    grassGeo.setIndex(indices);
    grassGeo.computeVertexNormals();

    const grassMat = new THREE.MeshStandardMaterial({
      color: "#3f7d20",
      side: THREE.DoubleSide,
      roughness: 0.72,
    });
    const grassMesh = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
    grassMesh.receiveShadow = true;
    scene.add(grassMesh);

    const grassData: {
      x: number;
      y: number;
      z: number;
      rotY: number;
      scale: number;
      phase: number;
    }[] = [];

    const gColor = new THREE.Color();
    for (let i = 0; i < grassCount; i++) {
      const r = 1.6 + Math.pow(Math.random(), 0.75) * 19;
      const theta = Math.random() * Math.PI * 2;
      const gx = Math.cos(theta) * r;
      const gz = Math.sin(theta) * r;
      const distFromTree = Math.hypot(gx + 0.8, gz + 0.6);
      const rootMound = Math.max(0, 1 - distFromTree / 5.5) * 0.42;
      const rolling =
        Math.sin(gx * 0.14) * Math.cos(gz * 0.14) * 0.35 +
        Math.sin(gx * 0.35 + gz * 0.25) * 0.08;

      grassData.push({
        x: gx,
        y: rootMound + rolling - 0.02,
        z: gz,
        rotY: Math.random() * Math.PI * 2,
        scale: 0.65 + Math.random() * 0.95,
        phase: Math.random() * Math.PI * 2,
      });

      const v = 0.7 + Math.random() * 0.55;
      gColor.setRGB(0.55 * v, 0.95 * v, 0.38 * v);
      grassMesh.setColorAt(i, gColor);
    }
    if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;

    // -----------------------------------------------------------------------
    // REALISTIC SPOTTED DEER (CHITAL) WITH ANTLERS
    // -----------------------------------------------------------------------
    const createSpottedDeer = (
      x: number,
      z: number,
      rotY: number,
      scale = 1,
      hasAntlers = true
    ) => {
      const deer = new THREE.Group();
      deer.position.set(x, 0.12, z);
      deer.rotation.y = rotY;
      deer.scale.setScalar(scale);

      const coatMat = new THREE.MeshStandardMaterial({
        color: "#b45309",
        roughness: 0.75,
      });
      const creamMat = new THREE.MeshStandardMaterial({
        color: "#fef3c7",
        roughness: 0.8,
      });
      const antlerMat = new THREE.MeshStandardMaterial({
        color: "#e7e5e4",
        roughness: 0.55,
      });

      const torso = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.24, 0.68, 12, 16),
        coatMat
      );
      torso.rotation.z = Math.PI / 2;
      torso.position.y = 0.88;
      torso.castShadow = true;
      deer.add(torso);

      for (let s = 0; s < 14; s++) {
        const spot = new THREE.Mesh(
          new THREE.SphereGeometry(0.025, 6, 6),
          creamMat
        );
        const side = s % 2 === 0 ? 0.22 : -0.22;
        spot.position.set(
          -0.25 + (s % 5) * 0.13,
          0.84 + ((s * 3) % 3) * 0.06,
          side
        );
        deer.add(spot);
      }

      const legCoords = [
        [0.32, 0.42, 0.13],
        [0.32, 0.42, -0.13],
        [-0.32, 0.42, 0.13],
        [-0.32, 0.42, -0.13],
      ];
      legCoords.forEach((lc) => {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.042, 0.024, 0.84, 10),
          coatMat
        );
        leg.position.set(lc[0], lc[1], lc[2]);
        leg.castShadow = true;
        deer.add(leg);
      });

      const neckGroup = new THREE.Group();
      neckGroup.position.set(0.35, 1.0, 0);
      deer.add(neckGroup);

      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.13, 0.56, 12),
        coatMat
      );
      neck.position.set(0.08, 0.24, 0);
      neck.rotation.z = -0.34;
      neck.castShadow = true;
      neckGroup.add(neck);

      const dHead = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.095, 0.22, 10, 12),
        coatMat
      );
      dHead.position.set(0.24, 0.48, 0);
      dHead.rotation.z = -Math.PI / 2.25;
      dHead.castShadow = true;
      neckGroup.add(dHead);

      [-0.08, 0.08].forEach((zOff) => {
        const ear = new THREE.Mesh(
          new THREE.ConeGeometry(0.038, 0.17, 8),
          coatMat
        );
        ear.position.set(0.13, 0.59, zOff);
        ear.rotation.set(zOff * 2.5, 0, 0.35);
        neckGroup.add(ear);
      });

      if (hasAntlers) {
        [-0.05, 0.05].forEach((zOff) => {
          const mainBeam = new THREE.Mesh(
            new THREE.CylinderGeometry(0.012, 0.02, 0.42, 8),
            antlerMat
          );
          mainBeam.position.set(0.14, 0.72, zOff * 1.6);
          mainBeam.rotation.set(zOff * 3, 0, 0.25);
          neckGroup.add(mainBeam);

          const tine = new THREE.Mesh(
            new THREE.CylinderGeometry(0.008, 0.014, 0.2, 6),
            antlerMat
          );
          tine.position.set(0.18, 0.75, zOff * 2.2);
          tine.rotation.z = -0.45;
          neckGroup.add(tine);
        });
      }

      scene.add(deer);
      return { deer, neckGroup };
    };

    const stag = createSpottedDeer(3.7, 2.3, -2.4, 0.96, true);
    const doe = createSpottedDeer(4.9, 1.0, -2.7, 0.82, false);

    // -----------------------------------------------------------------------
    // BIRDS PERCHED ON BRANCHES & SOARING IN THE SKY
    // -----------------------------------------------------------------------
    const perchedBirds: { group: THREE.Group; phase: number }[] = [];
    const birdPositions = [
      [2.2, 5.4, 1.1],
      [-2.1, 5.6, 0.8],
      [1.0, 5.9, -1.7],
      [-0.8, 5.8, 1.9],
    ];

    birdPositions.forEach((bp, idx) => {
      const bGroup = new THREE.Group();
      bGroup.position.set(bp[0], bp[1], bp[2]);
      const bMat = new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? "#0284c7" : "#eab308",
        roughness: 0.45,
      });
      const bBody = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.08, 0.14, 8, 10),
        bMat
      );
      bBody.rotation.z = Math.PI / 2.6;
      const bHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 12, 12),
        bMat
      );
      bHead.position.set(0.1, 0.08, 0);
      const beak = new THREE.Mesh(
        new THREE.ConeGeometry(0.022, 0.08, 6),
        new THREE.MeshStandardMaterial({ color: "#f97316" })
      );
      beak.position.set(0.17, 0.08, 0);
      beak.rotation.z = -Math.PI / 2;
      const bTail = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.2, 6), bMat);
      bTail.position.set(-0.15, -0.04, 0);
      bTail.rotation.z = Math.PI / 2.3;
      bGroup.add(bBody, bHead, beak, bTail);
      treeGroup.add(bGroup);
      perchedBirds.push({ group: bGroup, phase: idx * 1.4 });
    });

    const flyingBirds: {
      group: THREE.Group;
      leftWing: THREE.Mesh;
      rightWing: THREE.Mesh;
      radius: number;
      speed: number;
      height: number;
      offset: number;
    }[] = [];
    for (let i = 0; i < 5; i++) {
      const fGroup = new THREE.Group();
      const wingMat = new THREE.MeshStandardMaterial({
        color: "#f8fafc",
        side: THREE.DoubleSide,
        roughness: 0.5,
      });
      const leftWing = new THREE.Mesh(
        new THREE.PlaneGeometry(0.36, 0.12),
        wingMat
      );
      leftWing.position.z = 0.18;
      const rightWing = new THREE.Mesh(
        new THREE.PlaneGeometry(0.36, 0.12),
        wingMat
      );
      rightWing.position.z = -0.18;
      fGroup.add(leftWing, rightWing);
      scene.add(fGroup);
      flyingBirds.push({
        group: fGroup,
        leftWing,
        rightWing,
        radius: 7.5 + i * 2.1,
        speed: 0.26 + i * 0.04,
        height: 7.8 + i * 0.75,
        offset: i * 1.4,
      });
    }

    // Soft Distant Forest Silhouette Layer
    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2 + 0.15;
      const dist = 20 + (i % 3) * 4.5;
      const bgTree = new THREE.Group();
      bgTree.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      const tTrunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.42, 3.6, 8),
        barkMat
      );
      tTrunk.position.y = 1.8;
      const tCrown = new THREE.Mesh(
        new THREE.SphereGeometry(2.4, 12, 10),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? "#1b4332" : "#2d6a4f",
          roughness: 0.9,
        })
      );
      tCrown.scale.set(1.2, 0.85, 1.2);
      tCrown.position.y = 4.6;
      bgTree.add(tTrunk, tCrown);
      scene.add(bgTree);
    }

    // -----------------------------------------------------------------------
    // 60 FPS REALISTIC ANIMATION LOOP
    // -----------------------------------------------------------------------
    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const wind = windSpeedRef.current;
      const isGolden = atmosphereRef.current === "golden";

      scene.background = isGolden ? goldenSkyTex : moonSkyTex;
      (scene.fog as THREE.FogExp2).color.lerp(
        new THREE.Color(isGolden ? "#d4a373" : "#0b132b"),
        0.05
      );
      sunOrb.visible = isGolden;

      sunLight.color.lerp(
        new THREE.Color(isGolden ? "#ffedd5" : "#93c5fd"),
        0.05
      );
      sunLight.intensity = THREE.MathUtils.lerp(
        sunLight.intensity,
        isGolden ? 3.4 : 1.4,
        0.05
      );
      melodyLight.intensity =
        (isGolden ? 1.4 : 2.8) + Math.sin(elapsed * 3) * 0.35;
      rayMat.opacity = THREE.MathUtils.lerp(
        rayMat.opacity,
        isGolden ? 0.055 : 0.015,
        0.05
      );

      for (let i = 0; i < leafCount; i++) {
        const ld = leafData[i];
        const gust = Math.sin(elapsed * (2.2 * wind) + ld.phase) * 0.08 * wind;
        dummy.position.set(
          ld.pos.x + gust,
          ld.pos.y + Math.cos(elapsed * 1.8 + ld.phase) * 0.025,
          ld.pos.z + gust * 0.6
        );
        dummy.rotation.set(
          ld.rot.x + gust * 2.2,
          ld.rot.y + gust * 1.8,
          ld.rot.z + gust * 2.0
        );
        dummy.scale.setScalar(ld.scale);
        dummy.updateMatrix();
        leavesMesh.setMatrixAt(i, dummy.matrix);
      }
      leavesMesh.instanceMatrix.needsUpdate = true;

      aerialRoots.forEach((ar) => {
        ar.mesh.rotation.z =
          -0.08 * wind +
          Math.sin(elapsed * (1.7 * wind) + ar.phase) * 0.09 * wind;
      });

      torsoGroup.rotation.z = Math.sin(elapsed * 1.5) * 0.04;
      torsoGroup.rotation.x = 0.05 + Math.cos(elapsed * 1.2) * 0.025;
      fluteArms.rotation.y = Math.sin(elapsed * 2.0) * 0.06;

      const origin = new THREE.Vector3(1.32, 1.32, 1.32);
      melodyNotes.forEach((note) => {
        note.progress += 0.0024 * (0.7 + wind * 0.4);
        if (note.progress > 1) note.progress = 0;

        const p = note.progress;
        note.group.position.set(
          origin.x +
            p * (4.4 + wind * 1.6) +
            Math.sin(p * 8 + note.offset) * 0.3,
          origin.y + p * 3.4 + Math.cos(p * 6 + note.offset) * 0.22,
          origin.z + Math.sin(p * 5 + note.offset) * 0.9
        );
        note.group.rotation.y = elapsed * 2 + note.offset;
        const fade = Math.sin(p * Math.PI);
        note.group.scale.setScalar(0.5 + fade * 0.65);
      });

      const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < wavePointsCount; i++) {
        const t = i / (wavePointsCount - 1);
        const wx = origin.x + t * (5.0 + wind * 1.5);
        const wy =
          origin.y +
          t * 2.9 +
          Math.sin(t * 10 - elapsed * (3.2 * wind)) * (0.24 * t);
        const wz =
          origin.z + Math.cos(t * 8 - elapsed * (2.5 * wind)) * (0.38 * t);
        posAttr.setXYZ(i, wx, wy, wz);
      }
      posAttr.needsUpdate = true;

      for (let i = 0; i < petalCount; i++) {
        const pd = petalData[i];
        pd.y -= pd.fallSpeed * 0.015;
        pd.x += 0.016 * wind + Math.sin(elapsed * 1.8 + pd.swayPhase) * 0.011;
        pd.z += Math.cos(elapsed * 1.4 + pd.swayPhase) * 0.009;

        if (pd.y < 0.08 || pd.x > 8.5) {
          pd.y = 5.8 + Math.random() * 2.2;
          pd.x = -3.2 + Math.random() * 6.0;
          pd.z = -3.2 + Math.random() * 6.0;
        }

        dummy.position.set(pd.x, pd.y, pd.z);
        dummy.rotation.set(
          elapsed * pd.rotSpeed,
          elapsed * pd.rotSpeed * 0.8,
          pd.swayPhase
        );
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        petalsMesh.setMatrixAt(i, dummy.matrix);
      }
      petalsMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < grassCount; i++) {
        const g = grassData[i];
        dummy.position.set(g.x, g.y, g.z);
        const wave =
          Math.sin(elapsed * (2.5 * wind) + g.x * 0.55 + g.z * 0.25 + g.phase) *
          0.26 *
          wind;
        dummy.rotation.set(0.08 * wind, g.rotY, -wave - 0.14 * wind);
        dummy.scale.setScalar(g.scale);
        dummy.updateMatrix();
        grassMesh.setMatrixAt(i, dummy.matrix);
      }
      grassMesh.instanceMatrix.needsUpdate = true;

      stag.neckGroup.rotation.z = Math.sin(elapsed * 1.1) * 0.12;
      doe.neckGroup.rotation.z = -0.32 + Math.sin(elapsed * 1.5 + 1) * 0.22;

      perchedBirds.forEach((b) => {
        b.group.rotation.y = Math.sin(elapsed * 2.2 + b.phase) * 0.45;
      });
      flyingBirds.forEach((fb) => {
        const a = elapsed * fb.speed + fb.offset;
        fb.group.position.set(
          Math.cos(a) * fb.radius,
          fb.height + Math.sin(elapsed * 1.5 + fb.offset) * 0.45,
          Math.sin(a) * fb.radius
        );
        fb.group.rotation.y = -a;
        const flap = Math.sin(elapsed * 9 + fb.offset) * 0.55;
        fb.leftWing.rotation.x = flap;
        fb.rightWing.rotation.x = -flap;
      });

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
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="flute-sanctuary"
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 font-mono text-[11px] mb-3">
            <Feather className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "POETIC 3D ECOSYSTEM & SPATIAL AUDIO"
                : "কাব্যিক ৩ডি প্রকৃতি ও বাঁশির সুর স্টুডিও"}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            {lang === "en"
              ? "Breeze Under the Banyan Shade"
              : "বটছায়ায় বাঁশির সুর ও প্রকৃতির ৩ডি দৃশ্য"}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          {lang === "en"
            ? "Drag to orbit 360°, adjust the wind breeze, switch between Golden Sunset and Moonlight, or listen to the live synthesized bansuri melody."
            : "মাউস দিয়ে ৩৬০° ঘুরিয়ে দেখুন, বাতাসের গতি বাড়ান-কমান, এবং বাঁশির সুর শুনতে অডিও চালু করুন।"}
        </p>
      </div>

      {/* Main 3D Viewport Card */}
      <div
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          backgroundColor: "#061021",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.88)",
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-mono text-[11px] text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === "en"
                ? "3,200 LEAVES • 7,500 GRASS BLADES • REAL-TIME SHADE"
                : "৩,২০০ পাতা • ৭,৫০০ ঘাস • রিয়েল-টাইম বটছায়া"}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-cyan-400/30 font-mono text-[11px] text-cyan-300">
            <Music className="w-3.5 h-3.5" />
            <span>
              {audioPlaying
                ? lang === "en"
                  ? "BANSURI MELODY PLAYING"
                  : "বাঁশির সুর বাজছে..."
                : lang === "en"
                ? "DRAG TO ORBIT • SCROLL TO ZOOM"
                : "ড্র্যাগ করে ৩৬০° ঘোরান"}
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
            backgroundColor: "rgba(4, 9, 25, 0.96)",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            padding: "16px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <button
            onClick={toggleAmbientAudio}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs font-bold border transition cursor-pointer ${
              audioPlaying
                ? "bg-emerald-400 text-slate-950 border-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.5)]"
                : "bg-cyan-400/15 text-cyan-300 border-cyan-400/40 hover:bg-cyan-400/25"
            }`}
          >
            {audioPlaying ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                <span>
                  {lang === "en" ? "MUTE FLUTE & WIND" : "বাঁশির সুর বন্ধ করুন"}
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>
                  {lang === "en" ? "LISTEN TO FLUTE & WIND" : "বাঁশির সুর শুনুন"}
                </span>
              </>
            )}
          </button>

          <div className="flex items-center gap-3 bg-white/[0.04] px-4 py-2 rounded-full border border-white/10">
            <Wind className="w-4 h-4 text-cyan-300" />
            <span className="font-mono text-[11px] text-slate-300">
              {lang === "en" ? "BREEZE:" : "বাতাস:"}
            </span>
            <input
              type="range"
              min={0.4}
              max={2.6}
              step={0.1}
              value={windSpeed}
              onChange={(e) => setWindSpeed(Number(e.target.value))}
              className="w-28 accent-cyan-400 cursor-pointer"
            />
            <span className="font-mono text-[11px] text-cyan-300 w-9">
              {windSpeed.toFixed(1)}x
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAtmosphere("golden")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                atmosphere === "golden"
                  ? "bg-amber-400 text-slate-950 border-amber-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "GOLDEN SUNSET" : "সোনালি গোধূলি"}</span>
            </button>

            <button
              onClick={() => setAtmosphere("moonlight")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[11px] font-bold border transition cursor-pointer ${
                atmosphere === "moonlight"
                  ? "bg-indigo-400 text-slate-950 border-indigo-300"
                  : "bg-white/5 text-slate-300 border-white/15 hover:border-white/30"
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "MOONLIT MIST" : "জ্যোৎস্না রাত"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}