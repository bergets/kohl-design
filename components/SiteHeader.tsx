"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BrandFlower } from "@/components/BrandFlower";
import { ExploreSheet } from "@/components/ExploreSheet";
import { TransitionLink } from "@/components/TransitionLink";
import { playTactileClick } from "@/lib/tactile-sound";

let flowerTurnIndex = 0;
let lastFlowerPressAt = 0;
let homeTapStreak = 0;
let lastHomeTapAt = 0;

export function SiteHeader({
  className = "",
  position = "sticky",
  centerSlot,
  rightSlot,
  topBarSlot,
}: {
  className?: string;
  position?: "sticky" | "fixed";
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  topBarSlot?: React.ReactNode;
}) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isPastHero, setIsPastHero] = React.useState(false);
  const [pulseKey, setPulseKey] = React.useState(0);
  const [rotation, setRotation] = React.useState(() =>
    lastFlowerPressAt > 0 && Date.now() - lastFlowerPressAt < 1500
      ? (flowerTurnIndex - 1) * 45
      : flowerTurnIndex * 45
  );
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      setIsPastHero(window.scrollY > 220);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Replay the petal turn & pulse ring after a cross-page navigation lands
  // (since View Transitions freeze the site-header bitmap during flight)
  React.useEffect(() => {
    if (lastFlowerPressAt === 0) return;
    const elapsed = Date.now() - lastFlowerPressAt;
    if (elapsed > 1500) return;

    const timer = setTimeout(() => {
      setRotation(flowerTurnIndex * 45);
      setPulseKey((k) => k + 1);
      lastFlowerPressAt = 0;
    }, 260);

    return () => clearTimeout(timer);
  }, [pathname]);

  const handleFlowerPress = () => {
    playTactileClick();
    flowerTurnIndex += 1;

    if (pathname === "/") {
      lastFlowerPressAt = 0;
      setRotation(flowerTurnIndex * 45);
      setPulseKey((k) => k + 1);

      const now = Date.now();
      homeTapStreak = now - lastHomeTapAt < 1800 ? homeTapStreak + 1 : 1;
      lastHomeTapAt = now;
      if (homeTapStreak >= 3) {
        homeTapStreak = 0;
        window.dispatchEvent(new CustomEvent("kohl:petal-catch-toggle"));
      }

      if (window.scrollY > 24) {
        window.scrollTo({
          top: 0,
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      }
    } else {
      lastFlowerPressAt = Date.now();
      homeTapStreak = 0;
    }
  };

  const showHeaderFlower = pathname !== "/" || isPastHero;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`${position} top-0 left-0 right-0 z-50 w-full py-4 sm:py-5 ${className}`}
    >
      {topBarSlot}

      {/* Soft gradient mask backdrop:
          Only applied/visible when scrolling starts (isScrolled).
          Extends below the header with a vertical mask gradient so both blur and background
          dissolve gracefully into transparency. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -bottom-8 sm:-bottom-10 bg-background/80 dark:bg-background/85 backdrop-blur-md transition-opacity duration-300 [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-10 w-full px-6 sm:px-8 md:px-12 lg:px-14 flex items-center justify-between gap-3">
        <TransitionLink
          href="/"
          onClick={handleFlowerPress}
          tabIndex={showHeaderFlower ? undefined : -1}
          aria-hidden={!showHeaderFlower}
          className={`relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300 ${
            showHeaderFlower
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90 pointer-events-none"
          }`}
          aria-label="kohl.design home"
        >
          {/* Subtle botanical pulse ring on press */}
          {pulseKey > 0 && !shouldReduceMotion && (
            <motion.span
              key={pulseKey}
              aria-hidden="true"
              initial={{ scale: 0.75, opacity: 0.65 }}
              animate={{ scale: 1.65, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 rounded-full border border-emblem/60"
            />
          )}

          <motion.span
            whileHover={shouldReduceMotion ? undefined : { scale: 1.07, rotate: rotation + 10 }}
            whileTap={shouldReduceMotion ? { scale: 0.92 } : { scale: 0.86, rotate: rotation - 14 }}
            animate={shouldReduceMotion ? undefined : { rotate: rotation }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 22,
              mass: 0.65,
            }}
            className="inline-flex items-center justify-center"
          >
            <BrandFlower className="text-emblem size-10 sm:size-11 md:size-12" />
          </motion.span>
        </TransitionLink>

        {centerSlot && (
          <div className="flex items-center justify-center">{centerSlot}</div>
        )}

        <div className="flex items-center gap-3">
          {rightSlot ?? <ExploreSheet />}
        </div>
      </div>
    </header>
  );
}
