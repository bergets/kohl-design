"use client";

import * as React from "react";
import { playPetalChime, playTactileBloom, playTactileClick } from "@/lib/tactile-sound";

const GAME_DURATION_SECONDS = 15;
const ACTIVE_PETAL_COUNT = 7;
const CATCH_RADIUS_PX = 48;
const COMBO_WINDOW_MS = 1200;
const BEST_SCORE_STORAGE_KEY = "kohl-notice-best-score";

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
  points: number;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  points: number;
  createdAt: number;
}

function createPetal(id: number, spawnAtTop = true): Petal {
  const isCrimson = Math.random() < 0.24;
  return {
    id,
    x: 0.08 + Math.random() * 0.84,
    y: spawnAtTop ? -0.06 - Math.random() * 0.12 : 0.08 + Math.random() * 0.55,
    vx: (Math.random() - 0.5) * (isCrimson ? 0.025 : 0.015),
    vy: isCrimson ? 0.095 + Math.random() * 0.055 : 0.06 + Math.random() * 0.045,
    swayAmp: isCrimson ? 0.05 + Math.random() * 0.035 : 0.025 + Math.random() * 0.03,
    swayFreq: isCrimson ? 1.4 + Math.random() * 0.8 : 0.9 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * 360,
    vRot: (Math.random() - 0.5) * (isCrimson ? 75 : 48),
    scale: isCrimson ? 0.95 + Math.random() * 0.35 : 0.85 + Math.random() * 0.4,
    tone: isCrimson ? "crimson" : "pine",
    points: isCrimson ? 2 : 1,
  };
}

export function usePetalCatchGame() {
  const [isActive, setIsActive] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [bestScore, setBestScore] = React.useState<number | null>(null);
  const [isNewBest, setIsNewBest] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(GAME_DURATION_SECONDS);

  const scoreRef = React.useRef(0);
  const comboStepRef = React.useRef(0);
  const lastCatchAtRef = React.useRef(0);

  // Load personal best from localStorage
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      if (saved) {
        const parsed = Number.parseInt(saved, 10);
        if (Number.isFinite(parsed) && parsed > 0) {
          setBestScore(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const start = React.useCallback(() => {
    scoreRef.current = 0;
    comboStepRef.current = 0;
    lastCatchAtRef.current = 0;
    setScore(0);
    setIsNewBest(false);
    setTimeLeft(GAME_DURATION_SECONDS);
    setCompleted(false);
    setIsActive(true);
  }, []);

  const stop = React.useCallback(() => {
    scoreRef.current = 0;
    comboStepRef.current = 0;
    lastCatchAtRef.current = 0;
    setIsActive(false);
    setCompleted(false);
    setIsNewBest(false);
    setScore(0);
    setTimeLeft(GAME_DURATION_SECONDS);
  }, []);

  const toggle = React.useCallback(() => {
    setIsActive((prev) => {
      if (!prev) {
        scoreRef.current = 0;
        comboStepRef.current = 0;
        lastCatchAtRef.current = 0;
        setScore(0);
        setIsNewBest(false);
        setTimeLeft(GAME_DURATION_SECONDS);
        setCompleted(false);
        return true;
      }
      scoreRef.current = 0;
      comboStepRef.current = 0;
      lastCatchAtRef.current = 0;
      setCompleted(false);
      setIsNewBest(false);
      setScore(0);
      setTimeLeft(GAME_DURATION_SECONDS);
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

  // 15-second countdown timer while active and not yet completed
  React.useEffect(() => {
    if (!isActive || completed) return;

    const startTime = performance.now();
    let rafId = 0;

    const tickTimer = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const remaining = Math.max(0, GAME_DURATION_SECONDS - elapsed);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        const finalScore = scoreRef.current;
        setCompleted(true);
        playTactileBloom();

        setBestScore((prevBest) => {
          const updated = prevBest === null ? finalScore : Math.max(prevBest, finalScore);
          if (finalScore > 0 && (prevBest === null || finalScore > prevBest)) {
            setIsNewBest(true);
          }
          try {
            if (updated > 0) {
              window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(updated));
            }
          } catch {
            // Ignore storage errors
          }
          return updated > 0 ? updated : prevBest;
        });
        return;
      }

      rafId = requestAnimationFrame(tickTimer);
    };

    rafId = requestAnimationFrame(tickTimer);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, completed]);

  const handleCatch = React.useCallback((points: number) => {
    const now = performance.now();
    if (now - lastCatchAtRef.current <= COMBO_WINDOW_MS) {
      comboStepRef.current += 1;
    } else {
      comboStepRef.current = 0;
    }
    lastCatchAtRef.current = now;

    // Crimson bonus petals jump a step up the scale
    const chimeStep = comboStepRef.current + (points > 1 ? 2 : 0);
    playPetalChime(chimeStep);

    scoreRef.current += points;
    setScore(scoreRef.current);
  }, []);

  return {
    isActive,
    score,
    bestScore,
    isNewBest,
    timeLeft,
    duration: GAME_DURATION_SECONDS,
    completed,
    start,
    stop,
    handleCatch,
  };
}

export function PetalCatchOverlay({
  isActive,
  completed,
  onCatch,
}: {
  isActive: boolean;
  completed: boolean;
  onCatch: (points: number) => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [petals, setPetals] = React.useState<Petal[]>([]);
  const [bursts, setBursts] = React.useState<Burst[]>([]);
  const nextIdRef = React.useRef(1);
  const pointerRef = React.useRef<{ x: number; y: number } | null>(null);
  const completedRef = React.useRef(completed);
  completedRef.current = completed;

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
        const caughtPoints: number[] = [];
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
              caughtPoints.push(p.points);
              newBursts.push({
                id: nextIdRef.current++,
                x: px,
                y: py,
                points: p.points,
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

        if (caughtPoints.length > 0) {
          queueMicrotask(() => {
            for (const pts of caughtPoints) {
              onCatch(pts);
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
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {petals.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 28 36"
          style={{
            left: `${petal.x * 100}%`,
            top: `${petal.y * 100}%`,
            transform: `translate(-50%, -50%) rotate(${petal.rotation}deg) scale(${petal.scale})`,
          }}
          className={`absolute w-6 h-8 drop-shadow-xs will-change-transform ${
            petal.tone === "pine"
              ? "text-pine-600/80 dark:text-[#8AD0BE]/85"
              : "text-crimson-500/85 dark:text-[#FCD3D6]/90"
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
          style={{ left: burst.x, top: burst.y }}
          className={`absolute -translate-x-1/2 -translate-y-1/2 size-12 rounded-full border animate-ping ${
            burst.points > 1
              ? "border-crimson-400/80 dark:border-[#FCD3D6]/80"
              : "border-emblem/60"
          }`}
        />
      ))}
    </div>
  );
}

export function PetalCatchControl({
  isActive,
  score,
  timeLeft,
  completed,
  onStart,
  onStop,
}: {
  isActive: boolean;
  score: number;
  timeLeft: number;
  completed: boolean;
  onStart: () => void;
  onStop: () => void;
}) {
  const paddedScore = String(score).padStart(2, "0");
  const secondsLeft = Math.ceil(timeLeft);

  if (!isActive) {
    return (
      <button
        type="button"
        onClick={() => {
          playTactileClick();
          onStart();
        }}
        className="inline-flex items-center whitespace-nowrap font-mono text-xs font-semibold tracking-[0.16em] uppercase text-pine-700 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
      >
        Notice
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs font-semibold tracking-[0.16em] uppercase text-pine-700 dark:text-[#A8E3D2]">
      <span className="tabular-nums">
        {paddedScore}
        {!completed ? ` · ${secondsLeft}s` : ""}
      </span>
      {completed && (
        <button
          type="button"
          onClick={() => {
            playTactileClick();
            onStart();
          }}
          className="underline underline-offset-4 hover:text-primary dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
        >
          Again
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          playTactileClick();
          onStop();
        }}
        className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
      >
        {completed ? "Done" : "Stop"}
      </button>
    </div>
  );
}
