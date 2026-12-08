"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cooper } from "@/app/fonts";
import { ShaderBrandFlower } from "@/components/ShaderBrandFlower";
import { SignatureStamp } from "@/components/HomePersonalTouches";
import {
  EndorsementSwitcher,
  type Endorsement,
} from "@/components/EndorsementSwitcher";
import { TransitionLink } from "@/components/TransitionLink";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { playTactileClick } from "@/lib/tactile-sound";
import { cn } from "@/lib/utils";

export interface CanvasChapterItem {
  title: string;
  subtitle: string;
  href: string;
  transitionName?: string;
}

export interface CanvasNoteItem {
  title: string;
  date: string;
  href: string;
  transitionName?: string;
}

interface HomeCanvasProps {
  notes: CanvasNoteItem[];
  chapters: CanvasChapterItem[];
  endorsements: Endorsement[];
  isPetalGameActive: boolean;
  onTogglePetalGame: () => void;
}

type ClusterId = "center" | "letter" | "notes" | "endorsement" | "more";

interface Point {
  x: number;
  y: number;
}

const WORLD_WIDTH = 2400;
const WORLD_HEIGHT = 1700;

const INITIAL_POSITIONS: Record<ClusterId, Point> = {
  center: { x: 1200, y: 820 },
  letter: { x: 640, y: 540 },
  notes: { x: 1760, y: 560 },
  endorsement: { x: 650, y: 1120 },
  more: { x: 1750, y: 1110 },
};

const CLUSTER_LABELS: { id: ClusterId; label: string }[] = [
  { id: "center", label: "Home" },
  { id: "letter", label: "Letter" },
  { id: "notes", label: "Notes" },
  { id: "endorsement", label: "Endorsement" },
  { id: "more", label: "More" },
];

const MIN_ZOOM = 0.55;
const MAX_ZOOM = 1.45;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function HomeCanvas({
  notes,
  chapters,
  endorsements,
  isPetalGameActive,
  onTogglePetalGame,
}: HomeCanvasProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [positions, setPositions] =
    React.useState<Record<ClusterId, Point>>(INITIAL_POSITIONS);
  const [camera, setCamera] = React.useState<{ x: number; y: number; zoom: number }>({
    x: 0,
    y: 0,
    zoom: 1,
  });
  const [activeCluster, setActiveCluster] = React.useState<ClusterId>("center");
  const [isPanning, setIsPanning] = React.useState(false);
  const [isAnimatingCamera, setIsAnimatingCamera] = React.useState(false);
  const [draggingCard, setDraggingCard] = React.useState<ClusterId | null>(null);

  const panStartRef = React.useRef<{
    pointerId: number;
    clientX: number;
    clientY: number;
    camX: number;
    camY: number;
  } | null>(null);

  const cardDragRef = React.useRef<{
    id: ClusterId;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
    moved: boolean;
  } | null>(null);

  // Center camera on a world point
  const focusPoint = React.useCallback(
    (point: Point, targetZoom?: number, clusterId?: ClusterId) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const zoom = targetZoom ?? camera.zoom;
      const nextX = rect.width / 2 - point.x * zoom;
      const nextY = rect.height / 2 - point.y * zoom;

      setIsAnimatingCamera(!shouldReduceMotion);
      setCamera({ x: nextX, y: nextY, zoom });
      if (clusterId) setActiveCluster(clusterId);
    },
    [camera.zoom, shouldReduceMotion]
  );

  // Initial centering on mount
  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const initialZoom = rect.width < 640 ? 0.86 : 1;
    setIsAnimatingCamera(false);
    setCamera({
      x: rect.width / 2 - INITIAL_POSITIONS.center.x * initialZoom,
      y: rect.height / 2 - INITIAL_POSITIONS.center.y * initialZoom,
      zoom: initialZoom,
    });
  }, []);

  const handleFocusCluster = (id: ClusterId) => {
    playTactileClick();
    const el = viewportRef.current;
    const targetZoom = el && el.getBoundingClientRect().width < 640 ? 0.92 : 1;
    focusPoint(positions[id], targetZoom, id);
  };

  const handleReset = () => {
    playTactileClick();
    setPositions(INITIAL_POSITIONS);
    const el = viewportRef.current;
    const targetZoom = el && el.getBoundingClientRect().width < 640 ? 0.86 : 1;
    focusPoint(INITIAL_POSITIONS.center, targetZoom, "center");
  };

  const handleZoomStep = (delta: number) => {
    playTactileClick();
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setIsAnimatingCamera(!shouldReduceMotion);
    setCamera((prev) => {
      const nextZoom = clamp(Number((prev.zoom + delta).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      const worldX = (cx - prev.x) / prev.zoom;
      const worldY = (cy - prev.y) / prev.zoom;
      return {
        x: cx - worldX * nextZoom,
        y: cy - worldY * nextZoom,
        zoom: nextZoom,
      };
    });
  };

  // Wheel pan & pinch/ctrl zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsAnimatingCamera(false);

    if (e.ctrlKey || e.metaKey) {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      const pointerY = e.clientY - rect.top;

      setCamera((prev) => {
        const zoomFactor = 1 - e.deltaY * 0.004;
        const nextZoom = clamp(prev.zoom * zoomFactor, MIN_ZOOM, MAX_ZOOM);
        const worldX = (pointerX - prev.x) / prev.zoom;
        const worldY = (pointerY - prev.y) / prev.zoom;
        return {
          x: pointerX - worldX * nextZoom,
          y: pointerY - worldY * nextZoom,
          zoom: nextZoom,
        };
      });
    } else {
      setCamera((prev) => ({
        ...prev,
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY,
      }));
    }
  };

  // Background pan handlers
  const handleBackgroundPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("[data-canvas-interactive='true']")) return;

    setIsAnimatingCamera(false);
    setIsPanning(true);
    panStartRef.current = {
      pointerId: e.pointerId,
      clientX: e.clientX,
      clientY: e.clientY,
      camX: camera.x,
      camY: camera.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBackgroundPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cardDragRef.current && cardDragRef.current.pointerId === e.pointerId) {
      const drag = cardDragRef.current;
      const dx = e.clientX - drag.startClientX;
      const dy = e.clientY - drag.startClientY;
      if (!drag.moved && Math.hypot(dx, dy) > 5) {
        drag.moved = true;
        setDraggingCard(drag.id);
      }
      if (drag.moved) {
        setPositions((prev) => ({
          ...prev,
          [drag.id]: {
            x: clamp(drag.startPosX + dx / camera.zoom, 260, WORLD_WIDTH - 260),
            y: clamp(drag.startPosY + dy / camera.zoom, 220, WORLD_HEIGHT - 220),
          },
        }));
      }
      return;
    }

    if (panStartRef.current && panStartRef.current.pointerId === e.pointerId) {
      const pan = panStartRef.current;
      setCamera((prev) => ({
        ...prev,
        x: pan.camX + (e.clientX - pan.clientX),
        y: pan.camY + (e.clientY - pan.clientY),
      }));
    }
  };

  const handleBackgroundPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (panStartRef.current?.pointerId === e.pointerId) {
      panStartRef.current = null;
      setIsPanning(false);
    }
    if (cardDragRef.current?.pointerId === e.pointerId) {
      cardDragRef.current = null;
      setDraggingCard(null);
    }
  };

  // Card drag start (only when not clicking a link/button/tab)
  const startCardDrag = (id: ClusterId) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button, [role='tab'], input, textarea")) return;

    e.stopPropagation();
    cardDragRef.current = {
      id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: positions[id].x,
      startPosY: positions[id].y,
      moved: false,
    };
  };

  // Keyboard pan & zoom when canvas viewport is focused
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const step = 72;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setCamera((p) => ({ ...p, x: p.x + step }));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setCamera((p) => ({ ...p, x: p.x - step }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCamera((p) => ({ ...p, y: p.y + step }));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCamera((p) => ({ ...p, y: p.y - step }));
    } else if (e.key === "=" || e.key === "+") {
      e.preventDefault();
      handleZoomStep(0.15);
    } else if (e.key === "-") {
      e.preventDefault();
      handleZoomStep(-0.15);
    } else if (e.key === "0") {
      e.preventDefault();
      handleReset();
    }
  };

  return (
    <div
      ref={viewportRef}
      tabIndex={0}
      role="region"
      aria-label="Interactive spatial canvas"
      onWheel={handleWheel}
      onPointerDown={handleBackgroundPointerDown}
      onPointerMove={handleBackgroundPointerMove}
      onPointerUp={handleBackgroundPointerUp}
      onPointerCancel={handleBackgroundPointerUp}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative w-full h-dvh overflow-hidden bg-background select-none touch-none focus-visible:outline-none",
        isPanning ? "cursor-grabbing" : "cursor-grab"
      )}
    >
      {/* Subtle botanical dot-grid background synced with camera */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--border) 1.25px, transparent 1.25px)",
          backgroundSize: `${28 * camera.zoom}px ${28 * camera.zoom}px`,
          backgroundPosition: `${camera.x}px ${camera.y}px`,
        }}
      />

      {/* Transformed 2D world */}
      <div
        className={cn(
          "absolute top-0 left-0 origin-top-left will-change-transform",
          isAnimatingCamera && "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        )}
        style={{
          width: WORLD_WIDTH,
          height: WORLD_HEIGHT,
          transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
        }}
      >
        {/* 1. CENTERPIECE: Hero emblem + headline */}
        <div
          style={{
            left: positions.center.x,
            top: positions.center.y,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-[90vw] text-center flex flex-col items-center space-y-5"
        >
          <motion.button
            type="button"
            data-canvas-interactive="true"
            onClick={() => {
              playTactileClick();
              onTogglePetalGame();
            }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24, mass: 0.6 }}
            aria-label={isPetalGameActive ? "Stop leaf mini game" : "Start leaf mini game"}
            aria-pressed={isPetalGameActive}
            className="rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ShaderBrandFlower className="size-24 sm:size-28" />
          </motion.button>

          <h1
            className={`${cooper.className} text-4xl sm:text-5xl leading-[1.04] font-normal tracking-tight text-pine-900 dark:text-white text-balance`}
          >
            Exceed expectations
            <br />
            It’s great business
          </h1>

          <p className="text-base leading-relaxed text-pine-800/90 dark:text-[#A8E3D2] max-w-md text-pretty">
            Turning messy workflows into calm, dependable software, built with care.
          </p>

          <div data-canvas-interactive="true">
            <Button asChild variant="default" size="default">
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
        </div>

        {/* 2. LETTER: Bio & How I work */}
        <div
          onPointerDown={startCardDrag("letter")}
          style={{
            left: positions.letter.x,
            top: positions.letter.y,
          }}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 w-[460px] transition-shadow",
            draggingCard === "letter" ? "cursor-grabbing z-30" : "cursor-grab z-10"
          )}
        >
          <Card
            variant="default"
            className={cn(
              "p-6 space-y-5 bg-card/95 backdrop-blur-xs",
              draggingCard === "letter" && "shadow-xl border-primary/40"
            )}
          >
            <Tabs defaultValue="bio" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-medium text-foreground">
                    Henrik Köhl
                  </h2>
                  <p className="text-xs text-muted-foreground">Updated Nov 2026</p>
                </div>
                <TabsList variant="tactile" size="sm">
                  <TabsTrigger value="bio">Bio</TabsTrigger>
                  <TabsTrigger value="work">How I work</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent
                value="bio"
                className="space-y-3.5 text-sm leading-relaxed text-foreground/90 mt-0 select-text"
              >
                <p>
                  I live in Stockholm with my family and lead design for core scheduling at{" "}
                  <a
                    href="https://www.quinyx.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    Quinyx
                  </a>
                  .
                </p>
                <p>
                  Before that, I spent six years at{" "}
                  <Link
                    href="/work"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    Aditro
                  </Link>{" "}
                  improving mobile HR services for 500,000 users, and worked at agencies on products for MediaTek, Libero, and Nordnet.
                </p>
                <p>
                  Outside of work, I build{" "}
                  <a
                    href="https://kohlisar.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    Köhlisar
                  </a>
                  ,{" "}
                  <a
                    href="https://nanny-agent-dun.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    Kohlala
                  </a>
                  , and{" "}
                  <Link
                    href="/design-system"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    kohl.design
                  </Link>
                  .
                </p>
              </TabsContent>

              <TabsContent
                value="work"
                className="space-y-3.5 text-sm leading-relaxed text-foreground/90 mt-0 select-text"
              >
                <p>
                  I care about calm, legible software that respects people&apos;s attention and earns every pixel on screen.
                </p>
                <p>
                  I loop between framing the problem and testing it in running code, because layout and motion only tell the truth once they&apos;re live.
                </p>
                <p>
                  Lately I&apos;ve been exploring{" "}
                  <Link
                    href="/notes/compound-design"
                    className="underline underline-offset-4 decoration-pine-400/50 hover:decoration-foreground"
                  >
                    compound design
                  </Link>
                  .
                </p>
              </TabsContent>
            </Tabs>

            <SignatureStamp />
          </Card>
        </div>

        {/* 3. NOTES */}
        <div
          onPointerDown={startCardDrag("notes")}
          style={{
            left: positions.notes.x,
            top: positions.notes.y,
          }}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 w-[430px]",
            draggingCard === "notes" ? "cursor-grabbing z-30" : "cursor-grab z-10"
          )}
        >
          <Card
            variant="default"
            className={cn(
              "p-6 space-y-4 bg-card/95 backdrop-blur-xs",
              draggingCard === "notes" && "shadow-xl border-primary/40"
            )}
          >
            <h2 className={`${cooper.className} text-2xl font-normal text-foreground`}>
              Notes
            </h2>
            <div className="border-t border-border/70 divide-y divide-border/60">
              {notes.map((note) => (
                <TransitionLink
                  key={note.href}
                  href={note.href}
                  className="group flex items-baseline justify-between py-3 gap-4 hover:pl-1.5 transition-all duration-200"
                >
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {note.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {note.date}
                  </span>
                </TransitionLink>
              ))}
            </div>
          </Card>
        </div>

        {/* 4. ENDORSEMENT */}
        <div
          onPointerDown={startCardDrag("endorsement")}
          style={{
            left: positions.endorsement.x,
            top: positions.endorsement.y,
          }}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 w-[460px]",
            draggingCard === "endorsement" ? "cursor-grabbing z-30" : "cursor-grab z-10"
          )}
        >
          <Card
            variant="default"
            className={cn(
              "p-6 bg-card/95 backdrop-blur-xs",
              draggingCard === "endorsement" && "shadow-xl border-primary/40"
            )}
          >
            <EndorsementSwitcher endorsements={endorsements} />
          </Card>
        </div>

        {/* 5. MORE / REALMS */}
        <div
          onPointerDown={startCardDrag("more")}
          style={{
            left: positions.more.x,
            top: positions.more.y,
          }}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 w-[430px]",
            draggingCard === "more" ? "cursor-grabbing z-30" : "cursor-grab z-10"
          )}
        >
          <Card
            variant="default"
            className={cn(
              "p-6 space-y-4 bg-card/95 backdrop-blur-xs",
              draggingCard === "more" && "shadow-xl border-primary/40"
            )}
          >
            <h2 className={`${cooper.className} text-2xl font-normal text-foreground`}>
              More
            </h2>
            <div className="border-t border-border/70 divide-y divide-border/60">
              {chapters.map((item) => (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-3 gap-4 hover:pl-1.5 transition-all duration-200"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <Icon
                    icon={ArrowUpRight}
                    className="shrink-0 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </TransitionLink>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Floating bottom canvas island: cluster focus pills + zoom/reset */}
      <div
        data-canvas-interactive="true"
        className="fixed bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+3.75rem)] inset-x-0 z-30 flex justify-center px-4 sm:bottom-6 sm:inset-x-auto sm:right-6 md:right-12 lg:right-14 sm:px-0 sm:justify-end pointer-events-none"
      >
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-background/75 dark:bg-card/75 backdrop-blur-md border border-border/60 shadow-lg p-1.5 max-w-full overflow-x-auto">
          <div className="flex items-center gap-1">
            {CLUSTER_LABELS.map((item) => {
              const isActive = activeCluster === item.id;
              return (
                <Button
                  key={item.id}
                  type="button"
                  size="sm"
                  variant={isActive ? "secondary" : "ghost"}
                  onClick={() => handleFocusCluster(item.id)}
                  className="rounded-full shrink-0"
                >
                  {item.label}
                </Button>
              );
            })}
          </div>

          <div className="h-4 w-px bg-border/70 mx-0.5 shrink-0 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-1 shrink-0">
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              onClick={() => handleZoomStep(-0.15)}
              aria-label="Zoom out"
              className="rounded-full"
            >
              <Icon icon={ZoomOut} />
            </Button>
            <span className="font-mono text-xs text-muted-foreground w-11 text-center tabular-nums">
              {Math.round(camera.zoom * 100)}%
            </span>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              onClick={() => handleZoomStep(0.15)}
              aria-label="Zoom in"
              className="rounded-full"
            >
              <Icon icon={ZoomIn} />
            </Button>
          </div>

          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={handleReset}
            aria-label="Reset canvas view"
            className="rounded-full shrink-0"
          >
            <Icon icon={RotateCcw} />
          </Button>
        </div>
      </div>
    </div>
  );
}
