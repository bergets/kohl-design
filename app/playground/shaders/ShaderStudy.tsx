"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  Dithering,
  FlutedGlass,
  GrainGradient,
  PaperTexture,
  ShaderMount,
} from "@paper-design/shaders-react";
import { cooper } from "@/app/fonts";
import { BrandFlower } from "@/components/BrandFlower";
import { TransitionLink } from "@/components/TransitionLink";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const HERBARIUM_FRAGMENT_SHADER = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec4 u_colorBack;
uniform vec4 u_colorLine;
uniform vec4 u_colorGlow;

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);

  // Anchor the botanical center slightly off-center (lower right) so hero type breathes
  vec2 center = vec2(0.76, 0.34);
  vec2 p = (uv - center) * aspect;

  float r = length(p);
  float a = atan(p.y, p.x);

  // Subtle 8-petal harmonic modulation inspired by BrandFlower
  float t = u_time * 0.25;
  float petalMod = 0.045 * cos(8.0 * a + sin(t * 0.7) * 0.4)
                 + 0.018 * sin(16.0 * a - t * 0.5);

  float warpedR = r + petalMod * smoothstep(0.05, 0.45, r);

  // Fine concentric intaglio engraving rings
  float rings = sin(warpedR * 52.0 - t * 1.4);
  float lineMask = smoothstep(0.78, 0.98, rings);

  // Fade rings gently toward the outer edges and very center
  float radialFade = smoothstep(0.04, 0.22, r) * (1.0 - smoothstep(0.35, 1.15, r));
  float glow = exp(-r * 2.2) * 0.55;

  // Soft paper grain
  float grain = (hash(gl_FragCoord.xy + fract(t) * 17.0) - 0.5) * 0.025;

  vec3 col = mix(u_colorBack.rgb, u_colorGlow.rgb, glow);
  col = mix(col, u_colorLine.rgb, lineMask * radialFade * 0.42);
  col += grain;

  fragColor = vec4(col, 1.0);
}
`;

type PreviewMode = "dark" | "light";

interface StudySpec {
  id: string;
  title: string;
  recipe: string;
  rationale: string;
  render: (mode: PreviewMode, speed: number) => React.ReactNode;
}

const STUDIES: StudySpec[] = [
  {
    id: "letterpress-paper",
    title: "Letterpress Paper & Ink Wash",
    recipe: "GrainGradient + PaperTexture",
    rationale:
      "Pairs Cooper Regular with warm cotton-paper fiber and a slow botanical ink wash—closest to a physical broadside.",
    render: (mode, speed) => {
      const isDark = mode === "dark";
      return (
        <div className="relative w-full h-full">
          <GrainGradient
            colors={
              isDark
                ? ["#022c22", "#064e3b", "#01201a", "#1f080b"]
                : ["#E2ECE9", "#CBDED9", "#F4F7F5", "#F9EFEF"]
            }
            colorBack={isDark ? "#011612" : "#FFFFFF"}
            softness={0.85}
            intensity={0.45}
            noise={0.35}
            shape="corners"
            speed={speed * 0.45}
            style={{ width: "100%", height: "100%" }}
          />
          <div className="absolute inset-0 mix-blend-overlay opacity-45 pointer-events-none">
            <PaperTexture
              colorFront={isDark ? "#8AD0BE" : "#5F847B"}
              colorBack={isDark ? "#011612" : "#FFFFFF"}
              contrast={0.22}
              roughness={0.5}
              fiber={0.45}
              fiberSize={0.25}
              crumples={0.12}
              folds={0.1}
              drops={0}
              speed={0}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      );
    },
  },
  {
    id: "conservatory-glass",
    title: "Conservatory Ribbed Glass",
    recipe: "GrainGradient + FlutedGlass",
    rationale:
      "Fine vertical glass ribbing over a pine-and-crimson wash, echoing the parallel engraved lines inside BrandFlower.",
    render: (mode, speed) => {
      const isDark = mode === "dark";
      return (
        <div className="relative w-full h-full">
          <GrainGradient
            colors={
              isDark
                ? ["#064e3b", "#022c22", "#2d0b10", "#011d18"]
                : ["#CBDED9", "#E2ECE9", "#F7E2E4", "#F4F7F5"]
            }
            colorBack={isDark ? "#000000" : "#FFFFFF"}
            softness={0.8}
            intensity={0.5}
            noise={0.2}
            shape="wave"
            speed={speed * 0.5}
            style={{ width: "100%", height: "100%" }}
          />
          <div className="absolute inset-0 opacity-65 pointer-events-none">
            <FlutedGlass
              colorBack="#00000000"
              colorShadow={isDark ? "#000000" : "#5F847B"}
              colorHighlight={isDark ? "#8AD0BE" : "#FFFFFF"}
              shadows={isDark ? 0.25 : 0.14}
              highlights={isDark ? 0.08 : 0.22}
              size={0.32}
              angle={12}
              distortion={0.35}
              edges={0.2}
              shape="lines"
              distortionShape="prism"
              speed={speed * 0.2}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      );
    },
  },
  {
    id: "risograph-stipple",
    title: "Risograph Stipple",
    recipe: "Dithering (4x4 · wave)",
    rationale:
      "Ultra-low-contrast ordered dithering that reads like a living risograph or stipple engraving at 60fps.",
    render: (mode, speed) => {
      const isDark = mode === "dark";
      return (
        <Dithering
          colorBack={isDark ? "#011612" : "#F6F9F8"}
          colorFront={isDark ? "#093c31" : "#DDEAE6"}
          shape="wave"
          type="4x4"
          size={2.2}
          scale={0.85}
          speed={speed * 0.35}
          style={{ width: "100%", height: "100%" }}
        />
      );
    },
  },
  {
    id: "herbarium-engraving",
    title: "Engraved Herbarium Bloom",
    recipe: "Custom ShaderMount (GLSL)",
    rationale:
      "Custom fragment shader radiating 8-petal harmonic intaglio rings from the lower right—built directly from BrandFlower’s geometry.",
    render: (mode, speed) => {
      const isDark = mode === "dark";
      return (
        <ShaderMount
          fragmentShader={HERBARIUM_FRAGMENT_SHADER}
          speed={speed * 0.6}
          uniforms={{
            u_colorBack: isDark ? [0.004, 0.086, 0.071, 1] : [0.969, 0.984, 0.976, 1],
            u_colorGlow: isDark ? [0.024, 0.24, 0.18, 1] : [0.87, 0.93, 0.91, 1],
            u_colorLine: isDark ? [0.44, 0.72, 0.64, 1] : [0.24, 0.49, 0.43, 1],
          }}
          style={{ width: "100%", height: "100%" }}
        />
      );
    },
  },
];

export function ShaderStudy() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [modeOverride, setModeOverride] = React.useState<PreviewMode | null>(null);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const activeMode: PreviewMode =
    modeOverride ?? (mounted && resolvedTheme === "light" ? "light" : "dark");
  const speed = paused ? 0 : 1;

  return (
    <div className="my-auto py-10 sm:py-14 w-full max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3">
          <TransitionLink
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to side projects</span>
          </TransitionLink>

          <h1
            className={`${cooper.className} w-fit text-3xl sm:text-5xl font-normal tracking-tight text-foreground`}
          >
            Shader Studies
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Four background directions tuned for BrandFlower’s engraved linework and Cooper Regular.
          </p>
        </div>

        {/* Unified sm control cluster */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Preview theme"
            className="inline-flex items-center rounded-[var(--radius)] border border-border bg-card p-0.5"
          >
            <Button
              type="button"
              size="sm"
              variant={activeMode === "dark" ? "default" : "ghost"}
              onClick={() => setModeOverride("dark")}
              className="h-7 px-3 text-xs"
            >
              Dark
            </Button>
            <Button
              type="button"
              size="sm"
              variant={activeMode === "light" ? "default" : "ghost"}
              onClick={() => setModeOverride("light")}
              className="h-7 px-3 text-xs"
            >
              Light
            </Button>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "Play motion" : "Pause motion"}
          </Button>
        </div>
      </div>

      {/* Side-by-side 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STUDIES.map((study) => (
          <div key={study.id} className="space-y-3">
            <div
              className={`relative h-72 sm:h-80 w-full rounded-2xl border overflow-hidden transition-colors ${
                activeMode === "dark"
                  ? "border-pine-500/30 bg-[#011612]"
                  : "border-pine-800/15 bg-white"
              }`}
            >
              {/* Live Shader */}
              <div className="absolute inset-0">
                {study.render(activeMode, speed)}
              </div>

              {/* Hero Type & BrandFlower Overlay to test contrast & mood */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-7 pointer-events-none">
                <div className="flex items-center justify-between">
                  <BrandFlower
                    className={`size-8 ${
                      activeMode === "dark" ? "text-[#FCD3D6]" : "text-pine-800"
                    }`}
                  />
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                      activeMode === "dark"
                        ? "text-[#8AD0BE]/80"
                        : "text-pine-700/75"
                    }`}
                  >
                    {study.recipe}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p
                    className={`${cooper.className} text-3xl sm:text-4xl leading-[0.98] font-normal tracking-tight ${
                      activeMode === "dark" ? "text-white" : "text-pine-900"
                    }`}
                  >
                    Exceed expectations.
                  </p>
                  <p
                    className={`text-sm sm:text-base ${
                      activeMode === "dark"
                        ? "text-[#A8E3D2]"
                        : "text-pine-800"
                    }`}
                  >
                    It’s great business.
                  </p>
                </div>
              </div>
            </div>

            <div className="px-1 space-y-1">
              <h2
                className={`${cooper.className} text-lg sm:text-xl font-normal text-foreground`}
              >
                {study.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {study.rationale}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
