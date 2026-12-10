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
  /** Fraction of the canvas width the scene centre is pushed to the right (text sits on the left). */
  shiftFraction?: number;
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
  cameraBase: { radius: number; y: number; startAngle: number; sweep: number };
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
/* STAGE 04 — ARTIFICIAL INTELLIGENCE                                        */
/* Rotating faceted AI core, 3 orbital gimbal rings, processing nodes        */
/* ========================================================================= */
function buildStage04AI(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);

  // Faceted AI Core + Wireframe Lattice + Inner Glowing Energy Sphere
  const coreGroup = new THREE.Group();
  const coreSolid = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.92, 1),
    new THREE.MeshStandardMaterial({
      color: 0x1c1c22,
      metalness: 0.82,
      roughness: 0.2,
      flatShading: true,
    })
  );
  const coreWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.98, 1),
    new THREE.MeshBasicMaterial({
      color: 0xff8a3d,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    })
  );
  const coreInner = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 24), M.orangeGlow);
  coreGroup.add(coreSolid, coreWire, coreInner);
  group.add(coreGroup);

  // 3 Independent Tilted Orbital Gimbal Rings
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.036, 14, 64), M.orangeGlow);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.028, 14, 64), M.cyanGlow);
  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.022, 14, 64), M.purpleGlow);
  group.add(ring1, ring2, ring3);

  // 6 Orbiting Processing Nodes with Luminous Neural Links
  const nodeConfigs = [
    { radius: 2.35, speed: 0.65, phase: 0, elev: 0.85, mat: M.orangeGlow },
    { radius: 2.45, speed: -0.55, phase: 1.1, elev: -0.75, mat: M.cyanGlow },
    { radius: 2.2, speed: 0.72, phase: 2.2, elev: 0.55, mat: M.emeraldGlow },
    { radius: 2.55, speed: -0.62, phase: 3.3, elev: -0.45, mat: M.amberGlow },
    { radius: 2.3, speed: 0.58, phase: 4.4, elev: 0.95, mat: M.purpleGlow },
    { radius: 2.4, speed: -0.68, phase: 5.4, elev: -0.85, mat: M.cyanGlow },
  ];

  const satNodes: Array<{
    group: THREE_TYPE.Group;
    line: THREE_TYPE.Line;
    cfg: (typeof nodeConfigs)[number];
  }> = [];

  nodeConfigs.forEach((cfg) => {
    const nGroup = new THREE.Group();
    nGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), M.trim));
    nGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), cfg.mat));
    group.add(nGroup);

    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(cfg.radius, cfg.elev, 0),
    ]);
    const lineMat = new THREE.LineBasicMaterial({
      color: cfg.mat.color,
      transparent: true,
      opacity: 0.55,
    });
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    satNodes.push({ group: nGroup, line, cfg });
  });

  return {
    group,
    cameraBase: { radius: 7.7, y: 1.7, startAngle: -0.35, sweep: 1.05 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.15)), 3);

      // Core rotates & breathes
      coreSolid.rotation.y = time * 0.55;
      coreSolid.rotation.x = time * 0.32;
      coreWire.rotation.y = -time * 0.42;
      coreWire.rotation.z = time * 0.28;
      const pulse = 0.92 + Math.sin(time * 2.8) * 0.1;
      coreInner.scale.setScalar(pulse);

      // Rings expand outward with scroll & tumble on independent axes
      const expand = 0.72 + easeOut * 0.32;
      ring1.scale.setScalar(expand);
      ring1.rotation.set(Math.PI / 3 + time * 0.65, time * 0.45, 0);

      ring2.scale.setScalar(expand);
      ring2.rotation.set(-Math.PI / 4 + time * 0.42, -time * 0.58, time * 0.25);

      ring3.scale.setScalar(expand);
      ring3.rotation.set(Math.PI / 2.2, time * 0.35, -time * 0.48);

      // Processing nodes orbit in 3D and update neural beam geometry live
      satNodes.forEach(({ group: ng, line, cfg }, idx) => {
        const a = time * cfg.speed + cfg.phase + progress * 1.2;
        const r = cfg.radius * (0.78 + easeOut * 0.28);
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const y = cfg.elev * Math.cos(time * 0.8 + idx) * (0.7 + easeOut * 0.35);

        ng.position.set(x, y, z);
        ng.rotation.y = time * 1.5;
        ng.rotation.x = time * 1.1;

        const posAttr = line.geometry.getAttribute("position") as THREE_TYPE.BufferAttribute;
        posAttr.setXYZ(1, x, y, z);
        posAttr.needsUpdate = true;
      });

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

/* ========================================================================= */
/* STAGE 05 — SECURE INFRASTRUCTURE                                          */
/* Server racks assemble, cloud canopy expands, DBs sync, shield forms       */
/* ========================================================================= */
function buildStage05Infrastructure(THREE: typeof THREE_TYPE): StageController {
  const group = new THREE.Group();
  const M = makeMaterials(THREE);

  // Twin Modular Server Racks (Left & Right)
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
      group.add(blade);
      rackBlades.push({ mesh: blade, side, idx: i });
    }
  });

  // Synchronizing Twin Databases (Center Bottom)
  const dbLeft = new THREE.Group();
  dbLeft.add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.72, 24), M.trim));
  const dbLeftRing = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.028, 10, 24), M.cyanGlow);
  dbLeftRing.rotation.x = Math.PI / 2;
  dbLeft.add(dbLeftRing);
  dbLeft.position.set(-0.52, -1.05, 0.75);
  group.add(dbLeft);

  const dbRight = new THREE.Group();
  dbRight.add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.72, 24), M.trim));
  const dbRightRing = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.028, 10, 24), M.emeraldGlow);
  dbRightRing.rotation.x = Math.PI / 2;
  dbRight.add(dbRightRing);
  dbRight.position.set(0.52, -1.05, 0.75);
  group.add(dbRight);

  // Live Sync Bridge between DBs and Racks
  const syncCurves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.52, -0.95, 0.75),
      new THREE.Vector3(0, -0.72, 0.92),
      new THREE.Vector3(0.52, -0.95, 0.75),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 0.25, -0.2),
      new THREE.Vector3(-0.85, 1.05, 0.1),
      new THREE.Vector3(0, 1.48, 0),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.55, 0.25, -0.2),
      new THREE.Vector3(0.85, 1.05, 0.1),
      new THREE.Vector3(0, 1.48, 0),
    ]),
  ];
  const packets: PacketTrack[] = [];
  syncCurves.forEach((curve, idx) => {
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 8, false), idx === 0 ? M.tubeCyan : M.tubeOrange));
    for (let k = 0; k < 2; k++) {
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), idx === 0 ? M.emeraldGlow : M.orangeGlow);
      group.add(pMesh);
      packets.push({ curve, mesh: pMesh, speed: 0.48, offset: k * 0.5 + idx * 0.2, reverse: k === 1 });
    }
  });

  // Expanding Cloud Infrastructure Canopy (Top Center)
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xfff1e4,
    emissive: 0xffc79a,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.3,
    transparent: true,
    opacity: 0.85,
  });
  const cloudSpheres: Array<[number, number, number, number]> = [
    [0, 0.15, 0, 0.55],
    [-0.58, -0.02, 0.05, 0.42],
    [0.58, -0.02, -0.05, 0.44],
    [-0.28, 0.26, -0.18, 0.36],
    [0.32, 0.22, 0.16, 0.34],
  ];
  cloudSpheres.forEach(([x, y, z, r]) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), cloudMat);
    s.position.set(x, y, z);
    cloudGroup.add(s);
  });
  cloudGroup.position.set(0, 1.48, 0);
  group.add(cloudGroup);

  // Animated Holographic Security Shield Dome
  const shieldGroup = new THREE.Group();
  const shieldMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.65, 1),
    new THREE.MeshBasicMaterial({
      color: 0xff5a00,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    })
  );
  const shieldInner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.58, 1),
    new THREE.MeshStandardMaterial({
      color: 0xfff1e4,
      emissive: 0xffd9bd,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    })
  );
  const shieldRing = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.028, 12, 6), M.orangeGlow);
  shieldRing.rotation.x = Math.PI / 2;
  shieldRing.position.y = -1.35;
  shieldGroup.add(shieldMesh, shieldInner, shieldRing);
  group.add(shieldGroup);

  return {
    group,
    cameraBase: { radius: 8.6, y: 2.15, startAngle: -0.32, sweep: 0.78 },
    update: (time, progress, visibility) => {
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress * 1.2)), 3);

      // Racks assemble cleanly
      rackBlades.forEach(({ mesh, side, idx }) => {
        const baseY = -1.12 + idx * 0.36;
        mesh.position.y = baseY + (idx - 2) * 0.25 * (1 - easeOut) + Math.sin(time * 1.4 + idx) * 0.02;
        mesh.position.x = side * (1.55 + (1 - easeOut) * 0.65);
      });

      rackLeds.forEach((led, idx) => {
        const mat = led.material as THREE_TYPE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.5 + 1.5 * Math.abs(Math.sin(time * 3.4 + idx * 0.7));
      });

      // Twin DBs rotate & pulse in sync
      dbLeft.rotation.y = time * 0.7;
      dbRight.rotation.y = -time * 0.7;

      // Cloud canopy expands & floats upward
      const cloudScale = 0.65 + easeOut * 0.45;
      cloudGroup.scale.setScalar(cloudScale);
      cloudGroup.position.y = 1.25 + easeOut * 0.3 + Math.sin(time * 1.3) * 0.08;
      cloudGroup.rotation.y = Math.sin(time * 0.5) * 0.2;

      // Security shield forms and rotates smoothly
      const shieldScale = 0.76 + easeOut * 0.26;
      shieldGroup.scale.setScalar(shieldScale);
      shieldMesh.rotation.y = time * 0.25;
      shieldInner.rotation.y = -time * 0.18;
      shieldRing.rotation.z = time * 0.32;
      (shieldMesh.material as THREE_TYPE.MeshBasicMaterial).opacity = 0.14 + easeOut * 0.22;

      packets.forEach((p) => {
        const raw = (time * p.speed + p.offset) % 1;
        p.curve.getPointAt(p.reverse ? 1 - raw : raw, p.mesh.position);
      });

      group.visible = visibility > 0.02;
      group.scale.setScalar(0.86 + visibility * 0.14);
    },
  };
}

export function TechnologyStack3D({
  activeStage,
  stageProgress,
  overallProgress,
  progressRef,
  prefersReducedMotion = false,
  shiftFraction = 0,
  onWebGLFallback,
  onReady,
}: TechnologyStack3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeStage, stageProgress, overallProgress, prefersReducedMotion, shiftFraction });
  const progressRefHolder = useRef(progressRef);
  const onReadyRef = useRef(onReady);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    stateRef.current = { activeStage, stageProgress, overallProgress, prefersReducedMotion, shiftFraction };
    progressRefHolder.current = progressRef;
    onReadyRef.current = onReady;
  }, [activeStage, stageProgress, overallProgress, prefersReducedMotion, shiftFraction, progressRef, onReady]);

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
          buildStage04AI,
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
        // Push the scene to the right of the text column without changing perspective.
        const applyView = () => {
          const shift = sizeRef.w / sizeRef.h > 1.35 ? stateRef.current.shiftFraction : 0;
          if (shift > 0) camera.setViewOffset(sizeRef.w, sizeRef.h, -sizeRef.w * shift, 0, sizeRef.w, sizeRef.h);
          else camera.clearViewOffset();
          camera.updateProjectionMatrix();
        };
        const resize = () => {
          if (!container) return;
          const w = Math.max(container.clientWidth, 1);
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          sizeRef.w = w;
          sizeRef.h = h;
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

          // Journey summary: when the last stage is reached the earlier scenes come back as
          // small models around the finished infrastructure.
          const summary = targetStage === stages.length - 1;
          for (let idx = 0; idx < stages.length - 1; idx++) {
            const st = stages[idx];
            if (!st) continue;
            summaryW[idx] += ((summary ? 1 : 0) - summaryW[idx]) * Math.min(1, dt * 3.2);
            const k = summaryW[idx];
            if (k > 0.01) {
              const a = (idx / 3) * Math.PI * 1.0 + Math.PI * 1.0;
              st.group.visible = true;
              st.group.scale.setScalar(0.34 + (1 - k) * 0.66 * Math.max(visWeights[idx], 0.001));
              st.group.position.set(Math.cos(a) * 3.9 * k, 0.15 * k + Math.sin(elapsed * 0.9 + idx) * 0.05 * k, Math.sin(a) * 2.0 * k);
              st.group.rotation.y = elapsed * 0.35 * k;
            } else {
              st.group.position.set(0, 0, 0);
              st.group.rotation.y = 0;
            }
          }

          // One continuous camera path across all stages; framing eases between stages.
          const activeCfg = (stages[targetStage] || initialStage).cameraBase;
          const aspect = sizeRef.w / sizeRef.h;
          const fit = aspect > 1.35 ? 1.38 : Math.min(2, Math.max(1.05, 1.3 / aspect));
          const wantRadius = (activeCfg.radius + (summary ? 4.2 : 0)) * fit;
          currentCamRadius += (wantRadius - currentCamRadius) * Math.min(1, dt * 3);
          currentCamY += (activeCfg.y * (0.7 + 0.3 * fit) + (summary ? 1.6 : 0) - currentCamY) * Math.min(1, dt * 3);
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
          renderer.dispose();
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
