"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "next-themes";
import { cooper } from "@/app/fonts";
import { TransitionLink } from "@/components/TransitionLink";
import { Button } from "@/components/ui/button";

type RigKey = "candle" | "dawn" | "midnight" | "studio";

interface LightingRig {
  label: string;
  bulbCore: [number, number, number];
  bulbDeep: [number, number, number];
  paperTint: [number, number, number];
  ambientSky: [number, number, number];
  haloAlpha: number;
}

const RIGS: Record<RigKey, LightingRig> = {
  candle: {
    label: "Candle",
    bulbCore: [1.0, 0.91, 0.65],
    bulbDeep: [1.0, 0.56, 0.14],
    paperTint: [1.0, 0.96, 0.89],
    ambientSky: [0.68, 0.66, 0.64],
    haloAlpha: 0.42,
  },
  dawn: {
    label: "Dawn",
    bulbCore: [1.0, 0.93, 0.78],
    bulbDeep: [0.98, 0.58, 0.38],
    paperTint: [1.0, 0.97, 0.94],
    ambientSky: [0.74, 0.70, 0.74],
    haloAlpha: 0.38,
  },
  midnight: {
    label: "Midnight",
    bulbCore: [1.0, 0.84, 0.48],
    bulbDeep: [0.95, 0.42, 0.08],
    paperTint: [0.99, 0.93, 0.82],
    ambientSky: [0.42, 0.45, 0.52],
    haloAlpha: 0.52,
  },
  studio: {
    label: "Studio",
    bulbCore: [1.0, 0.94, 0.78],
    bulbDeep: [0.98, 0.68, 0.32],
    paperTint: [1.0, 0.99, 0.96],
    ambientSky: [0.90, 0.88, 0.84],
    haloAlpha: 0.28,
  },
};

const BG_VS = `#version 300 es
  out vec2 vUv;
  void main() {
    vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = pos;
    gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
  }
`;

const BG_FS = `#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 outColor;

  uniform vec2 uResolution;
  uniform vec3 uBulbCore;
  uniform vec3 uBulbDeep;
  uniform float uGlow;
  uniform float uHaloAlpha;
  uniform float uIsLight;
  uniform vec2 uLanternPos;
  uniform float uCordBend;

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 center = uLanternPos;
    float d = length(p - center);

    // Soft radial aura that widens and brightens as uGlow increases
    float edgeFade = smoothstep(0.92, 0.14, d);
    float glowCurve = uGlow * (0.65 + 0.35 * uGlow);
    float halo = (exp(-d * 2.2) * 0.65 + exp(-d * 5.8) * 0.35) * edgeFade * uHaloAlpha * glowCurve;
    vec3 glowCol = mix(uBulbDeep, uBulbCore, smoothstep(0.55, 0.0, d));

    // White hanging cord pinned at ceiling (x=0, y=0.55) and attached to swaying lantern hub
    vec2 topAnchor = vec2(0.0, 0.55);
    vec2 botAnchor = center + vec2(0.0, 0.14);
    float spanY = max(topAnchor.y - botAnchor.y, 0.001);
    float cordT = clamp((topAnchor.y - p.y) / spanY, 0.0, 1.0);

    // Gentle bow/lag along the middle of the cord as the lantern swings
    float bend = sin(cordT * 3.14159265) * uCordBend;
    float cordCenterX = mix(topAnchor.x, botAnchor.x, cordT) + bend;

    float cordX = abs(p.x - cordCenterX);
    float inSpan = step(botAnchor.y, p.y) * step(p.y, topAnchor.y);
    float cordBody = smoothstep(0.0032, 0.0012, cordX) * inSpan;
    float cordOutline = smoothstep(0.0052, 0.0030, cordX) * inSpan * (1.0 - cordBody);

    float cordGlow = exp(-max(p.y - botAnchor.y, 0.0) * 4.0) * 0.25 * uGlow;
    vec3 cordCol = mix(vec3(0.97, 0.96, 0.94), uBulbCore, clamp(cordGlow, 0.0, 0.45));

    // Faint edge contrast on light backgrounds so the white cord stays legible
    float outlineAlpha = cordOutline * mix(0.08, 0.18, uIsLight);
    vec3 outlineCol = vec3(0.35, 0.33, 0.30);

    float alpha = clamp(halo + cordBody * 0.95 + outlineAlpha, 0.0, 1.0);
    vec3 rgb = glowCol * halo + cordCol * (cordBody * 0.95) + outlineCol * outlineAlpha;

    outColor = vec4(rgb, alpha);
  }
`;

const LANTERN_VS = `#version 300 es
  in vec3 aPos;
  in vec3 aNormal;
  in vec4 aAttr;

  uniform mat4 uProj;
  uniform mat4 uModel;
  uniform mat3 uNormalMat;

  out vec3 vLocalPos;
  out vec3 vNormal;
  out vec4 vAttr;

  void main() {
    vec4 world = uModel * vec4(aPos, 1.0);
    vLocalPos = aPos;
    vNormal = normalize(uNormalMat * aNormal);
    vAttr = aAttr;
    gl_Position = uProj * world;
  }
`;

const LANTERN_FS = `#version 300 es
  precision highp float;
  in vec3 vLocalPos;
  in vec3 vNormal;
  in vec4 vAttr;

  out vec4 outColor;

  uniform vec3 uBulbCore;
  uniform vec3 uBulbDeep;
  uniform vec3 uPaperTint;
  uniform vec3 uAmbientSky;
  uniform float uGlow;
  uniform float uFoldPass;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float tier = vAttr.x;
    float radialU = vAttr.y;
    float pleatSign = vAttr.z;
    float tierOcc = vAttr.w;

    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;

    vec3 bulbPos = vec3(0.0, 0.0, 0.02);
    vec3 toBulb = bulbPos - vLocalPos;
    float distBulb = length(toBulb);
    vec3 L = toBulb / max(distBulb, 0.0001);

    if (uFoldPass > 0.5) {
      float ridge = 0.5 + 0.5 * pleatSign;
      vec3 foldCol = mix(vec3(0.18, 0.28, 0.42), vec3(0.98, 0.72, 0.34), ridge);
      float shade = 0.45 + 0.55 * max(dot(N, normalize(vec3(0.3, 0.4, 1.0))), 0.0);
      float contour = smoothstep(0.02, 0.0, abs(fract(radialU * 6.0) - 0.5));
      vec3 col = foldCol * shade + vec3(0.12) * contour;
      outColor = vec4(col, 1.0);
      return;
    }

    float fiber = noise(vLocalPos.xy * 55.0) * 0.06 + noise(vLocalPos.xy * 160.0) * 0.03;

    float attenuation = exp(-distBulb * 0.95);
    float creaseGlow = smoothstep(0.95, 0.05, radialU) * (0.72 + 0.28 * (1.0 - tier * 0.2));

    float wrapLight = max(dot(N, L) * 0.45 + 0.55, 0.18);
    float frontRim = max(dot(N, normalize(vec3(0.15, 0.35, 0.92))), 0.0);

    float warmth = clamp(attenuation * 0.9 + creaseGlow * 0.35, 0.0, 1.0);
    vec3 transmitted = mix(uBulbCore, uBulbDeep, pow(warmth, 1.35) * 0.78);

    float pleatContrast = mix(0.72, 1.12, 0.5 + 0.5 * pleatSign);
    vec3 paperBase = uPaperTint * (0.45 + 0.55 * frontRim) * (uAmbientSky * 1.1 + vec3(0.18, 0.14, 0.10));

    float pocketGlow = exp(-radialU * 2.6) * (1.0 - tier * 0.15) * 0.75;
    float edgeScatter = smoothstep(0.45, 1.0, radialU) * 0.28;

    vec3 color = paperBase
      + transmitted * (attenuation * wrapLight * 1.55 * pleatContrast + pocketGlow + edgeScatter) * uGlow * (0.65 + 0.35 * tierOcc)
      - fiber * 0.09;

    float breath = 0.98 + 0.02 * sin(uTime * 1.4);
    color *= breath;

    color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
    outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

interface VertexPoint {
  x: number;
  y: number;
  z: number;
  u: number;
  pleatSign: number;
  tierIdx: number;
  occlusion: number;
}

function buildLanternGeometry() {
  const positions: number[] = [];
  const normals: number[] = [];
  const attrs: number[] = [];

  const tiers = [
    {
      petals: 14,
      pleatsPerPetal: 4,
      rInner: 0.018,
      rOuter: 0.31,
      zBase: 0.16,
      zCup: 0.09,
      pleatDepth: 0.032,
      angleOffset: 0.1,
      scallopDepth: 0.18,
      occlusion: 0.95,
      tierIdx: 0,
    },
    {
      petals: 16,
      pleatsPerPetal: 4,
      rInner: 0.12,
      rOuter: 0.59,
      zBase: 0.07,
      zCup: 0.11,
      pleatDepth: 0.052,
      angleOffset: Math.PI / 16,
      scallopDepth: 0.24,
      occlusion: 0.72,
      tierIdx: 1,
    },
    {
      petals: 18,
      pleatsPerPetal: 4,
      rInner: 0.24,
      rOuter: 0.94,
      zBase: -0.04,
      zCup: 0.08,
      pleatDepth: 0.068,
      angleOffset: 0.0,
      scallopDepth: 0.3,
      occlusion: 0.52,
      tierIdx: 2,
    },
  ];

  const radialSteps = 16;

  function pushTri(p1: VertexPoint, p2: VertexPoint, p3: VertexPoint) {
    const ux = p2.x - p1.x;
    const uy = p2.y - p1.y;
    const uz = p2.z - p1.z;
    const vx = p3.x - p1.x;
    const vy = p3.y - p1.y;
    const vz = p3.z - p1.z;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;

    if (nz < 0) {
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }

    for (const p of [p1, p2, p3]) {
      positions.push(p.x, p.y, p.z);
      normals.push(nx, ny, nz);
      attrs.push(p.tierIdx, p.u, p.pleatSign, p.occlusion);
    }
  }

  for (const t of tiers) {
    const totalSlices = t.petals * t.pleatsPerPetal;
    const grid: VertexPoint[][] = [];

    for (let s = 0; s <= totalSlices; s++) {
      const sliceNorm = s / totalSlices;
      const theta = sliceNorm * Math.PI * 2 + t.angleOffset;
      const petalPhase = (s % t.pleatsPerPetal) / t.pleatsPerPetal;
      const petalShape = Math.sin(petalPhase * Math.PI);
      const rMax = t.rOuter * (1.0 - t.scallopDepth * Math.pow(1.0 - petalShape, 1.35));
      const pleatSign = s % 2 === 0 ? 1.0 : -1.0;

      const col: VertexPoint[] = [];
      for (let ri = 0; ri <= radialSteps; ri++) {
        const u = ri / radialSteps;
        const r = t.rInner + (rMax - t.rInner) * u;
        const cup = Math.sin(u * Math.PI * 0.5) * t.zCup;
        const pleatAmp = t.pleatDepth * Math.pow(u, 0.75) * (0.55 + 0.45 * petalShape);
        const z = t.zBase - cup + pleatSign * pleatAmp;
        const wobble = 0.008 * Math.sin(theta * 5.0 + t.tierIdx * 2.1) * u;
        const x = Math.cos(theta) * (r + wobble);
        const y = Math.sin(theta) * (r + wobble);

        col.push({ x, y, z, u, pleatSign, tierIdx: t.tierIdx, occlusion: t.occlusion });
      }
      grid.push(col);
    }

    for (let s = 0; s < totalSlices; s++) {
      for (let ri = 0; ri < radialSteps; ri++) {
        const a = grid[s][ri];
        const b = grid[s + 1][ri];
        const c = grid[s + 1][ri + 1];
        const d = grid[s][ri + 1];
        pushTri(a, b, c);
        pushTri(a, c, d);
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    attrs: new Float32Array(attrs),
    count: positions.length / 3,
  };
}

function perspective(fovY: number, aspect: number, near: number, far: number) {
  const f = 1.0 / Math.tan(fovY * 0.5);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function modelMatrix(rx: number, ry: number, rz: number, tx: number, ty: number, tz: number) {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);

  const m00 = cz * cy;
  const m01 = cz * sy * sx - sz * cx;
  const m02 = cz * sy * cx + sz * sx;

  const m10 = sz * cy;
  const m11 = sz * sy * sx + cz * cx;
  const m12 = sz * sy * cx - cz * sx;

  const m20 = -sy;
  const m21 = cy * sx;
  const m22 = cy * cx;

  return {
    mat4: new Float32Array([
      m00, m10, m20, 0,
      m01, m11, m21, 0,
      m02, m12, m22, 0,
      tx, ty, tz, 1,
    ]),
    mat3: new Float32Array([m00, m10, m20, m01, m11, m21, m02, m12, m22]),
  };
}

export function PaperLanternPlayground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const [rigKey, setRigKey] = React.useState<RigKey>("candle");
  const [glow, setGlow] = React.useState(1.25);
  const [foldPass, setFoldPass] = React.useState(false);

  const stateRef = React.useRef({
    rigKey,
    glow,
    foldPass,
    isLight: resolvedTheme !== "dark",
  });
  React.useEffect(() => {
    stateRef.current = {
      rigKey,
      glow,
      foldPass,
      isLight: resolvedTheme !== "dark",
    };
  }, [rigKey, glow, foldPass, resolvedTheme]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) throw new Error("Shader creation failed");
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) ?? "Shader compile error");
      }
      return s;
    };

    const link = (vsSrc: string, fsSrc: string) => {
      const p = gl.createProgram();
      if (!p) throw new Error("Program creation failed");
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(p) ?? "Program link error");
      }
      return p;
    };

    const bgProg = link(BG_VS, BG_FS);
    const lanternProg = link(LANTERN_VS, LANTERN_FS);
    const mesh = buildLanternGeometry();

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const buffers: WebGLBuffer[] = [];
    const bindAttr = (data: Float32Array, name: string, size: number) => {
      const loc = gl.getAttribLocation(lanternProg, name);
      const buf = gl.createBuffer();
      if (!buf || loc < 0) return;
      buffers.push(buf);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    bindAttr(mesh.positions, "aPos", 3);
    bindAttr(mesh.normals, "aNormal", 3);
    bindAttr(mesh.attrs, "aAttr", 4);

    let targetYaw = 0.08;
    let targetPitch = -0.05;
    let yaw = 0.08;
    let pitch = -0.05;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw = Math.max(-0.65, Math.min(0.65, targetYaw + dx * 0.005));
      targetPitch = Math.max(-0.45, Math.min(0.45, targetPitch + dy * 0.005));
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    let prevSwayYaw = yaw;
    let rafId = 0;
    const render = (ms: number) => {
      const t = ms * 0.001;
      const {
        rigKey: activeRig,
        glow: activeGlow,
        foldPass: activeFold,
        isLight,
      } = stateRef.current;
      const rig = RIGS[activeRig];

      if (!dragging) {
        targetYaw *= 0.992;
        targetPitch *= 0.992;
      }
      yaw += (targetYaw - yaw) * 0.08;
      pitch += (targetPitch - pitch) * 0.08;

      const swayYaw = yaw + Math.sin(t * 0.55) * 0.11;
      const swayPitch = pitch + Math.cos(t * 0.42) * 0.045;
      const swayRoll = -swayYaw * 0.22 + Math.sin(t * 0.35) * 0.03;

      const yawVel = swayYaw - prevSwayYaw;
      prevSwayYaw = swayYaw;

      const aspect = canvas.width / Math.max(canvas.height, 1);
      const fovY = 0.68;
      const dist = aspect < 0.9 ? -3.1 : -2.65;

      // Pendulum arc in world space so the lantern actually swings from the cord
      const worldX = Math.sin(swayYaw) * 0.28;
      const worldY = -0.05 + (1.0 - Math.cos(swayYaw)) * 0.08 - Math.sin(swayPitch) * 0.1;

      // Project world center into BG_FS coordinate space: (uv - 0.5) * vec2(aspect, 1.0)
      const f = 1.0 / Math.tan(fovY * 0.5);
      const lanternBgX = (worldX * f) / (2.0 * -dist);
      const lanternBgY = (worldY * f) / (2.0 * -dist);
      const cordBend = Math.max(-0.045, Math.min(0.045, -yawVel * 1.4 - swayYaw * 0.025));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // 1. Transparent halo + swinging white cord blended directly onto the page background
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(bgProg);
      gl.uniform2f(gl.getUniformLocation(bgProg, "uResolution"), canvas.width, canvas.height);
      gl.uniform3fv(gl.getUniformLocation(bgProg, "uBulbCore"), rig.bulbCore);
      gl.uniform3fv(gl.getUniformLocation(bgProg, "uBulbDeep"), rig.bulbDeep);
      gl.uniform1f(gl.getUniformLocation(bgProg, "uGlow"), activeGlow);
      gl.uniform1f(gl.getUniformLocation(bgProg, "uHaloAlpha"), rig.haloAlpha);
      gl.uniform1f(gl.getUniformLocation(bgProg, "uIsLight"), isLight ? 1.0 : 0.0);
      gl.uniform2f(gl.getUniformLocation(bgProg, "uLanternPos"), lanternBgX, lanternBgY);
      gl.uniform1f(gl.getUniformLocation(bgProg, "uCordBend"), cordBend);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // 2. Opaque 3D pleated paper lantern
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(lanternProg);
      gl.bindVertexArray(vao);

      const proj = perspective(fovY, aspect, 0.1, 10.0);
      const model = modelMatrix(swayPitch, swayYaw, swayRoll, worldX, worldY, dist);

      gl.uniformMatrix4fv(gl.getUniformLocation(lanternProg, "uProj"), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(lanternProg, "uModel"), false, model.mat4);
      gl.uniformMatrix3fv(gl.getUniformLocation(lanternProg, "uNormalMat"), false, model.mat3);
      gl.uniform3fv(gl.getUniformLocation(lanternProg, "uBulbCore"), rig.bulbCore);
      gl.uniform3fv(gl.getUniformLocation(lanternProg, "uBulbDeep"), rig.bulbDeep);
      gl.uniform3fv(gl.getUniformLocation(lanternProg, "uPaperTint"), rig.paperTint);
      gl.uniform3fv(gl.getUniformLocation(lanternProg, "uAmbientSky"), rig.ambientSky);
      gl.uniform1f(gl.getUniformLocation(lanternProg, "uGlow"), activeGlow);
      gl.uniform1f(gl.getUniformLocation(lanternProg, "uFoldPass"), activeFold ? 1.0 : 0.0);
      gl.uniform1f(gl.getUniformLocation(lanternProg, "uTime"), t);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.count);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      buffers.forEach((b) => gl.deleteBuffer(b));
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(lanternProg);
    };
  }, []);

  const activeRig = RIGS[rigKey];
  const ambientStrength = Math.max(0, Math.min(1, (glow - 0.45) / 1.55));
  const coreRgb = activeRig.bulbCore.map((c) => Math.round(c * 255)).join(", ");
  const deepRgb = activeRig.bulbDeep.map((c) => Math.round(c * 255)).join(", ");
  const isLightMode = resolvedTheme !== "dark";
  const washAlpha = (isLightMode ? 0.14 : 0.24) * Math.pow(ambientStrength, 1.15);
  const roomAlpha = (isLightMode ? 0.08 : 0.14) * Math.pow(ambientStrength, 1.35);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none transition-[background] duration-200"
        style={{
          background: `radial-gradient(circle at 50% 34%, rgba(${coreRgb}, ${(washAlpha * 1.15).toFixed(3)}) 0%, rgba(${deepRgb}, ${(washAlpha * 0.55).toFixed(3)}) 42%, rgba(${coreRgb}, ${roomAlpha.toFixed(3)}) 100%)`,
        }}
      />
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 pb-8">
        <div className="relative w-full h-[52vh] min-h-[340px] max-h-[560px]">
          <canvas
            ref={canvasRef}
            className="block w-full h-full cursor-grab active:cursor-grabbing touch-none"
            aria-label="Interactive WebGL 2 pleated paper flower lantern"
          />
        </div>

      <div className="border-t border-border/60 pt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <TransitionLink
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <ArrowLeft className="size-3.5" />
            Back to playground
          </TransitionLink>
          <h1 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-foreground`}>
            Paper flower lantern
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-[58ch]">
            Procedural pleated paper rosette with internal bulb scattering. Drag the lantern to tilt it.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lighting rig">
            {(Object.keys(RIGS) as RigKey[]).map((key) => {
              const active = rigKey === key;
              return (
                <Button
                  key={key}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  onClick={() => setRigKey(key)}
                  className="relative after:absolute after:-inset-1.5 after:content-['']"
                >
                  {RIGS[key].label}
                </Button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 text-xs text-muted-foreground pl-1">
            <span>Glow</span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.05}
              value={glow}
              onChange={(e) => setGlow(parseFloat(e.target.value))}
              className="w-20 accent-primary cursor-pointer min-h-[44px] sm:min-h-0"
              aria-label="Bulb glow intensity"
            />
          </label>

          <Button
            type="button"
            size="sm"
            variant={foldPass ? "secondary" : "outline"}
            onClick={() => setFoldPass((v) => !v)}
            className="relative after:absolute after:-inset-1.5 after:content-['']"
          >
            {foldPass ? "Hide folds" : "Inspect folds"}
          </Button>
        </div>
      </div>
      </div>
    </>
  );
}
