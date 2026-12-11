"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type * as THREE_TYPE from "three";
import { ARCHITECTURE_CONFIGS } from "./architecture-config";

export interface TechnologyStack3DProps {
  activeStage: number;
  stageProgress: number; // 0..1 within current stage
  overallProgress: number; // 0..1 across all 5 stages
  progressRef?: React.MutableRefObject<{ stageProgress: number; overallProgress: number }>;
  prefersReducedMotion?: boolean;
  /** Width in px, measured from the canvas' left edge, that the text column occupies. The scene is framed in the space to its right. */
  safeLeftPx?: number;
  onWebGLFallback?: () => void;
  onReady?: () => void;
}

interface PacketTrack {
  curve: THREE_TYPE.CatmullRomCurve3;
  mesh: THREE_TYPE.Mesh;
  speed: number;
  offset: number;
  reverse?: boolean;
}

interface StageController {
  group: THREE_TYPE.Group;
  cameraBase: { radius: number; y: number; startAngle: number; sweep: number; halfW?: number };
  update: (time: number, progress: number, visibility: number) => void;
}

function createUICanvasTexture(
  THREE: typeof THREE_TYPE,
  variant: "browser" | "code" | "erp" | "crm" | "web" | "app" | "approval" | "billing" | "reports"
): THREE_TYPE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, "#1b1b21");
  bg.addColorStop(1, "#0f0f13");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Header chrome
  ctx.fillStyle = "#2a2a30";
  ctx.fillRect(0, 0, 512, 36);
  const dots = ["#6b6b74", "#6b6b74", "#FFB677"];
  dots.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(20 + i * 16, 18, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (variant === "browser") {
    ctx.fillStyle = "#3a3a44";
    ctx.fillRect(82, 10, 210, 16);
    ctx.fillStyle = "#1b1b21";
    ctx.fillRect(0, 36, 94, 284);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 1 ? "#FF5A00" : "#44444d";
      ctx.fillRect(14, 56 + i * 32, 66, 14);
    }
    const cardColors = ["#FF5A00", "#FFE7D2", "#FFB677"];
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#23232a";
      ctx.fillRect(112 + i * 128, 54, 114, 68);
      ctx.fillStyle = cardColors[i];
      ctx.fillRect(122 + i * 128, 66, 44, 8);
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(122 + i * 128, 86, 72, 16);
    }
    ctx.fillStyle = "#1d1d23";
    ctx.fillRect(112, 138, 370, 158);
    for (let i = 0; i < 10; i++) {
      const h = 32 + ((i * 23) % 74);
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,90,0,0.52)" : "rgba(56,189,248,0.34)";
      ctx.fillRect(132 + i * 32, 282 - h, 18, h);
    }
    ctx.strokeStyle = "#FF8A3D";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(130, 265);
    ctx.bezierCurveTo(200, 248, 240, 178, 310, 198);
    ctx.bezierCurveTo(370, 218, 415, 162, 464, 156);
    ctx.stroke();
  } else if (variant === "code") {
    const widths = [180, 280, 220, 320, 150, 260, 300, 190, 240, 160];
    widths.forEach((w, i) => {
      ctx.fillStyle = "#5a5a64";
      ctx.fillRect(18, 56 + i * 24, 22, 10);
      ctx.fillStyle = i % 3 === 0 ? "#FF8A3D" : i % 2 === 0 ? "#FFE7D2" : "#ece7e1";
      ctx.fillRect(54 + (i % 3) * 18, 56 + i * 24, w, 10);
    });
  } else {
    const meta: Record<string, { label: string; accent: string; sub: string }> = {
      erp: { label: "ERP LEDGER", accent: "#FF5A00", sub: "Inventory & Billing" },
      crm: { label: "CLIENT CRM", accent: "#FFE7D2", sub: "Leads & Follow-ups" },
      web: { label: "WEB PORTAL", accent: "#FFB677", sub: "Customer Storefront" },
      app: { label: "MOBILE APP", accent: "#FFE7D2", sub: "Field & Staff Sync" },
      approval: { label: "APPROVALS", accent: "#FF5A00", sub: "Role Review Step" },
      billing: { label: "INVOICING", accent: "#FFE7D2", sub: "Automated Ledger" },
      reports: { label: "REPORTING", accent: "#FFB677", sub: "Daily Summary" },
    };
    const m = meta[variant] || { label: "MODULE", accent: "#FF5A00", sub: "Connected" };

    ctx.fillStyle = m.accent;
    ctx.font = "bold 36px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.label, 32, 104);

    ctx.fillStyle = "#cfc9c2";
    ctx.font = "500 22px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.sub, 32, 140);

    // Visual status bars
    for (let r = 0; r < 3; r++) {
      ctx.fillStyle = "#25252c";
      ctx.fillRect(32, 168 + r * 44, 448, 30);
      ctx.fillStyle = r === 0 ? m.accent : "#44444d";
      ctx.fillRect(32, 168 + r * 44, 140 + r * 85, 30);
      ctx.fillStyle = "#faf6f1";
      ctx.beginPath();
      ctx.arc(458, 183 + r * 44, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.strokeStyle = "rgba(255, 138, 61, 0.65)";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 316);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createGearGeometry(
  THREE: typeof THREE_TYPE,
  outerRadius: number,
  innerRadius: number,
  teeth: number,
  depth: number
): THREE_TYPE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const toothOuter = outerRadius;
  const toothRoot = outerRadius * 0.82;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.82;

    const p0x = Math.cos(a0) * toothRoot;
    const p0y = Math.sin(a0) * toothRoot;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * toothRoot, Math.sin(a1) * toothRoot);
    shape.lineTo(Math.cos(a2) * toothOuter, Math.sin(a2) * toothOuter);
    shape.lineTo(Math.cos(a3) * toothOuter, Math.sin(a3) * toothOuter);
    shape.lineTo(Math.cos(a4) * toothRoot, Math.sin(a4) * toothRoot);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  geo.center();
  return geo;
}

function makeMaterials(THREE: typeof THREE_TYPE) {
  return {
    chassis: new THREE.MeshStandardMaterial({
      color: 0x2b2b33,
      metalness: 0.68,
      roughness: 0.28,
    }),
    trim: new THREE.MeshStandardMaterial({
      color: 0x4a4a55,
      metalness: 0.78,
      roughness: 0.22,
    }),
    plinth: new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.35,
      roughness: 0.62,
    }),
    orangeGlow: new THREE.MeshStandardMaterial({
      color: 0xff5a00,
      emissive: 0xff5a00,
      emissiveIntensity: 1.7,
      roughness: 0.2,
      metalness: 0.25,
    }),
    amberGlow: new THREE.MeshStandardMaterial({
      color: 0xff8a3d,
      emissive: 0xff8a3d,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0xfff1e4,
      emissive: 0xfff1e4,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    emeraldGlow: new THREE.MeshStandardMaterial({
      color: 0xffb677,
      emissive: 0xffb677,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    purpleGlow: new THREE.MeshStandardMaterial({
      color: 0xffe7d2,
      emissive: 0xffe7d2,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    }),
    tubeOrange: new THREE.MeshStandardMaterial({
      color: 0xff8a3d,
      emissive: 0xff5a00,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.55,
    }),
    tubeCyan: new THREE.MeshStandardMaterial({
      color: 0xfff1e4,
      emissive: 0xffd9bd,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.5,
    }),
  };
}

/* ========================================================================= */
/* STAGE 01 — SOFTWARE ENGINEERING                                           */
/* Server layers assemble, browser interfaces emerge, databases rise         */
/* ========================================================================= */
function buildStage01Engineering(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);

  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.15, 0.16, 6), M.plinth);
  basePlate.position.set(0, -1.55, 0);
  group.add(basePlate);

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(2.96, 0.028, 12, 6), M.orangeGlow);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.set(0, -1.46, 0);
  group.add(baseRing);

  const serverLayers: THREE_TYPE.Group[] = [];
  const serverLeds: THREE_TYPE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.add(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.34, 1.38), M.chassis));
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.05, 1.43), M.trim);
    topStrip.position.y = 0.17;
    blade.add(topStrip);

    const slit = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.048, 0.04),
      i % 2 === 0 ? M.orangeGlow : M.cyanGlow
    );
    slit.position.set(-0.3, 0, 0.71);
    blade.add(slit);

    for (let l = 0; l < 3; l++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 10, 10),
        (l === 0 ? M.emeraldGlow : M.orangeGlow).clone()
      );
      led.position.set(0.52 + l * 0.16, 0.02, 0.71);
      blade.add(led);
      serverLeds.push(led);
    }

    blade.position.set(-1.12, -1.08 + i * 0.44, -0.35);
    group.add(blade);
    serverLayers.push(blade);
  }

  const dbDisks: THREE_TYPE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const disk = new THREE.Group();
    disk.add(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.32, 32), M.chassis));
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.74, 0.032, 12, 32),
      i === 1 ? M.orangeGlow : M.cyanGlow
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.08;
    disk.add(ring);
    disk.add(new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.34, 24), M.trim));
    disk.position.set(1.48, -1.08 + i * 0.44, -0.45);
    group.add(disk);
    dbDisks.push(disk);
  }

  const browserGroup = new THREE.Group();
  browserGroup.add(new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.54, 0.08), M.trim));
  const browserScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.34, 1.44),
    new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, "browser") })
  );
  browserScreen.position.z = 0.046;
  browserGroup.add(browserScreen);
  browserGroup.position.set(0.22, 0.58, 1.05);
  group.add(browserGroup);

  const codeGroup = new THREE.Group();
  codeGroup.add(new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.06, 0.06), M.trim));
  const codeScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.58, 0.98),
    new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, "code") })
  );
  codeScreen.position.z = 0.036;
  codeGroup.add(codeScreen);
  codeGroup.position.set(-1.68, 1.05, 0.68);
  codeGroup.rotation.y = 0.32;
  group.add(codeGroup);

  const curves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.48, -0.35, -0.45),
      new THREE.Vector3(0.4, -0.9, -0.4),
      new THREE.Vector3(-1.12, -0.25, -0.35),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.12, 0.45, -0.35),
      new THREE.Vector3(-0.62, 0.68, 0.42),
      new THREE.Vector3(0.15, 0.52, 0.98),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.48, 0.15, -0.45),
      new THREE.Vector3(1.25, 0.62, 0.32),
      new THREE.Vector3(0.75, 0.58, 1.02),
    ]),
  ];

  const packets: PacketTrack[] = [];
  curves.forEach((curve, idx) => {
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.025, 8, false), idx % 2 === 0 ? M.tubeOrange : M.tubeCyan));
    for (let k = 0; k < 2; k++) {
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), idx % 2 === 0 ? M.orangeGlow : M.cyanGlow);
      group.add(pMesh);
      packets.push({ curve, mesh: pMesh, speed: 0.38 + idx * 0.07, offset: k * 0.5 + idx * 0.2 });
    }
  });

  return {
    group,
    cameraBase: { radius: 7.9, y: 2.25, startAngle: -0.34, sweep: 0.68 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.25)), 3);

      serverLayers.forEach((blade, i) => {
        const targetY = -1.12 + i * 0.43;
        blade.position.y = targetY + (i - 1.5) * 0.5 * (1 - easeOut) + Math.sin(time * 1.6 + i * 0.9) * 0.032;
        blade.position.x = -1.18 + (1 - easeOut) * -0.42 * (i % 2 === 0 ? 1 : -0.6);
        blade.rotation.y = Math.sin(time * 0.6 + i) * 0.04;
      });

      serverLeds.forEach((led, idx) => {
        const mat = led.material as THREE_TYPE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.6 + 1.4 * Math.abs(Math.sin(time * 3.0 + idx * 0.8));
      });

      dbDisks.forEach((disk, i) => {
        const targetY = -1.08 + i * 0.44;
        disk.position.y = targetY - (1 - easeOut) * (0.85 + i * 0.3) + Math.sin(time * 1.8 + i * 1.2) * 0.035;
        disk.rotation.y = time * (0.48 + i * 0.2) * (i % 2 === 0 ? 1 : -1);
      });

      browserGroup.position.z = 0.35 + easeOut * 0.78;
      browserGroup.position.y = 0.52 + Math.sin(time * 1.35) * 0.065;
      browserGroup.rotation.y = -0.18 + Math.sin(time * 0.7) * 0.07 + (progress - 0.5) * 0.22;

      codeGroup.position.x = -1.42 - easeOut * 0.38;
      codeGroup.position.y = 1.0 + Math.cos(time * 1.5) * 0.055;

      baseRing.rotation.z = time * 0.22;
      packets.forEach((p) => p.curve.getPointAt((time * p.speed + p.offset) % 1, p.mesh.position));

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

/* ========================================================================= */
/* STAGE 02 — CONNECTED SYSTEMS                                              */
/* ERP, CRM, Website & Mobile modules lock into orbit around central hub     */
/* ========================================================================= */
function buildStage02Connected(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);

  // Central glowing Integration Hub
  const hubGroup = new THREE.Group();
  const hubCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 1), M.chassis);
  const hubInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), M.orangeGlow);
  const hubRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 12, 36), M.orangeGlow);
  const hubRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.025, 12, 36), M.cyanGlow);
  hubRing1.rotation.x = Math.PI / 2.2;
  hubRing2.rotation.x = Math.PI / 3;
  hubRing2.rotation.y = Math.PI / 4;
  hubGroup.add(hubCore, hubInner, hubRing1, hubRing2);
  hubGroup.position.set(0, 0.1, 0);
  group.add(hubGroup);

  // Base platform ring
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.022, 10, 48), M.cyanGlow);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -1.35;
  group.add(floorRing);

  // 4 Independent Business Modules: ERP, CRM, WEB, APP
  const moduleSpecs: Array<{
    variant: "erp" | "crm" | "web" | "app";
    angle: number;
    yOffset: number;
    accentMat: THREE_TYPE.MeshStandardMaterial;
  }> = [
    { variant: "erp", angle: Math.PI * 0.25, yOffset: 0.45, accentMat: M.orangeGlow },
    { variant: "crm", angle: Math.PI * 0.75, yOffset: -0.25, accentMat: M.cyanGlow },
    { variant: "web", angle: Math.PI * 1.25, yOffset: 0.55, accentMat: M.emeraldGlow },
    { variant: "app", angle: Math.PI * 1.75, yOffset: -0.2, accentMat: M.purpleGlow },
  ];

  const modules: Array<{ group: THREE_TYPE.Group; angle: number; yOffset: number }> = [];
  const packets: PacketTrack[] = [];

  moduleSpecs.forEach((spec, idx) => {
    const mod = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.98, 0.14), M.trim);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.42, 0.9),
      new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, spec.variant) })
    );
    screen.position.z = 0.075;

    // Back glow rim
    const backGlow = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 0.16), spec.accentMat);
    backGlow.position.y = -0.49;

    mod.add(box, screen, backGlow);
    group.add(mod);
    modules.push({ group: mod, angle: spec.angle, yOffset: spec.yOffset });

    // Arched bridge curve to central hub
    const tx = Math.cos(spec.angle) * 2.45;
    const tz = Math.sin(spec.angle) * 2.45;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, 0),
      new THREE.Vector3(tx * 0.5, spec.yOffset * 0.5 - 0.55, tz * 0.5),
      new THREE.Vector3(tx, spec.yOffset, tz),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.024, 8, false), idx % 2 === 0 ? M.tubeOrange : M.tubeCyan));

    // Bidirectional luminous data packets
    for (let k = 0; k < 2; k++) {
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), spec.accentMat);
      group.add(pMesh);
      packets.push({
        curve,
        mesh: pMesh,
        speed: 0.42 + idx * 0.05,
        offset: k * 0.5 + idx * 0.17,
        reverse: k === 1,
      });
    }
  });

  return {
    group,
    cameraBase: { radius: 8.2, y: 2.35, startAngle: -0.2, sweep: 0.9 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.2)), 3);

      hubCore.rotation.y = time * 0.55;
      hubCore.rotation.x = Math.sin(time * 0.4) * 0.2;
      hubInner.rotation.y = -time * 1.1;
      hubRing1.rotation.z = time * 0.8;
      hubRing2.rotation.z = -time * 0.65;
      hubGroup.position.y = 0.1 + Math.sin(time * 1.4) * 0.08;

      // Modules glide from outer ring into precise locked orbit around the hub
      const orbitDist = 3.55 - easeOut * 1.1;
      modules.forEach((m, i) => {
        const dynamicAngle = m.angle + Math.sin(time * 0.35 + i) * 0.08;
        m.group.position.set(
          Math.cos(dynamicAngle) * orbitDist,
          m.yOffset + Math.sin(time * 1.5 + i * 1.4) * 0.09,
          Math.sin(dynamicAngle) * orbitDist
        );
        m.group.lookAt(0, m.yOffset, 6);
      });

      floorRing.rotation.z = -time * 0.18;
      packets.forEach((p) => {
        const raw = (time * p.speed + p.offset) % 1;
        const t = p.reverse ? 1 - raw : raw;
        p.curve.getPointAt(t, p.mesh.position);
      });

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

/* ========================================================================= */
/* STAGE 03 — CUSTOM WORKFLOWS                                               */
/* Interlocking rotating 3D gears + workflow cards + branching request flow  */
/* ========================================================================= */
function buildStage03Workflows(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);

  // 3 Real Extruded 3D Interlocking Gears
  const gearLarge = new THREE.Group();
  gearLarge.add(new THREE.Mesh(createGearGeometry(THREE, 1.18, 0.42, 12, 0.28), M.chassis));
  const gearLargeRim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 10, 32), M.orangeGlow);
  gearLargeRim.position.z = 0.16;
  gearLarge.add(gearLargeRim);
  gearLarge.position.set(-1.35, -0.1, -0.35);
  group.add(gearLarge);

  const gearMid = new THREE.Group();
  gearMid.add(new THREE.Mesh(createGearGeometry(THREE, 0.84, 0.28, 10, 0.26), M.trim));
  const gearMidRim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 10, 28), M.cyanGlow);
  gearMidRim.position.z = 0.15;
  gearMid.add(gearMidRim);
  gearMid.position.set(0.38, -0.58, -0.35);
  group.add(gearMid);

  const gearSmall = new THREE.Group();
  gearSmall.add(new THREE.Mesh(createGearGeometry(THREE, 0.66, 0.22, 8, 0.24), M.chassis));
  const gearSmallRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.028, 10, 24), M.emeraldGlow);
  gearSmallRim.position.z = 0.14;
  gearSmall.add(gearSmallRim);
  gearSmall.position.set(-0.28, 1.02, -0.35);
  group.add(gearSmall);

  // Decision Diamond Router Node
  const routerNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), M.orangeGlow);
  routerNode.position.set(0.25, 0.25, 0.72);
  group.add(routerNode);

  // Floating Workflow Module Cards (Approval, Billing, Reports)
  const cardDefs: Array<{ variant: "approval" | "billing" | "reports"; pos: [number, number, number] }> = [
    { variant: "approval", pos: [-2.15, 0.88, 0.82] },
    { variant: "billing", pos: [2.15, 0.92, 0.75] },
    { variant: "reports", pos: [2.15, -0.58, 0.85] },
  ];
  const cards: THREE_TYPE.Group[] = [];
  cardDefs.forEach((cd) => {
    const card = new THREE.Group();
    card.add(new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.92, 0.08), M.trim));
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 0.84),
      new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, cd.variant) })
    );
    face.position.z = 0.046;
    card.add(face);
    card.position.set(...cd.pos);
    group.add(card);
    cards.push(card);
  });

  // Branching Workflow Request Pipelines (Incoming -> Decision Node -> Upper & Lower Branches)
  const branchCurves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.15, 0.88, 0.8),
      new THREE.Vector3(-0.95, 0.6, 0.76),
      new THREE.Vector3(0.25, 0.25, 0.72),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.25, 0.25, 0.72),
      new THREE.Vector3(1.18, 0.72, 0.74),
      new THREE.Vector3(2.15, 0.92, 0.75),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.25, 0.25, 0.72),
      new THREE.Vector3(1.18, -0.32, 0.79),
      new THREE.Vector3(2.15, -0.58, 0.85),
    ]),
  ];

  const packets: PacketTrack[] = [];
  branchCurves.forEach((curve, idx) => {
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.028, 8, false), idx === 0 ? M.tubeOrange : M.tubeCyan));
    for (let k = 0; k < 2; k++) {
      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 12, 12),
        idx === 0 ? M.orangeGlow : idx === 1 ? M.cyanGlow : M.emeraldGlow
      );
      group.add(pMesh);
      packets.push({ curve, mesh: pMesh, speed: 0.45, offset: k * 0.5 + idx * 0.16 });
    }
  });

  return {
    group,
    cameraBase: { radius: 8.1, y: 1.85, startAngle: -0.25, sweep: 0.58 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.2)), 3);

      // Synchronized interlocking gear rotation (plus scroll torque boost!)
      const spin = time * 0.75 + progress * 2.4;
      gearLarge.rotation.z = spin;
      gearMid.rotation.z = -spin * 1.2 + 0.3;
      gearSmall.rotation.z = -spin * 1.5 + 0.18;

      // Subtle Z assembly on gears
      gearLarge.position.z = -0.85 + easeOut * 0.5;
      gearMid.position.z = -0.95 + easeOut * 0.6;
      gearSmall.position.z = -0.8 + easeOut * 0.45;

      // Router diamond spins briskly
      routerNode.rotation.y = time * 1.6;
      routerNode.rotation.x = time * 0.9;

      // Workflow cards slide into place
      cards.forEach((c, i) => {
        const base = cardDefs[i].pos;
        const dir = i === 0 ? -1 : 1;
        c.position.x = base[0] + dir * (1 - easeOut) * 1.1;
        c.position.y = base[1] + Math.sin(time * 1.5 + i * 1.1) * 0.07;
        c.rotation.y = (i === 0 ? 0.22 : -0.22) + Math.sin(time * 0.7 + i) * 0.05;
      });

      packets.forEach((p) => p.curve.getPointAt((time * p.speed + p.offset) % 1, p.mesh.position));

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

/* ========================================================================= */
/* STAGE 04 — INTELLIGENT AUTOMATION                                         */
/* Incoming data → processing unit → connected workflow modules → decision   */
/* gate → structured outputs, carried on a belt by animated data packets.    */
/* ========================================================================= */
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function buildStage04Automation(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);
  const BELT_TOP = -0.42;
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  // Ground plate with a fine orange edge
  const plate = new THREE.Mesh(new THREE.BoxGeometry(9.9, 0.14, 3.5), M.plinth);
  plate.position.set(0, -0.99, 0);
  group.add(plate);
  [-1, 1].forEach((s) => {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(9.9, 0.026, 0.026), M.orangeGlow);
    edge.position.set(0, -0.915, s * 1.75);
    group.add(edge);
  });

  /* ---- Path definitions: shared trunk, then an approve / review fork ---- */
  const trunkPts = [
    V(-4.35, -0.8, 0.3), V(-3.7, -0.62, 0.12), V(-3.0, BELT_TOP, 0.02), V(-2.3, BELT_TOP, 0),
    V(-0.8, BELT_TOP, 0), V(0.5, BELT_TOP, 0), V(1.95, BELT_TOP, 0),
  ];
  const branchPts = (s: number) => [V(1.95, BELT_TOP, 0), V(2.55, BELT_TOP, s * 0.42), V(3.1, BELT_TOP, s * 1.0), V(3.62, BELT_TOP, s * 1.02)];
  const trunk = new THREE.CatmullRomCurve3(trunkPts);
  const branchA = new THREE.CatmullRomCurve3(branchPts(-1));
  const branchB = new THREE.CatmullRomCurve3(branchPts(1));
  const lenT = trunk.getLength();
  const lenB = branchA.getLength();
  const F = lenT / (lenT + lenB);

  // Conveyor: a tube squashed flat (baked into the geometry).
  const buildBelt = (pts: THREE_TYPE.Vector3[]) => {
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((v) => v.clone().add(V(0, -0.1, 0)))), 56, 0.14, 6, false);
    const pos = geo.getAttribute("position") as THREE_TYPE.BufferAttribute;
    const c = new THREE.CatmullRomCurve3(pts.map((v) => v.clone().add(V(0, -0.1, 0))));
    for (let i = 0; i < pos.count; i++) {
      // squash vertices vertically toward the curve's local height (approx: use nearest sample by index)
      const ring = Math.floor(i / 7);
      const centre = c.getPointAt(Math.min(1, ring / 56));
      pos.setY(i, centre.y + (pos.getY(i) - centre.y) * 0.36);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, M.chassis);
  };
  group.add(buildBelt(trunkPts.slice(2)));
  group.add(buildBelt(branchPts(-1)));
  group.add(buildBelt(branchPts(1)));
  [trunkPts.slice(2), branchPts(-1), branchPts(1)].forEach((pts) => {
    const groove = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((v) => v.clone().add(V(0, -0.046, 0)))), 56, 0.014, 6, false),
      M.tubeOrange
    );
    group.add(groove);
  });

  /* ---- Incoming data: a loose pile of mismatched records ---- */
  const rawMat = [0xd9a066, 0xece3d8, 0x7a7a84, 0xff8a3d].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.15 })
  );
  const pile: Array<{ mesh: THREE_TYPE.Mesh; base: number; ph: number }> = [];
  for (let i = 0; i < 11; i++) {
    const w = 0.16 + ((i * 37) % 13) / 60;
    const h = 0.1 + ((i * 53) % 11) / 70;
    const d = 0.14 + ((i * 29) % 9) / 60;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rawMat[i % 4]);
    const px = -4.75 + ((i * 7) % 5) * 0.22 + (i % 2) * 0.08;
    const pz = -0.8 + ((i * 11) % 7) * 0.26;
    const py = -0.92 + h / 2 + (i > 6 ? 0.12 : 0);
    m.position.set(px, py, pz);
    m.rotation.set(((i * 13) % 7) * 0.08, ((i * 19) % 9) * 0.35, ((i * 5) % 5) * 0.06);
    group.add(m);
    pile.push({ mesh: m, base: py, ph: i * 0.9 });
  }

  /* ---- Processing unit: an open tunnel through a graphite housing ---- */
  const proc = new THREE.Group();
  proc.position.set(-1.55, 0, 0);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 1.5), M.chassis);
  top.position.y = 0.41;
  const wallF = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.52, 0.55), M.chassis);
  wallF.position.set(0, -0.3, 0.475);
  const wallB = wallF.clone();
  wallB.position.z = -0.475;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.05, 1.56), M.trim);
  lid.position.y = 0.88;
  proc.add(top, wallF, wallB, lid);

  const frameMats: THREE_TYPE.MeshStandardMaterial[] = [];
  [-0.76, 0.76].forEach((fx) => {
    const fm = M.orangeGlow.clone();
    frameMats.push(fm);
    const bars: Array<[number, number, number, number, number]> = [
      [0.03, 0.03, 0.46, 0, -0.04], [0.03, 0.03, 0.46, 0, -0.5],
      [0.03, 0.46, 0.03, 0.2, -0.27], [0.03, 0.46, 0.03, -0.2, -0.27],
    ];
    bars.forEach(([bx, by, bz, oz, oy]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bx, by, bz), fm);
      b.position.set(fx, oy, oz);
      proc.add(b);
    });
  });
  // Face: a readable "rules running" panel + status lights
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.52),
    new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, "code") })
  );
  panel.position.set(0, 0.5, 0.756);
  proc.add(panel);
  const procLeds: THREE_TYPE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), M.orangeGlow.clone());
    led.position.set(-0.4 + i * 0.2, 0.12, 0.76);
    proc.add(led);
    procLeds.push(led);
  }
  // Sorting rotor on the roof
  const rotor = new THREE.Group();
  rotor.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), M.trim));
  for (let i = 0; i < 8; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.05), M.trim);
    fin.position.set(Math.cos((i / 8) * Math.PI * 2) * 0.3, 0, Math.sin((i / 8) * Math.PI * 2) * 0.3);
    fin.rotation.y = -(i / 8) * Math.PI * 2;
    rotor.add(fin);
  }
  const rotorRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 8, 40), M.orangeGlow);
  rotorRing.rotation.x = Math.PI / 2;
  rotor.add(rotorRing);
  rotor.position.set(0, 1.02, 0);
  proc.add(rotor);
  group.add(proc);

  /* ---- Connected workflow stations along the belt ---- */
  const stationDefs: Array<{ x: number; variant: "approval" | "billing" | "reports" }> = [
    { x: -0.2, variant: "approval" },
    { x: 0.55, variant: "billing" },
    { x: 1.25, variant: "reports" },
  ];
  const stations: Array<{ g: THREE_TYPE.Group; x: number; accent: THREE_TYPE.MeshStandardMaterial }> = [];
  stationDefs.forEach((s) => {
    const g = new THREE.Group();
    [-0.3, 0.3].forEach((z) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), M.trim);
      leg.position.set(0, -0.2, z);
      g.add(leg);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.7), M.trim);
    beam.position.y = 0.1;
    g.add(beam);
    const accent = M.orangeGlow.clone();
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.5), accent);
    strip.position.y = 0.146;
    g.add(strip);
    const card = new THREE.Group();
    card.add(new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.46, 0.08), M.trim));
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(0.6, 0.4),
      new THREE.MeshBasicMaterial({ map: createUICanvasTexture(THREE, s.variant) })
    );
    face.position.z = 0.046;
    card.add(face);
    card.position.set(0, 0.46, 0);
    g.add(card);
    g.position.set(s.x, 0, 0);
    group.add(g);
    stations.push({ g, x: s.x, accent });
  });
  // Overhead link joining the modules to each other and to the decision gate
  const linkCurve = new THREE.CatmullRomCurve3([V(-0.2, 0.46, 0), V(0.55, 0.52, 0), V(1.25, 0.52, 0), V(1.95, 0.4, 0)]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(linkCurve, 32, 0.016, 6, false), M.tubeCyan));
  const linkPackets: THREE_TYPE.Mesh[] = [];
  for (let k = 0; k < 3; k++) {
    const lp = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), M.amberGlow);
    group.add(lp);
    linkPackets.push(lp);
  }

  /* ---- Decision gate ---- */
  const gate = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 0.06), M.trim);
  post.position.y = -0.05;
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), M.orangeGlow);
  diamond.position.y = 0.46;
  const flapGeo = new THREE.BoxGeometry(0.5, 0.09, 0.045);
  flapGeo.translate(0.25, 0, 0);
  const flap = new THREE.Mesh(flapGeo, M.amberGlow);
  flap.position.y = BELT_TOP + 0.1;
  gate.add(post, diamond, flap);
  gate.position.set(1.95, 0, 0);
  group.add(gate);

  /* ---- Structured outputs ---- */
  const slabMat = new THREE.MeshStandardMaterial({ color: 0xf4e8dc, emissive: 0xffb677, emissiveIntensity: 0.16, roughness: 0.45, metalness: 0.1 });
  const slabMatReview = new THREE.MeshStandardMaterial({ color: 0xffa04a, emissive: 0xff5a00, emissiveIntensity: 0.22, roughness: 0.45, metalness: 0.1 });
  const tray = (z: number, count: number, mat: THREE_TYPE.MeshStandardMaterial) => {
    const t = new THREE.Group();
    t.add(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.9), M.chassis));
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.03, 0.03), M.orangeGlow);
    rim.position.set(0, 0.07, 0.45);
    t.add(rim);
    const slabs: THREE_TYPE.Mesh[] = [];
    for (let i = 0; i < count; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.07, 0.54), mat);
      s.position.set(((i % 2) - 0.5) * 0.02, 0.1 + i * 0.085, 0);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.074, 0.06), M.orangeGlow);
      stripe.position.set(0, 0, 0.2);
      s.add(stripe);
      t.add(s);
      slabs.push(s);
    }
    t.position.set(4.18, -0.5, z);
    group.add(t);
    return { t, slabs };
  };
  const trayA = tray(-1.02, 6, slabMat);
  const trayB = tray(1.02, 3, slabMatReview);

  /* ---- Data packets ---- */
  const N = 12;
  const packetGeo = new THREE.BoxGeometry(1, 1, 1);
  const finalOk = new THREE.Color(0xf4e8dc);
  const finalReview = new THREE.Color(0xffa04a);
  const rawCols = [0xd9a066, 0xece3d8, 0x7a7a84, 0xff8a3d].map((c) => new THREE.Color(c));
  const tmpCol = new THREE.Color();
  const tmpV = new THREE.Vector3();
  const rnd = (i: number, k: number) => {
    const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  const packets = Array.from({ length: N }, (_, i) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0xd9a066, emissive: 0xff5a00, emissiveIntensity: 0, roughness: 0.5, metalness: 0.12 });
    const mesh = new THREE.Mesh(packetGeo, mat);
    group.add(mesh);
    return {
      mesh, mat, i,
      review: i % 3 === 2,
      raw: rawCols[i % 4],
      rw: 0.19 + rnd(i, 1) * 0.12, rh: 0.15 + rnd(i, 2) * 0.1, rd: 0.17 + rnd(i, 3) * 0.1,
      sx: rnd(i, 4) - 0.5, sy: rnd(i, 5), sz: (rnd(i, 6) - 0.5) * 2,
      tx: 1 + rnd(i, 7) * 1.6, ty: 1 + rnd(i, 8) * 1.4, tz: 1 + rnd(i, 9) * 1.8,
    };
  });
  const FINAL_W = 0.34, FINAL_H = 0.085, FINAL_D = 0.25;
  const SPEED = 0.092;

  return {
    group,
    cameraBase: { radius: 8.6, y: 5.6, startAngle: -0.45, sweep: 0.5, halfW: 5.15 },
    update: (time, progress, visibility) => {
      const e = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.25)), 3);

      // Assembly driven by scroll (reversible)
      proc.position.y = -(1 - e) * 1.0;
      stations.forEach((s, i) => {
        s.g.position.y = (1 - Math.min(1, Math.max(0, e * 1.3 - i * 0.12))) * (0.9 + i * 0.2);
      });
      trayA.slabs.forEach((s, i) => s.scale.y = Math.max(0.001, smoothstep(i / 9, i / 9 + 0.4, e)));
      trayB.slabs.forEach((s, i) => s.scale.y = Math.max(0.001, smoothstep(i / 5, i / 5 + 0.4, e)));
      trayA.t.position.x = 4.18 + (1 - e) * 0.8;
      trayB.t.position.x = 4.18 + (1 - e) * 0.8;

      // Independent ambient motion
      rotor.rotation.y = time * 1.2;
      rotorRing.rotation.z = time * 0.6;
      diamond.rotation.y = time * 1.5;
      diamond.position.y = 0.46 + Math.sin(time * 1.6) * 0.04;
      flap.rotation.y = Math.sin(time * 1.1) * 0.55;
      pile.forEach((p) => {
        p.mesh.position.y = p.base + Math.sin(time * 1.3 + p.ph) * 0.012;
      });
      procLeds.forEach((led, i) => {
        (led.material as THREE_TYPE.MeshStandardMaterial).emissiveIntensity = 0.5 + 1.6 * Math.abs(Math.sin(time * 3 + i * 0.9));
      });
      linkPackets.forEach((lp, k) => linkCurve.getPointAt((time * 0.3 + k / 3) % 1, lp.position));

      // Packets travel one continuous path and are re-shaped by the processing unit
      let glowIn = 0;
      let glowOut = 0;
      const stationGlow = [0, 0, 0];
      packets.forEach((p) => {
        const u = (time * SPEED + p.i / N) % 1;
        const onTrunk = u < F;
        const curve = onTrunk ? trunk : p.review ? branchB : branchA;
        curve.getPointAt(onTrunk ? u / F : (u - F) / (1 - F), tmpV);
        const x = tmpV.x;
        const b = smoothstep(-2.35, -0.9, x);
        const rv = p.review ? smoothstep(1.95, 2.7, x) : 0;
        const scatter = 1 - smoothstep(-4.3, -2.9, x);
        const appear = smoothstep(0, 0.03, u) * (1 - smoothstep(0.955, 0.99, u));

        const sx = (p.rw + (FINAL_W - p.rw) * b) * appear;
        const sy = (p.rh + (FINAL_H - p.rh) * b) * appear;
        const sz = (p.rd + (FINAL_D - p.rd) * b) * appear;
        p.mesh.scale.set(Math.max(sx, 0.0001), Math.max(sy, 0.0001), Math.max(sz, 0.0001));
        p.mesh.position.set(
          tmpV.x + p.sx * scatter * 0.5,
          tmpV.y + sy / 2 + p.sy * scatter * 0.22,
          tmpV.z + p.sz * scatter * 0.55
        );
        const tumble = (1 - b) * time;
        p.mesh.rotation.set(tumble * p.tx * 0.8, tumble * p.ty * 0.6 + p.i, tumble * p.tz * 0.7);
        if (b >= 0.999) p.mesh.rotation.set(0, 0, 0);

        tmpCol.copy(p.raw).lerp(p.review ? finalReview : finalOk, b);
        p.mat.color.copy(tmpCol);
        p.mat.emissiveIntensity = 0.04 + 0.34 * b + rv * 0.2;

        glowIn = Math.max(glowIn, Math.exp(-Math.pow((x + 2.3) / 0.4, 2)));
        glowOut = Math.max(glowOut, Math.exp(-Math.pow((x + 0.8) / 0.4, 2)));
        stations.forEach((s, si) => {
          stationGlow[si] = Math.max(stationGlow[si], Math.exp(-Math.pow((x - s.x) / 0.32, 2)));
        });
      });
      frameMats[0].emissiveIntensity = 0.6 + 2.0 * glowIn;
      frameMats[1].emissiveIntensity = 0.6 + 2.0 * glowOut;
      stations.forEach((s, si) => (s.accent.emissiveIntensity = 0.5 + 2.2 * stationGlow[si]));

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

/* ========================================================================= */
/* STAGE 05 — FINAL INFRASTRUCTURE                                           */
/* A deployed platform core. The four earlier systems (built by the other    */
/* stage controllers) dock around it on pads and are wired to it.            */
/* ========================================================================= */
export const SATELLITE_LAYOUT: Array<{ x: number; z: number; scale: number; y: number; yaw: number }> = [
  { x: -3.55, z: 2.25, scale: 0.52, y: -0.15, yaw: 0.3 }, // engineering
  { x: -3.55, z: -2.25, scale: 0.42, y: -0.43, yaw: 0.2 }, // connected systems
  { x: 3.55, z: -2.25, scale: 0.5, y: -0.29, yaw: -0.2 }, // workflows
  { x: 3.55, z: 2.25, scale: 0.34, y: -0.65, yaw: -0.3 }, // automation
];

function buildStage05Infrastructure(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const PAD_Y = -1.06;

  // Foundation disc + integration loop that passes through every pad
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 5.4, 0.05, 72), M.plinth);
  disc.position.y = PAD_Y - 0.08;
  group.add(disc);
  const loopR = Math.hypot(SATELLITE_LAYOUT[0].x, SATELLITE_LAYOUT[0].z);
  const loop = new THREE.Mesh(new THREE.TorusGeometry(loopR, 0.02, 8, 120), M.orangeGlow);
  loop.rotation.x = Math.PI / 2;
  loop.position.y = PAD_Y + 0.02;
  group.add(loop);

  // Pads for the four docked systems
  SATELLITE_LAYOUT.forEach((s) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.78, 0.1, 6), M.plinth);
    pad.position.set(s.x, PAD_Y - 0.02, s.z);
    group.add(pad);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.024, 8, 6), M.amberGlow);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(s.x, PAD_Y + 0.04, s.z);
    group.add(rim);
  });

  // Platform core: server racks, databases and cloud tier
  const core = new THREE.Group();
  core.scale.setScalar(0.82);
  core.position.y = 0.06;
  group.add(core);
  const corePad = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.55, 0.1, 6), M.plinth);
  corePad.position.y = PAD_Y - 0.02;
  group.add(corePad);
  const coreRim = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.03, 8, 6), M.orangeGlow);
  coreRim.rotation.x = Math.PI / 2;
  coreRim.position.y = PAD_Y + 0.04;
  group.add(coreRim);

  const rackBlades: Array<{ mesh: THREE_TYPE.Group; side: number; idx: number }> = [];
  const rackLeds: THREE_TYPE.Mesh[] = [];
  [-1.55, 1.55].forEach((xPos, sideIdx) => {
    const side = sideIdx === 0 ? -1 : 1;
    for (let i = 0; i < 5; i++) {
      const blade = new THREE.Group();
      blade.add(new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.98), M.chassis));
      const face = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.045, 0.04), sideIdx === 0 ? M.orangeGlow : M.cyanGlow);
      face.position.set(-0.18, 0, 0.5);
      blade.add(face);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), M.emeraldGlow.clone());
      led.position.set(0.38, 0, 0.5);
      blade.add(led);
      rackLeds.push(led);
      blade.position.set(xPos, -1.2 + i * 0.36, -0.2);
      core.add(blade);
      rackBlades.push({ mesh: blade, side, idx: i });
    }
  });

  const dbs: THREE_TYPE.Group[] = [];
  [-0.52, 0.52].forEach((x, k) => {
    const db = new THREE.Group();
    db.add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.72, 24), M.trim));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.028, 10, 24), k === 0 ? M.cyanGlow : M.emeraldGlow);
    ring.rotation.x = Math.PI / 2;
    db.add(ring);
    db.position.set(x, -1.05, 0.75);
    core.add(db);
    dbs.push(db);
  });

  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xfff1e4, emissive: 0xffc79a, emissiveIntensity: 0.4, roughness: 0.3, metalness: 0.25, transparent: true, opacity: 0.9,
  });
  ([[0, 0.15, 0, 0.55], [-0.58, -0.02, 0.05, 0.42], [0.58, -0.02, -0.05, 0.44], [-0.28, 0.26, -0.18, 0.36], [0.32, 0.22, 0.16, 0.34]] as const).forEach(
    ([x, y, z, r]) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), cloudMat);
      s.position.set(x, y, z);
      cloudGroup.add(s);
    }
  );
  core.add(cloudGroup);
  // Core links: racks → cloud
  const coreCurves = [
    new THREE.CatmullRomCurve3([V(-1.55, 0.25, -0.2), V(-0.85, 1.05, 0.1), V(0, 1.35, 0)]),
    new THREE.CatmullRomCurve3([V(1.55, 0.25, -0.2), V(0.85, 1.05, 0.1), V(0, 1.35, 0)]),
    new THREE.CatmullRomCurve3([V(-0.52, -0.7, 0.75), V(0, -0.5, 0.9), V(0.52, -0.7, 0.75)]),
  ];
  const packets: PacketTrack[] = [];
  coreCurves.forEach((curve, idx) => {
    core.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 8, false), idx === 2 ? M.tubeCyan : M.tubeOrange));
    const pm = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), idx === 2 ? M.emeraldGlow : M.orangeGlow);
    core.add(pm);
    packets.push({ curve, mesh: pm, speed: 0.46, offset: idx * 0.2, reverse: idx === 1 });
  });

  // Wires from the core to each docked system, with data moving both ways
  const hubPoint = V(0, 0.65, 0);
  const linkCurves = SATELLITE_LAYOUT.map((s) => {
    const end = V(s.x * 0.8, 0.25, s.z * 0.8);
    return new THREE.CatmullRomCurve3([hubPoint.clone(), V(s.x * 0.45, 1.0, s.z * 0.45), end]);
  });
  linkCurves.forEach((curve, idx) => {
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.03, 8, false), idx % 2 === 0 ? M.tubeOrange : M.tubeCyan));
    for (let k = 0; k < 2; k++) {
      const pm = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), k === 0 ? M.orangeGlow : M.cyanGlow);
      group.add(pm);
      packets.push({ curve, mesh: pm, speed: 0.34, offset: k * 0.5 + idx * 0.13, reverse: k === 1 });
    }
  });

  return {
    group,
    cameraBase: { radius: 9.6, y: 5.0, startAngle: -0.3, sweep: 0.6, halfW: 5.4 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.2)), 3);

      rackBlades.forEach(({ mesh, side, idx }) => {
        const baseY = -1.12 + idx * 0.36;
        mesh.position.y = baseY + (idx - 2) * 0.25 * (1 - easeOut) + Math.sin(time * 1.4 + idx) * 0.02;
        mesh.position.x = side * (1.55 + (1 - easeOut) * 0.65);
      });
      rackLeds.forEach((led, idx) => {
        (led.material as THREE_TYPE.MeshStandardMaterial).emissiveIntensity = 0.5 + 1.5 * Math.abs(Math.sin(time * 3.4 + idx * 0.7));
      });
      dbs.forEach((db, k) => (db.rotation.y = (k === 0 ? 1 : -1) * time * 0.7));
      cloudGroup.scale.setScalar(0.65 + easeOut * 0.45);
      cloudGroup.position.set(0, 1.25 + easeOut * 0.3 + Math.sin(time * 1.3) * 0.08, 0);
      cloudGroup.rotation.y = Math.sin(time * 0.5) * 0.2;
      loop.rotation.z = time * 0.1;

      packets.forEach((p) => {
        const raw = (time * p.speed + p.offset) % 1;
        p.curve.getPointAt(p.reverse ? 1 - raw : raw, p.mesh.position);
      });

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

const TAN_HALF_FOV = Math.tan((40 * Math.PI) / 360);

export function TechnologyStack3D({
  activeStage,
  stageProgress,
  overallProgress,
  progressRef,
  prefersReducedMotion = false,
  safeLeftPx = 0,
  onWebGLFallback,
  onReady,
}: TechnologyStack3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeStage, stageProgress, overallProgress, prefersReducedMotion, safeLeftPx });
  const progressRefHolder = useRef(progressRef);
  const onReadyRef = useRef(onReady);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    stateRef.current = { activeStage, stageProgress, overallProgress, prefersReducedMotion, safeLeftPx };
    progressRefHolder.current = progressRef;
    onReadyRef.current = onReady;
  }, [activeStage, stageProgress, overallProgress, prefersReducedMotion, safeLeftPx, progressRef, onReady]);

  useEffect(() => {
    if (prefersReducedMotion || webglFailed) return;
    const container = hostRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = typeof document === "undefined" ? true : !document.hidden;
    let cleanupFn: (() => void) | null = null;
    let startLoopFn: (() => void) | null = null;
    let stopLoopFn: (() => void) | null = null;

    const syncLoop = () => {
      if (isVisible && isTabVisible) {
        startLoopFn?.();
      } else {
        stopLoopFn?.();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    import("three")
      .then((THREE) => {
        if (disposed || !container) return;

        let renderer: THREE_TYPE.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          });
        } catch {
          setWebglFailed(true);
          onWebGLFallback?.();
          return;
        }

        const isMobile = window.innerWidth < 768;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.26;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.innerHTML = "";
        container.appendChild(renderer.domElement);
        // If the GPU context is lost (backgrounded mobile tab, driver reset) fall back to the still poster.
        const onContextLost = (ev: Event) => {
          ev.preventDefault();
          if (disposed) return;
          setWebglFailed(true);
          onWebGLFallback?.();
        };
        renderer.domElement.addEventListener("webglcontextlost", onContextLost);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0b0b0f, 0.03);

        const camera = new THREE.PerspectiveCamera(40, 1672 / 941, 0.1, 60);
        camera.position.set(0.4, 2.2, 8.0);

        // Rich Studio Lighting
        scene.add(new THREE.HemisphereLight(0xf5f1ec, 0x17171c, 1.15));

        const keyLight = new THREE.DirectionalLight(0xfff4e8, 2.35);
        keyLight.position.set(5, 8, 6);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xe9e4dd, 1.0);
        rimLight.position.set(-5, 4, -5);
        scene.add(rimLight);

        const orangeLight = new THREE.PointLight(0xff5a00, 20, 20, 1.4);
        orangeLight.position.set(-3.5, 2.4, 3.2);
        scene.add(orangeLight);

        const coolLight = new THREE.PointLight(0xfff1e4, 16, 20, 1.4);
        coolLight.position.set(4.0, 1.8, -2.5);
        scene.add(coolLight);

        // Perspective grid floor
        const grid = new THREE.GridHelper(20, 26, 0xff5a00, 0x2a2a30);
        grid.position.y = -1.78;
        const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
        gridMats.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.25;
        });
        scene.add(grid);

        // Ambient floating depth dust
        const particleCount = isMobile ? 32 : 72;
        const pPositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          pPositions[i * 3] = (Math.random() - 0.5) * 12;
          pPositions[i * 3 + 1] = (Math.random() - 0.4) * 5.8;
          pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
        const particles = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ color: 0xff8a3d, size: 0.045, transparent: true, opacity: 0.48 })
        );
        scene.add(particles);

        // Lazy-build the 5 distinct 3D scenes on demand (stage 0 immediately, next stage on idle)
        const stageBuilders = [
          buildStage01Engineering,
          buildStage02Connected,
          buildStage03Workflows,
          buildStage04Automation,
          buildStage05Infrastructure,
        ];
        const stages: Array<StageController | null> = [null, null, null, null, null];
        let idleTimer: number | null = null;

        const ensureStage = (idx: number): StageController => {
          const clamped = Math.max(0, Math.min(stageBuilders.length - 1, idx));
          const existing = stages[clamped];
          if (existing) return existing;
          const built = stageBuilders[clamped](THREE);
          built.group.visible = clamped === stateRef.current.activeStage;
          scene.add(built.group);
          stages[clamped] = built;
          return built;
        };

        const schedulePreload = (nextIdx: number) => {
          if (disposed || nextIdx < 0 || nextIdx >= stageBuilders.length || stages[nextIdx]) return;
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
            idleTimer = null;
          }
          idleTimer = window.setTimeout(() => {
            idleTimer = null;
            if (!disposed && !stages[nextIdx]) {
              ensureStage(nextIdx);
            }
          }, 180);
        };

        const initialStage = ensureStage(stateRef.current.activeStage);
        schedulePreload(stateRef.current.activeStage + 1);

        const sizeRef = { w: 1, h: 1 };
        let appliedSafe = -1;
        // Push the scene to the right of the text column without changing perspective.
        const applyView = () => {
          // Centre the scene in the free space to the right of the text column.
          const safe = Math.min(stateRef.current.safeLeftPx, sizeRef.w * 0.7);
          if (safe !== appliedSafe) {
            appliedSafe = safe;
            if (safe > 0) camera.setViewOffset(sizeRef.w, sizeRef.h, -safe / 2, 0, sizeRef.w, sizeRef.h);
            else camera.clearViewOffset();
            camera.updateProjectionMatrix();
          }
        };
        const resize = () => {
          if (!container) return;
          const w = Math.max(container.clientWidth, 1);
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          sizeRef.w = w;
          sizeRef.h = h;
          appliedSafe = -1;
          applyView();
          renderer.setSize(w, h, false);
        };
        resize();

        const ro = new ResizeObserver(resize);
        ro.observe(container);

        const clock = new THREE.Clock();
        const visWeights = stageBuilders.map((_, i) => (i === stateRef.current.activeStage ? 1 : 0));
        let smoothedProgress =
          progressRefHolder.current?.current.stageProgress ?? stateRef.current.stageProgress;
        let currentCamRadius = initialStage.cameraBase.radius;
        let currentCamY = initialStage.cameraBase.y;
        let lastPreparedStage = stateRef.current.activeStage;
        const summaryW = [0, 0, 0, 0];
        let currentCamAngle = initialStage.cameraBase.startAngle;
        let frameCount = 0;
        let frameAccum = 0;
        let dprNow = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
        let notifiedReady = false;

        const stopLoop = () => {
          if (rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        };

        const animate = () => {
          if (disposed || !isVisible || !isTabVisible) {
            rafId = 0;
            return;
          }
          rafId = requestAnimationFrame(animate);

          const dt = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.elapsedTime;
          const targetStage = stateRef.current.activeStage;
          const targetProg =
            progressRefHolder.current?.current.stageProgress ?? stateRef.current.stageProgress;

          if (!stages[targetStage]) {
            ensureStage(targetStage);
          }
          if (targetStage === stages.length - 1) {
            for (let b = 0; b < stages.length - 1; b++) if (!stages[b]) ensureStage(b);
          }
          if (targetStage !== lastPreparedStage) {
            lastPreparedStage = targetStage;
            schedulePreload(targetStage + 1);
          }

          if (Math.min(stateRef.current.safeLeftPx, sizeRef.w * 0.7) !== appliedSafe) applyView();
          smoothedProgress += (targetProg - smoothedProgress) * Math.min(1, dt * 8);
          pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * Math.min(1, dt * 6);
          pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * Math.min(1, dt * 6);

          // Smooth cross-stage transitions for built stages
          for (let idx = 0; idx < stages.length; idx++) {
            const st = stages[idx];
            if (!st) continue;
            const targetVis = idx === targetStage ? 1 : 0;
            visWeights[idx] += (targetVis - visWeights[idx]) * Math.min(1, dt * 7);
            const prog = idx === targetStage ? smoothedProgress : idx < targetStage ? 1 : 0;
            st.update(elapsed, prog, visWeights[idx]);
          }

          // Journey summary: on the last stage the four earlier systems dock around the
          // finished platform, each at a readable size on its own pad.
          const summary = targetStage === stages.length - 1;
          for (let idx = 0; idx < stages.length - 1; idx++) {
            const st = stages[idx];
            if (!st) continue;
            summaryW[idx] += ((summary ? 1 : 0) - summaryW[idx]) * Math.min(1, dt * 3.2);
            const k = summaryW[idx];
            const sat = SATELLITE_LAYOUT[idx];
            if (k > 0.01) {
              const ek = k * k * (3 - 2 * k);
              const vis = visWeights[idx];
              const startScale = sat.scale * 0.35 + (1 - sat.scale * 0.35) * vis;
              st.group.visible = true;
              st.group.scale.setScalar(startScale + (sat.scale - startScale) * ek);
              st.group.position.set(sat.x * ek, sat.y * ek, sat.z * ek);
              st.group.rotation.y = (sat.yaw + Math.sin(elapsed * 0.4 + idx) * 0.12) * ek;
            } else {
              st.group.position.set(0, 0, 0);
              st.group.rotation.y = 0;
            }
          }

          // One continuous camera path across all stages; framing eases between stages.
          // The scene is fitted to the space to the right of the text column.
          const activeCfg = (stages[targetStage] || initialStage).cameraBase;
          const aspect = sizeRef.w / sizeRef.h;
          const wide = aspect > 1.35 || appliedSafe > 0;
          const fit = wide ? 1.38 : Math.min(2, Math.max(1.05, 1.3 / aspect));
          const effAspect = wide ? Math.max(0.4, (sizeRef.w - Math.max(0, appliedSafe)) / sizeRef.h) : aspect;
          const baseRadius = activeCfg.radius * fit;
          const needRadius = activeCfg.halfW ? (activeCfg.halfW * 1.04) / (TAN_HALF_FOV * effAspect) : 0;
          const wantRadius = Math.max(baseRadius, needRadius);
          currentCamRadius += (wantRadius - currentCamRadius) * Math.min(1, dt * 3);
          currentCamY += (activeCfg.y * (0.7 + 0.3 * fit) * (wantRadius / baseRadius) - currentCamY) * Math.min(1, dt * 3);
          const wantAngle = activeCfg.startAngle + smoothedProgress * activeCfg.sweep + pointerRef.current.x * 0.24;
          currentCamAngle += (wantAngle - currentCamAngle) * Math.min(1, dt * 3.4);

          const r = currentCamRadius - smoothedProgress * 0.65;
          camera.position.x = Math.sin(currentCamAngle) * r;
          camera.position.z = Math.cos(currentCamAngle) * r;
          camera.position.y = currentCamY - smoothedProgress * 0.28 + pointerRef.current.y * 0.35;
          camera.lookAt(0, 0.05, 0);

          // Adaptive resolution: drop the pixel ratio if frames stay slow.
          frameCount++;
          frameAccum += dt;
          if (frameCount === 45) {
            if (frameAccum / frameCount > 0.03 && dprNow > 1) {
              dprNow = Math.max(1, dprNow - 0.25);
              renderer.setPixelRatio(dprNow);
              renderer.setSize(sizeRef.w, sizeRef.h, false);
            }
            frameCount = 0;
            frameAccum = 0;
          }

          orangeLight.position.x = -3.2 + Math.sin(elapsed * 0.7) * 1.4;
          coolLight.position.z = -2.2 + Math.cos(elapsed * 0.6) * 1.4;
          particles.rotation.y = elapsed * 0.032;

          renderer.render(scene, camera);

          if (!notifiedReady) {
            notifiedReady = true;
            onReadyRef.current?.();
          }
        };

        const startLoop = () => {
          if (disposed || rafId !== 0 || !isVisible || !isTabVisible) return;
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        };

        startLoopFn = startLoop;
        stopLoopFn = stopLoop;
        if (isVisible && isTabVisible) {
          startLoop();
        }

        const disposeMaterial = (mat: THREE_TYPE.Material) => {
          const m = mat as THREE_TYPE.MeshStandardMaterial;
          m.map?.dispose();
          m.emissiveMap?.dispose();
          m.roughnessMap?.dispose();
          m.metalnessMap?.dispose();
          m.alphaMap?.dispose();
          mat.dispose();
        };

        cleanupFn = () => {
          stopLoop();
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
            idleTimer = null;
          }
          ro.disconnect();
          scene.traverse((obj) => {
            const mesh = obj as THREE_TYPE.Mesh;
            if (mesh.geometry) {
              mesh.geometry.dispose();
            }
            const mat = mesh.material;
            if (Array.isArray(mat)) {
              mat.forEach(disposeMaterial);
            } else if (mat) {
              disposeMaterial(mat);
            }
          });
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
          renderer.dispose();
          renderer.forceContextLoss();
          container.innerHTML = "";
        };
      })
      .catch(() => {
        if (!disposed) {
          setWebglFailed(true);
          onWebGLFallback?.();
        }
      });

    return () => {
      disposed = true;
      startLoopFn = null;
      stopLoopFn = null;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cleanupFn?.();
    };
  }, [prefersReducedMotion, webglFailed, onWebGLFallback]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  if (prefersReducedMotion || webglFailed) {
    const fallbackConfig = ARCHITECTURE_CONFIGS[activeStage] || ARCHITECTURE_CONFIGS[0];
    return (
      <div className="relative w-full h-full bg-[#0B0B0F]">
        <Image
          src={fallbackConfig.imageWebp}
          alt={fallbackConfig.title}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="absolute inset-0 overflow-hidden select-none"
      role="img"
      aria-label={`Interactive 3D architectural visualization for stage ${activeStage + 1}`}
    >
    </div>
  );
}
