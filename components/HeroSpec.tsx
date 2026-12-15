"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { cooper } from "@/app/fonts";
import {
  BRAND_FLOWER_CORE_PATH,
  BRAND_FLOWER_OUTER_PATH,
} from "@/components/botanicals/brand-flower-path";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { HandArrow, HandCircle, HandNote, HandUnderline } from "@/components/SpecAnnotations";
import { playTactileClick } from "@/lib/tactile-sound";
import { cn } from "@/lib/utils";

interface HeroSpecProps {
  onPlay: () => void;
  isPlaying: boolean;
}

interface SpecLayer {
  id: string;
  index: string;
  name: string;
  spec: string;
  detail: string;
}

const SPEC_LAYERS: SpecLayer[] = [
  {
    id: "outer",
    index: "01",
    name: "Outer Silhouette",
    spec: "12 petals · 30° radial",
    detail: "512×512 canonical BrandFlower path used for mask and hairline mark.",
  },
  {
    id: "core",
    index: "02",
    name: "Core & Ribs",
    spec: "r = 64px · 12 guides",
    detail: "Engraved inner stamen ring anchored at (256, 254) with radial symmetry.",
  },
  {
    id: "glass",
    index: "03",
    name: "Fluted Glass",
    spec: "12° prism · 0.35 dist.",
    detail: "WebGL ribbed refraction pass bending light across the botanical mask.",
  },
  {
    id: "tokens",
    index: "04",
    name: "Tokens & Type",
    spec: "Cooper 1.04 · 44px touch",
    detail: "Pine #005243 & Blush #FCD3D6 paired with Cooper Regular display type.",
  },
];

const RADIAL_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

export function HeroSpec({ onPlay, isPlaying }: HeroSpecProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

  const activeLayer = SPEC_LAYERS[activeIndex];

  const handleStep = (delta: number) => {
    playTactileClick();
    setActiveIndex((prev) => (prev + delta + SPEC_LAYERS.length) % SPEC_LAYERS.length);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * -8 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="min-h-dvh flex items-center justify-center py-24 sm:py-28 w-full px-4 sm:px-8 md:px-12 lg:px-14">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full max-w-5xl rounded-[var(--radius-lg)] border border-pine-700/25 dark:border-[#8AD0BE]/30 bg-white/80 dark:bg-[#011D18] text-pine-900 dark:text-[#F2F7F5] shadow-xl dark:shadow-2xl overflow-hidden backdrop-blur-xs"
      >
        {/* Adaptive blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 dark:hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 82, 67, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 82, 67, 0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(138, 208, 190, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(138, 208, 190, 0.07) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Top technical bar */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-pine-700/15 dark:border-[#8AD0BE]/20 font-mono text-[11px] tracking-[0.12em] text-pine-700 dark:text-[#8AD0BE]/90">
          <div className="flex items-center gap-2.5">
            <span className="inline-block size-2 rounded-full border border-pine-700 dark:border-[#8AD0BE]" />
            <span>SPEC 01 · KOHL.DESIGN HERO</span>
          </div>
          <span className="hidden sm:inline text-pine-700/70 dark:text-[#8AD0BE]/65 tabular-nums">
            {activeLayer.spec}
          </span>
        </div>

        {/* Main Blueprint Body */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center px-5 sm:px-8 md:px-10 py-8 sm:py-12">
          {/* Left: Annotated Hero Type & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative pl-4 border-l border-dashed border-pine-700/35 dark:border-[#8AD0BE]/35 space-y-3">
              <div className="font-mono text-[10px] tracking-[0.14em] text-pine-700/75 dark:text-[#8AD0BE]/70">
                DISPLAY · COOPER · LEADING 1.04
              </div>
              <h1
                className={`${cooper.className} text-3xl sm:text-4xl md:text-5xl leading-[1.04] font-normal tracking-tight text-pine-900 dark:text-white text-balance`}
              >
                Exceed expectations
                <br />
                <span className="relative inline-block">
                  It’s great business
                  <HandUnderline className="-mt-0.5" delay={0.2} />
                </span>
              </h1>
              <HandNote rotate={-2.5} className="hidden sm:inline-block pt-0.5">
                tight leading — feels editorial
              </HandNote>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-pine-800/85 dark:text-[#A8E3D2]/85 max-w-md text-pretty">
              Turning messy workflows into{" "}
              <span className="relative inline-block">
                calm
                <HandCircle delay={0.3} />
              </span>
              , dependable software, built with care.
            </p>

            {/* Annotated CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="relative inline-flex p-1.5 border border-dashed border-pine-700/35 dark:border-[#8AD0BE]/40 rounded-[calc(var(--radius)+4px)]">
                <span className="hidden sm:block absolute -top-2.5 left-2 px-1 bg-white dark:bg-[#011D18] font-mono text-[10px] text-pine-700/80 dark:text-[#8AD0BE]/75">
                  44px touch
                </span>
                <Button asChild size="default" variant="default">
                  <a
                    href="https://linkedin.com/in/henrikkohl"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Say hi on LinkedIn
                    <Icon icon={ArrowUpRight} />
                  </a>
                </Button>
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <HandArrow direction="left" className="w-10 h-5" delay={0.35} />
                <HandNote rotate={1.5}>thumb-friendly</HandNote>
              </div>
            </div>

            {/* Layer legend */}
            <div className="pt-2 border-t border-pine-700/15 dark:border-[#8AD0BE]/15 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs text-primary dark:text-[#FCD3D6]">
                <span>{activeLayer.index}</span>
                <span>·</span>
                <span>{activeLayer.name}</span>
              </div>
              <p className="text-xs text-pine-700/80 dark:text-[#A8E3D2]/75 leading-relaxed max-w-md">
                {activeLayer.detail}
              </p>
            </div>
          </div>

          {/* Right: Exploded Isometric BrandFlower Stack */}
          <div className="lg:col-span-6 flex items-center justify-center py-4 sm:py-6">
            <div
              className="relative w-64 h-72 sm:w-80 sm:h-80 flex items-center justify-center"
              style={{ perspective: "960px" }}
            >
              <div className="hidden sm:flex items-center gap-1.5 absolute -top-2 right-0">
                <HandArrow direction="up-left" className="w-9 h-6 rotate-180" delay={0.45} />
                <HandNote rotate={-3}>3-layer stack</HandNote>
              </div>
              {/* Dashed vertical axis */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 280"
                className="pointer-events-none absolute inset-0 size-full opacity-40"
              >
                <line
                  x1="100"
                  y1="24"
                  x2="100"
                  y2="256"
                  className="stroke-pine-700 dark:stroke-[#8AD0BE]"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>

              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX: 52 + tilt.y,
                        rotateZ: -28 + tilt.x,
                      }
                }
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                className="relative size-44 sm:size-52"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(52deg) rotateZ(-28deg)",
                }}
              >
                {SPEC_LAYERS.map((layer, idx) => {
                  const isActive = idx === activeIndex;
                  const baseZ = (SPEC_LAYERS.length - 1 - idx) * 34 - 48;
                  const zOffset = isActive ? baseZ + 12 : baseZ;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        playTactileClick();
                        setActiveIndex(idx);
                      }}
                      aria-label={`Inspect layer ${layer.index}: ${layer.name}`}
                      style={{
                        transform: `translateZ(${zOffset}px)`,
                        transition:
                          "transform 280ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease",
                      }}
                      className={cn(
                        "absolute inset-0 rounded-2xl border flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "border-primary/75 dark:border-[#FCD3D6]/80 bg-pine-100/70 dark:bg-[#005243]/28 opacity-100 shadow-lg"
                          : "border-pine-700/25 dark:border-[#8AD0BE]/30 bg-white/80 dark:bg-[#011D18]/75 opacity-65 hover:opacity-95"
                      )}
                    >
                      {/* Layer index tag */}
                      <span
                        className={cn(
                          "absolute -top-2.5 -left-2.5 px-1.5 py-0.5 rounded font-mono text-[10px] border",
                          isActive
                            ? "bg-primary text-primary-foreground border-primary dark:bg-[#FCD3D6] dark:text-[#011D18] dark:border-[#FCD3D6]"
                            : "bg-white text-pine-700 border-pine-700/30 dark:bg-[#011D18] dark:text-[#8AD0BE] dark:border-[#8AD0BE]/40"
                        )}
                      >
                        {layer.index}
                      </span>

                      {layer.id === "outer" && (
                        <svg viewBox="0 0 512 512" className="size-36 sm:size-44">
                          <circle
                            cx="256"
                            cy="256"
                            r="224"
                            fill="none"
                            className="stroke-pine-700 dark:stroke-[#8AD0BE]"
                            strokeWidth="2"
                            strokeDasharray="8 8"
                            opacity="0.45"
                          />
                          <path
                            d={BRAND_FLOWER_OUTER_PATH}
                            fill="none"
                            className={
                              isActive
                                ? "stroke-primary dark:stroke-[#FCD3D6]"
                                : "stroke-pine-700 dark:stroke-[#8AD0BE]"
                            }
                            strokeWidth="3.5"
                          />
                        </svg>
                      )}

                      {layer.id === "core" && (
                        <svg viewBox="0 0 512 512" className="size-36 sm:size-44">
                          {RADIAL_ANGLES.map((deg) => (
                            <line
                              key={deg}
                              x1="256"
                              y1="256"
                              x2="256"
                              y2="46"
                              className="stroke-pine-700 dark:stroke-[#8AD0BE]"
                              strokeWidth="1.5"
                              strokeDasharray="5 6"
                              opacity="0.45"
                              transform={`rotate(${deg} 256 256)`}
                            />
                          ))}
                          <path
                            d={BRAND_FLOWER_CORE_PATH}
                            fill="none"
                            className={
                              isActive
                                ? "stroke-primary dark:stroke-[#FCD3D6]"
                                : "stroke-pine-700 dark:stroke-[#8AD0BE]"
                            }
                            strokeWidth="4"
                          />
                        </svg>
                      )}

                      {layer.id === "glass" && (
                        <svg viewBox="0 0 200 200" className="size-36 sm:size-44">
                          {Array.from({ length: 11 }, (_, i) => {
                            const x = 20 + i * 16;
                            return (
                              <line
                                key={x}
                                x1={x}
                                y1="18"
                                x2={x - 18}
                                y2="182"
                                className={
                                  isActive
                                    ? "stroke-primary dark:stroke-[#FCD3D6]"
                                    : "stroke-pine-700 dark:stroke-[#8AD0BE]"
                                }
                                strokeWidth={i % 2 === 0 ? "1.6" : "0.9"}
                                opacity={i % 2 === 0 ? "0.85" : "0.45"}
                              />
                            );
                          })}
                        </svg>
                      )}

                      {layer.id === "tokens" && (
                        <div className="flex flex-col items-center gap-3 p-4">
                          <div className="flex items-center gap-2">
                            <span className="size-6 rounded-full bg-[#005243] border border-pine-900/20 dark:border-[#8AD0BE]/50" />
                            <span className="size-6 rounded-full bg-[#8AD0BE] border border-pine-900/15 dark:border-white/20" />
                            <span className="size-6 rounded-full bg-[#FCD3D6] border border-pine-900/15 dark:border-white/20" />
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.12em] text-pine-700 dark:text-[#A8E3D2]">
                            PINE · MINT · BLUSH
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom-left Pocket Plate Stepper (01 / 04 · < Play >) */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-t border-pine-700/15 dark:border-[#8AD0BE]/20 bg-pine-50/70 dark:bg-[#011612]/60">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-stretch border border-pine-700/25 dark:border-[#8AD0BE]/35 rounded-[var(--radius)] overflow-hidden bg-white dark:bg-[#011D18]/90">
              <div className="flex items-center px-3 py-1.5 border-r border-pine-700/15 dark:border-[#8AD0BE]/25 font-mono text-xs text-pine-700 dark:text-[#8AD0BE] tabular-nums">
                {activeLayer.index} / 0{SPEC_LAYERS.length}
              </div>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous spec layer"
                className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] px-2 text-pine-700 dark:text-[#A8E3D2] hover:bg-pine-100 dark:hover:bg-[#8AD0BE]/15 hover:text-pine-900 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon icon={ChevronLeft} size="sm" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playTactileClick();
                  onPlay();
                }}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 bg-primary text-primary-foreground hover:bg-pine-700 dark:bg-[#F2F7F5] dark:text-[#011D18] dark:hover:bg-[#FCD3D6] font-mono text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon icon={Play} size="xs" />
                <span>{isPlaying ? "Stop" : "Play"}</span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next spec layer"
                className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] px-2 border-l border-pine-700/15 dark:border-[#8AD0BE]/25 text-pine-700 dark:text-[#A8E3D2] hover:bg-pine-100 dark:hover:bg-[#8AD0BE]/15 hover:text-pine-900 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon icon={ChevronRight} size="sm" />
              </button>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <HandArrow direction="left" className="w-8 h-4" delay={0.5} />
              <HandNote rotate={-1.5}>step through layers</HandNote>
            </div>
          </div>

          <span className="font-mono text-[11px] text-pine-700/70 dark:text-[#8AD0BE]/70">
            Click any layer to inspect · Play launches petal catch
          </span>
        </div>
      </div>
    </section>
  );
}
