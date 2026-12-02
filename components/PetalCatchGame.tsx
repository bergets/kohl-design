"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandFlower } from "@/components/BrandFlower";
import { Button } from "@/components/ui/button";
import { playPetalChime, playTactileBloom, playTactileClick } from "@/lib/tactile-sound";

const TARGET_PETALS = 12;
const ACTIVE_PETAL_COUNT = 6;
const CATCH_RADIUS_PX = 48;

interface Petal {
  id: number;
  x: number; // 0..1 normalized
  y: number; // -0.08..1.08 normalized
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  vRot: number;
  scale: number;
  tone: "pine" | "crimson";
}

interface Burst {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

function createPetal(id: number, spawnAtTop = true): Petal {
  return {
    id,
    x: 0.08 + Math.random() * 0.84,
    y: spawnAtTop ? -0.06 - Math.random() * 0.12 : 0.08 + Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.015,
    vy: 0.055 + Math.random() * 0.045,
    swayAmp: 0.025 + Math.random() * 0.03,
    swayFreq: 0.9 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 48,
    scale: 0.85 + Math.random() * 0.45,
    tone: Math.random() > 0.32 ? "pine" : "crimson",
  };
}

export function usePetalCatchGame() {
  const [isActive, setIsActive] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [completed, setCompleted] = React.useState(false);
  const [elapsedSeconds, setElapsedSeconds] = React.useState<number | null>(null);
  const startedAtRef = React.useRef<number | null>(null);

  const start = React.useCallback(() => {
    startedAtRef.current = performance.now();
    setElapsedSeconds(null);
    setScore(0);
    setCompleted(false);
    setIsActive(true);
  }, []);

  const stop = React.useCallback(() => {
    startedAtRef.current = null;
    setElapsedSeconds(null);
    setIsActive(false);
    setCompleted(false);
    setScore(0);
  }, []);

  const toggle = React.useCallback(() => {
    setIsActive((prev) => {
      if (!prev) {
        startedAtRef.current = performance.now();
        setElapsedSeconds(null);
        setScore(0);
        setCompleted(false);
        return true;
      }
      startedAtRef.current = null;
      setElapsedSeconds(null);
      setCompleted(false);
      setScore(0);
      return false;
    });
  }, []);

  React.useEffect(() => {
    const handler = () => toggle();
    window.addEventListener("kohl:petal-catch-toggle", handler);
    return () => window.removeEventListener("kohl:petal-catch-toggle", handler);
  }, [toggle]);

  React.useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stop();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, stop]);

  const handleCatch = React.useCallback(() => {
    setScore((prev) => {
      if (prev >= TARGET_PETALS) return prev;
      const next = prev + 1;
      if (next >= TARGET_PETALS) {
        setCompleted(true);
        if (startedAtRef.current !== null) {
          setElapsedSeconds((performance.now() - startedAtRef.current) / 1000);
        }
        playTactileBloom();
      } else {
        playPetalChime(prev);
      }
      return next;
    });
  }, []);

  return {
    isActive,
    score,
    target: TARGET_PETALS,
    completed,
    elapsedSeconds,
    start,
    stop,
    handleCatch,
  };
}

export function PetalCatchOverlay({
  isActive,
  completed,
  target = TARGET_PETALS,
  elapsedSeconds,
  onCatch,
  onRestart,
  onStop,
}: {
  isActive: boolean;
  completed: boolean;
  target?: number;
  elapsedSeconds?: number | null;
  onCatch: () => void;
  onRestart?: () => void;
  onStop?: () => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [petals, setPetals] = React.useState<Petal[]>([]);
  const [bursts, setBursts] = React.useState<Burst[]>([]);
  const nextIdRef = React.useRef(1);
  const pointerRef = React.useRef<{ x: number; y: number } | null>(null);
  const completedRef = React.useRef(completed);
  completedRef.current = completed;
  const shouldReduceMotion = useReducedMotion();

  // Initialize / reset petals when game starts or restarts
  React.useEffect(() => {
    if (!isActive) {
      setPetals([]);
      setBursts([]);
      pointerRef.current = null;
      return;
    }

    if (!completed) {
      const initial: Petal[] = [];
      for (let i = 0; i < ACTIVE_PETAL_COUNT; i++) {
        initial.push(createPetal(nextIdRef.current++, false));
      }
      setPetals(initial);
    }
  }, [isActive, completed]);

  // Track pointer across window without blocking underlying links/scroll
  React.useEffect(() => {
    if (!isActive || completed) return;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        pointerRef.current = {
          x: clientX - rect.left,
          y: clientY - rect.top,
        };
      } else {
        pointerRef.current = null;
      }
    };

    const onMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onLeave = () => {
      pointerRef.current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isActive, completed]);

  // 60fps animation & catch loop
  React.useEffect(() => {
    if (!isActive) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const rect = containerRef.current?.getBoundingClientRect();
      const width = rect?.width ?? 1;
      const height = rect?.height ?? 1;
      const ptr = pointerRef.current;

      setPetals((prev) => {
        const next: Petal[] = [];
        let caughtInFrame = 0;
        const newBursts: Burst[] = [];

        for (const p of prev) {
          const timeSec = now / 1000;
          const sway = Math.sin(timeSec * p.swayFreq + p.phase) * p.swayAmp;
          const nx = p.x + (p.vx + sway) * dt;
          const ny = p.y + p.vy * dt;
          const nRot = p.rotation + p.vRot * dt;

          // Check pointer catch
          if (ptr && !completedRef.current) {
            const px = nx * width;
            const py = ny * height;
            const dist = Math.hypot(px - ptr.x, py - ptr.y);
            if (dist <= CATCH_RADIUS_PX) {
              caughtInFrame++;
              newBursts.push({
                id: nextIdRef.current++,
                x: px,
                y: py,
                createdAt: now,
              });
              if (!completedRef.current) {
                next.push(createPetal(nextIdRef.current++, true));
              }
              continue;
            }
          }

          if (ny > 1.08) {
            if (!completedRef.current) {
              next.push(createPetal(nextIdRef.current++, true));
            }
            continue;
          }

          next.push({
            ...p,
            x: Math.max(0.03, Math.min(0.97, nx)),
            y: ny,
            rotation: nRot,
          });
        }

        if (newBursts.length > 0) {
          setBursts((b) => [...b.filter((item) => now - item.createdAt < 500), ...newBursts]);
        }

        if (caughtInFrame > 0) {
          queueMicrotask(() => {
            for (let i = 0; i < caughtInFrame; i++) {
              onCatch();
            }
          });
        }

        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, onCatch]);

  if (!isActive) return null;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {petals.map((petal) => (
        <svg
          key={petal.id}
          aria-hidden="true"
          viewBox="0 0 28 36"
          style={{
            left: `${petal.x * 100}%`,
            top: `${petal.y * 100}%`,
            transform: `translate(-50%, -50%) rotate(${petal.rotation}deg) scale(${petal.scale})`,
          }}
          className={`absolute w-6 h-8 drop-shadow-xs will-change-transform ${
            petal.tone === "pine"
              ? "text-pine-600/80 dark:text-[#8AD0BE]/85"
              : "text-crimson-400/80 dark:text-[#FCD3D6]/85"
          }`}
          fill="currentColor"
        >
          {/* Delicate engraved botanical petal silhouette */}
          <path d="M14 2C19.5 7.5 23 14.5 21.5 22.5C20.2 29.2 16.8 33 14 34C11.2 33 7.8 29.2 6.5 22.5C5 14.5 8.5 7.5 14 2Z" />
          <path
            d="M14 7V29"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ))}

      {bursts.map((burst) => (
        <span
          key={burst.id}
          aria-hidden="true"
          style={{ left: burst.x, top: burst.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 size-12 rounded-full border border-emblem/60 animate-ping"
        />
      ))}

      {/* Clear, editorial completion card when all petals are caught */}
      <AnimatePresence>
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
            <motion.div
              role="status"
              aria-live="polite"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 12 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto w-full max-w-xs rounded-2xl bg-background/80 dark:bg-card/80 backdrop-blur-md border border-border/60 shadow-lg p-6 text-center space-y-4"
            >
              <motion.div
                initial={shouldReduceMotion ? undefined : { rotate: -45, scale: 0.8 }}
                animate={shouldReduceMotion ? undefined : { rotate: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 22,
                  delay: 0.08,
                }}
                className="inline-flex items-center justify-center"
              >
                <BrandFlower className="size-10 text-emblem" />
              </motion.div>

              <div className="space-y-1">
                <h2 className="font-cooper text-2xl font-normal tracking-tight text-foreground">
                  In full bloom.
                </h2>
                <p className="font-mono text-xs text-muted-foreground tabular-nums">
                  {target} petals caught
                  {elapsedSeconds !== null && elapsedSeconds !== undefined
                    ? ` · ${elapsedSeconds.toFixed(1)}s`
                    : ""}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2.5 pt-1">
                {onRestart && (
                  <Button
                    type="button"
                    size="default"
                    variant="default"
                    onClick={onRestart}
                  >
                    Play again
                  </Button>
                )}
                {onStop && (
                  <Button
                    type="button"
                    size="default"
                    variant="outline"
                    onClick={onStop}
                  >
                    Done
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PetalCatchControl({
  isActive,
  score,
  target,
  completed,
  onStart,
  onStop,
}: {
  isActive: boolean;
  score: number;
  target: number;
  completed: boolean;
  onStart: () => void;
  onStop: () => void;
}) {
  const paddedScore = String(Math.min(score, target)).padStart(2, "0");

  if (!isActive) {
    return (
      <button
        type="button"
        onClick={() => {
          playTactileClick();
          onStart();
        }}
        className="group inline-flex items-center gap-2 whitespace-nowrap h-8 px-3 rounded-full border border-pine-800/15 dark:border-pine-400/25 bg-white/45 dark:bg-black/25 hover:bg-white/75 dark:hover:bg-black/45 backdrop-blur-xs text-xs font-medium text-pine-800 dark:text-[#A8E3D2] hover:text-primary dark:hover:text-white transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <BrandFlower className="size-3.5 text-emblem transition-transform duration-300 group-hover:rotate-45" />
        <span>Catch petals</span>
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 whitespace-nowrap h-8 px-3 rounded-full border border-pine-800/20 dark:border-pine-400/35 bg-white/60 dark:bg-black/35 backdrop-blur-xs font-mono text-xs font-medium text-pine-800 dark:text-[#A8E3D2]">
      <BrandFlower className="size-3.5 text-emblem shrink-0" />
      <span className="tabular-nums">
        {paddedScore}/{target}
      </span>
      {completed && (
        <button
          type="button"
          onClick={() => {
            playTactileClick();
            onStart();
          }}
          className="font-sans font-medium underline underline-offset-4 hover:text-primary dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
        >
          Again
        </button>
      )}
      <span aria-hidden="true" className="text-border">·</span>
      <button
        type="button"
        onClick={() => {
          playTactileClick();
          onStop();
        }}
        className="font-sans font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
      >
        {completed ? "Done" : "Stop"}
      </button>
    </div>
  );
}
