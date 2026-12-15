"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { handwriting } from "@/app/fonts";
import { cn } from "@/lib/utils";

const INK_CLASS = "text-crimson-600/85 dark:text-[#FCD3D6]/85";

function SketchPath({
  d,
  delay = 0,
  strokeWidth = 1.65,
}: {
  d: string;
  delay?: number;
  strokeWidth?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }

  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.15, delay },
      }}
    />
  );
}

export function HandUnderline({
  className,
  delay = 0.15,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 14"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block w-full h-3", INK_CLASS, className)}
    >
      <SketchPath
        d="M 2 9 C 42 4, 88 12, 134 6 C 152 4, 168 7, 178 5"
        delay={delay}
      />
    </svg>
  );
}

export function HandArrow({
  className,
  direction = "left",
  delay = 0.25,
}: {
  className?: string;
  direction?: "left" | "right" | "up-left";
  delay?: number;
}) {
  if (direction === "up-left") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 56 36"
        className={cn("pointer-events-none block", INK_CLASS, className)}
      >
        <SketchPath d="M 50 30 C 34 32, 18 22, 8 7" delay={delay} />
        <SketchPath d="M 5 16 L 7 6 L 17 10" delay={delay + 0.22} />
      </svg>
    );
  }

  if (direction === "right") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 56 28"
        className={cn("pointer-events-none block", INK_CLASS, className)}
      >
        <SketchPath d="M 4 18 C 18 8, 34 10, 49 16" delay={delay} />
        <SketchPath d="M 42 9 L 50 16 L 40 21" delay={delay + 0.22} />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 28"
      className={cn("pointer-events-none block", INK_CLASS, className)}
    >
      <SketchPath d="M 52 16 C 36 8, 22 10, 7 17" delay={delay} />
      <SketchPath d="M 15 10 L 6 17 L 16 22" delay={delay + 0.22} />
    </svg>
  );
}

export function HandNote({
  children,
  className,
  rotate = -2,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={cn(
        handwriting.className,
        "pointer-events-none inline-block text-base sm:text-lg leading-none select-none",
        INK_CLASS,
        className
      )}
    >
      {children}
    </span>
  );
}

export function HandAsterisk({
  className,
  delay = 0.2,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("pointer-events-none block size-4", INK_CLASS, className)}
    >
      <SketchPath d="M 12 3 L 12 21" delay={delay} />
      <SketchPath d="M 4 8 L 20 16" delay={delay + 0.12} />
      <SketchPath d="M 20 8 L 4 16" delay={delay + 0.24} />
    </svg>
  );
}

export function HandCircle({
  className,
  delay = 0.25,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 48"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none block absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]",
        INK_CLASS,
        className
      )}
    >
      <SketchPath
        d="M 16 10 C 44 2, 92 4, 108 16 C 118 24, 106 38, 76 42 C 42 46, 12 38, 8 24 C 6 16, 20 8, 36 7"
        delay={delay}
        strokeWidth={1.5}
      />
    </svg>
  );
}

export function HandCheck({
  className,
  delay = 0.25,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("pointer-events-none block size-4", INK_CLASS, className)}
    >
      <SketchPath d="M 4 13 L 9.5 18.5 L 20 6" delay={delay} />
    </svg>
  );
}

export function HandBracket({
  className,
  delay = 0.2,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 80"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block w-4 h-16", INK_CLASS, className)}
    >
      <SketchPath
        d="M 4 4 C 12 4, 11 18, 11 32 C 11 37, 15 40, 18 40 C 15 40, 11 43, 11 48 C 11 62, 12 76, 4 76"
        delay={delay}
      />
    </svg>
  );
}
